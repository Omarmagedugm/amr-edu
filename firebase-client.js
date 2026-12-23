import { getStorage, ref, uploadBytesResumable, getDownloadURL } from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-storage.js';
import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js';
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  limit,
  serverTimestamp,
  runTransaction,
  writeBatch,
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js';

const BOOTSTRAP_ADMIN_EMAIL = 'omarmagedugm@gmail.com';

const OperationType = Object.freeze({
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
});

let app = null;
let auth = null;
let db = null;
let storage;
let googleProvider = null;
let currentUser = null;
let currentProfile = null;
let isAdminUser = false;
let authReady = false;
let configLoaded = false;

function handleFirestoreError(error, operationType, path) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth?.currentUser?.uid || null,
      email: auth?.currentUser?.email || null,
      emailVerified: auth?.currentUser?.emailVerified ?? null,
      isAnonymous: auth?.currentUser?.isAnonymous ?? null,
      tenantId: auth?.currentUser?.tenantId || null,
      providerInfo: (auth?.currentUser?.providerData || []).map((p) => ({
        providerId: p.providerId || null,
        email: p.email || null,
      })),
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

function isBootstrapAdmin(user) {
  return Boolean(
    user &&
      user.emailVerified &&
      String(user.email || '').toLowerCase() === BOOTSTRAP_ADMIN_EMAIL
  );
}

function safeId(raw, prefix) {
  const cleaned = String(raw ?? '')
    .trim()
    .replace(/[^a-zA-Z0-9_\-]/g, '');
  if (cleaned && cleaned.length <= 120) return cleaned;
  return `${prefix}_${Date.now()}`;
}

function str(val, maxLen) {
  return String(val ?? '').slice(0, maxLen);
}

function cleanSitePayload(site, uid) {
  const steps = Array.isArray(site.steps) ? site.steps.slice(0, 12) : [];
  const widgets = Array.isArray(site.widgets) ? site.widgets.slice(0, 30) : [];
  const branding = { ...(site.branding || {}) };
  const hero = { ...(site.hero || {}) };
  const menus = { ...(site.menus || {}) };
  return {
    branding,
    hero,
    steps,
    widgets,
    menus,
    updatedAt: serverTimestamp(),
    updatedBy: uid,
  };
}

async function testConnection() {
  if (!db) return;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

async function checkIsAdmin(user) {
  if (!user || !user.emailVerified) return false;
  if (isBootstrapAdmin(user)) return true;
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch {
    return false;
  }
}

async function ensureUserProfile(user) {
  const uid = user.uid;
  const userRef = doc(db, 'users', uid);
  const privRef = doc(db, 'users', uid, 'private', 'info');
  const lbRef = doc(db, 'leaderboard', uid);

  let snap;
  try {
    snap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `users/${uid}`);
  }

  const adminFlag = await checkIsAdmin(user);

  if (!snap.exists()) {
    const profileData = {
      userId: uid,
      name: str(user.displayName || user.email?.split('@')[0] || 'طالب جديد', 120),
      grade: 'الثالث الثانوي',
      role: adminFlag ? 'admin' : 'student',
      status: 'مفعّل',
      points: 0,
      photoURL: str(user.photoURL || '', 500),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    const lbData = {
      userId: uid,
      name: profileData.name,
      grade: profileData.grade,
      points: 0,
      updatedAt: serverTimestamp(),
    };
    const batch = writeBatch(db);
    batch.set(userRef, profileData);
    batch.set(lbRef, lbData);
    try {
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${uid}`);
    }
    try {
      await setDoc(privRef, {
        email: str(user.email || '', 160),
        phone: '',
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${uid}/private/info`);
    }
    const fresh = await getDoc(userRef);
    return { profile: { id: fresh.id, ...fresh.data() }, isAdmin: adminFlag };
  }

  const existing = { id: snap.id, ...snap.data() };
  try {
    const privSnap = await getDoc(privRef);
    const existingPhone = privSnap.exists() ? str(privSnap.data().phone || '', 40) : '';
    await setDoc(privRef, {
      email: str(user.email || '', 160),
      phone: existingPhone,
      updatedAt: serverTimestamp(),
    });
  } catch {
    // Non-fatal if private info update is skipped
  }
  return { profile: existing, isAdmin: adminFlag || existing.role === 'admin' };
}

async function loadPublicData() {
  if (!db) return null;
  const result = {
    site: null,
    teachers: [],
    subjects: [],
    courses: [],
    sessions: [],
    forum: [],
    leaderboard: [],
  };
  try {
    const siteSnap = await getDoc(doc(db, 'site', 'config'));
    if (siteSnap.exists()) {
      result.site = siteSnap.data();
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'site/config');
  }

  const specs = [
    ['teachers', 50],
    ['subjects', 50],
    ['courses', 50],
    ['sessions', 50],
    ['forum', 100],
    ['leaderboard', 100],
  ];
  await Promise.all(
    specs.map(async ([colName, maxDocs]) => {
      try {
        const snap = await getDocs(query(collection(db, colName), limit(maxDocs)));
        result[colName] = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, colName);
      }
    })
  );
  return result;
}

async function loadRoleData() {
  if (!db || !currentUser || !currentUser.emailVerified) {
    return { enrollments: [], results: [], users: [], support: [], join: [] };
  }
  const uid = currentUser.uid;
  const out = { enrollments: [], results: [], users: [], support: [], join: [] };
  try {
    const requests = collection(db,'requests');
    const pending = await getDocs(isAdminUser ? requests : query(requests,where('studentId','==',uid)));
    out.requests = pending.docs.map(d=>({id:d.id,...d.data()}));
  } catch { out.requestsUnavailable=true; out.requests=[]; }
  try {
    const enQ = isAdminUser
      ? collection(db, 'enrollments')
      : query(collection(db, 'enrollments'), where('studentId', '==', uid));
    const enSnap = await getDocs(enQ);
    out.enrollments = enSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'enrollments');
  }

  try {
    const rsQ = isAdminUser
      ? query(collection(db, 'results'), limit(100))
      : query(collection(db, 'results'), where('studentId', '==', uid), limit(100));
    const rsSnap = await getDocs(rsQ);
    out.results = rsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'results');
  }

  if (isAdminUser) {
    for (const [colName, maxDocs] of [['users', 100], ['support', 100], ['join', 100]]) {
      try {
        const snap = await getDocs(query(collection(db, colName), limit(maxDocs)));
        out[colName] = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, colName);
      }
    }
  } else {
    try {
      const supSnap = await getDocs(
        query(collection(db, 'support'), where('ownerUid', '==', uid), limit(25))
      );
      out.support = supSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch {
      // Optional view for students
    }
    try {
      const joinSnap = await getDocs(
        query(collection(db, 'join'), where('ownerUid', '==', uid), limit(25))
      );
      out.join = joinSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch {
      // Optional view for students
    }
  }
  return out;
}

async function signInWithGoogle() {
  if (!auth || !googleProvider) throw new Error('Firebase غير جاهز بعد.');
  return signInWithPopup(auth, googleProvider);
}

async function signOutGoogle() {
  if (!auth) return;
  return signOut(auth);
}

async function saveSiteConfig(site) {
  if (!db || !currentUser || !isAdminUser) return false;
  const payload = cleanSitePayload(site, currentUser.uid);
  try {
    await setDoc(doc(db, 'site', 'config'), payload);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'site/config');
  }
}

async function enrollInCourse(courseId, studentName) {
  if (!db || !currentUser) throw new Error('Sign in required');
  const cid = safeId(courseId, 'c');
  const docId = currentUser.uid + "_" + cid;
  const payload = {
    studentId: currentUser.uid,
    courseId: cid,
    studentName: str(studentName || currentProfile?.name || 'طالب', 120),
    createdAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, 'enrollments', docId), payload);
    return { id: docId, ...payload };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `enrollments/${docId}`);
  }
}

async function submitExamOrHw({ courseId, type, title, score, total, answer, pointsDelta }) {
  if (!db || !currentUser) throw new Error('Sign in required');
  const cid = safeId(courseId, 'c');
  const delta = Math.max(0, Math.min(40, Math.round(Number(pointsDelta) || 0)));
  const resRef = doc(collection(db, 'results'));
  const userRef = doc(db, 'users', currentUser.uid);
  const lbRef = doc(db, 'leaderboard', currentUser.uid);
  const newPoints = Math.min(100000, (Number(currentProfile?.points) || 0) + delta);

  const batch = writeBatch(db);
  batch.set(resRef, {
    studentId: currentUser.uid,
    studentName: str(currentProfile?.name || 'طالب', 120),
    courseId: cid,
    type: type === 'واجب' ? 'واجب' : 'امتحان',
    title: str(title, 160),
    score: type === 'واجب' ? null : Math.max(0, Math.min(Number(total) || 4, Number(score) || 0)),
    total: Math.max(1, Math.min(1000, Number(total) || 4)),
    answer: str(answer || '', 3000),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  if (delta > 0) {
    batch.update(userRef, {
      points: newPoints,
      updatedAt: serverTimestamp(),
    });
    batch.set(lbRef, {
      userId: currentUser.uid,
      name: str(currentProfile?.name || 'طالب', 120),
      grade: str(currentProfile?.grade || 'الثالث الثانوي', 80),
      points: newPoints,
      updatedAt: serverTimestamp(),
    });
  }
  try {
    await batch.commit();
    if (currentProfile && delta > 0) currentProfile.points = newPoints;
    return { id: resRef.id, newPoints };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'results');
  }
}

async function postForumQuestion(courseId, text) {
  if (!db || !currentUser) throw new Error('Sign in required');
  const payload = {
    courseId: safeId(courseId, 'c'),
    authorUid: currentUser.uid,
    author: str(currentProfile?.name || currentUser.displayName || 'طالب', 120),
    text: str(text, 2000),
    reply: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  try {
    const ref = await addDoc(collection(db, 'forum'), payload);
    return { id: ref.id, ...payload };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'forum');
  }
}

async function replyForumPost(postId, reply) {
  if (!db || !isAdminUser) throw new Error('Admin required');
  try {
    await updateDoc(doc(db, 'forum', String(postId)), {
      reply: str(reply, 2000),
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `forum/${postId}`);
  }
}

async function submitSupport(payload) {
  if (!db || !currentUser) throw new Error('Sign in required');
  const data = {
    ownerUid: currentUser.uid,
    name: str(payload.name || currentProfile?.name || 'مستخدم', 120),
    contact: str(payload.contact || currentUser.email || '-', 120),
    category: ['اشتراك', 'حساب', 'كورس', 'أخرى'].includes(payload.category) ? payload.category : 'أخرى',
    text: str(payload.text, 2000),
    status: 'مفتوحة',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  try {
    const ref = await addDoc(collection(db, 'support'), data);
    return { id: ref.id, ...data };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'support');
  }
}

async function submitJoin(payload) {
  if (!db || !currentUser) throw new Error('Sign in required');
  const data = {
    ownerUid: currentUser.uid,
    name: str(payload.name || currentProfile?.name || 'متقدم', 120),
    phone: str(payload.phone || '-', 40),
    job: ['مدرس', 'مساعد مدرس', 'دعم فني'].includes(payload.job) ? payload.job : 'مدرس',
    status: 'جديد',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  try {
    const ref = await addDoc(collection(db, 'join'), data);
    return { id: ref.id, ...data };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'join');
  }
}

// The public course document contains only lesson names and IDs.
async function uploadMedia(file, kind, progress) {
  if (!isAdminUser) throw new Error('Admin required');
  const target = ref(storage, kind + '/' + crypto.randomUUID());
  const task = uploadBytesResumable(target, file, { contentType: file.type });
  await new Promise((resolve, reject) => task.on('state_changed',
    s => progress?.(Math.round(100 * s.bytesTransferred / s.totalBytes)), reject, resolve));
  return getDownloadURL(target);
}

async function saveLesson(courseId, title, source, lessonId) {
  if (!isAdminUser) throw new Error('Admin required');
  const parent = doc(db, 'courses', String(courseId));
  const id = lessonId || crypto.randomUUID();
  await runTransaction(db, async tx => {
    const snap = await tx.get(parent);
    const lessons = [...snap.data().lessons];
    const i = lessons.findIndex(l => String(l.id) === id);
    if (i < 0 && (lessonId || lessons.length >= 50)) throw new Error('Lesson unavailable');
    lessons[i < 0 ? lessons.length : i] = { id, title, parts: ['شرح'], video: true };
    tx.set(doc(parent, 'media', id), source);
    tx.update(parent, { lessons, updatedAt: serverTimestamp() });
  });
}
async function readLesson(cid, id) {
  if (!currentUser) throw new Error('Login required');
  return (await getDocFromServer(doc(db,'courses',String(cid),'media',String(id)))).data();
}
async function saveCourseCover(cid, coverImage) {
  if (!isAdminUser) throw new Error('Admin required');
  await updateDoc(doc(db,'courses',String(cid)), { coverImage, updatedAt:serverTimestamp() });
}
async function requestEnrollment(courseId, contact, reference) {
  if (!currentUser || !currentProfile) throw new Error('Login required');
  const id = currentUser.uid + '_' + courseId;
  const rec = { studentId:currentUser.uid, studentName:currentProfile.name, courseId, contact, reference, createdAt:serverTimestamp() };
  await setDoc(doc(db,'requests',id),rec);
  return {id,...rec};
}
async function reviewEnrollment(id, approve) {
  if (!isAdminUser) throw new Error('Admin required');
  const pending=doc(db,'requests',id);
  await runTransaction(db,async tx=>{
    const r=(await tx.get(pending)).data();
    if (!r) throw new Error('Request unavailable');
    const {studentId,studentName,courseId}=r;
    if(approve) tx.set(doc(db,'enrollments',id),{studentId,studentName,courseId,createdAt:serverTimestamp()});
    tx.delete(pending);
  });
}
async function updateTeacherImages(id, images) {
  if (!db || !isAdminUser) throw new Error('Admin required');
  const changes = { updatedAt: serverTimestamp() };
  for (const key of ['profileImage', 'coverImage']) {
    if (typeof images[key] === 'string') changes[key] = images[key];
  }
  await updateDoc(doc(db, 'teachers', String(id)), changes);
}

async function createTeacher(data) {
  if (!db || !isAdminUser) throw new Error('Admin required');
  const id = `t_${Date.now()}`;
  try {
    await setDoc(doc(db, 'teachers', id), {
      name: str(data.name, 120),
      subject: str(data.subject, 100),
      grades: Array.isArray(data.grades) ? data.grades.slice(0, 10) : ['الثالث الثانوي'],
      tracks: Array.isArray(data.tracks) ? data.tracks.slice(0, 10) : ['علمي علوم'],
      bio: str(data.bio || '', 1000),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    await setDoc(doc(db, 'teachers', id, 'private', 'info'), {
      phone: str(data.phone || '', 40),
      email: '',
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `teachers/${id}`);
  }
}

async function createSubject(data) {
  if (!db || !isAdminUser) throw new Error('Admin required');
  const id = `s_${Date.now()}`;
  try {
    await setDoc(doc(db, 'subjects', id), {
      name: str(data.name, 100),
      grade: str(data.grade, 80),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `subjects/${id}`);
  }
}

async function createCourse(data) {
  if (!db || !isAdminUser) throw new Error('Admin required');
  const id = `c_${Date.now()}`;
  try {
    await setDoc(doc(db, 'courses', id), {
      teacherId: safeId(data.teacherId, 't'),
      subject: str(data.subject, 100),
      grade: str(data.grade, 80),
      price: Math.max(0, Math.min(100000, Number(data.price) || 0)),
      pkg: str(data.pkg, 100),
      mandatory: Boolean(data.mandatory),
      title: str(data.title, 160),
      desc: str(data.desc || 'وصف الكورس', 2000),
      start: str(data.start || '', 80),
      end: str(data.end || '', 80),
      lessons: Array.isArray(data.lessons) ? data.lessons.slice(0, 50) : [],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `courses/${id}`);
  }
}

async function updateCourseLessons(courseId, lessons) {
  if (!db || !isAdminUser) throw new Error('Admin required');
  try {
    await updateDoc(doc(db, 'courses', String(courseId)), {
      lessons: Array.isArray(lessons) ? lessons.slice(0, 50) : [],
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `courses/${courseId}`);
  }
}

async function createSession(data) {
  if (!db || !isAdminUser) throw new Error('Admin required');
  const id = `ses_${Date.now()}`;
  try {
    await setDoc(doc(db, 'sessions', id), {
      courseId: safeId(data.courseId, 'c'),
      title: str(data.title, 160),
      when: str(data.when, 120),
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `sessions/${id}`);
  }
}

async function deleteDocument(collName, id) {
  if (!db || !isAdminUser) throw new Error('Admin required');
  try {
    if (collName === 'users') {
      const batch = writeBatch(db);
      batch.delete(doc(db, 'users', String(id)));
      batch.delete(doc(db, 'leaderboard', String(id)));
      await batch.commit();
    } else {
      await deleteDoc(doc(db, collName, String(id)));
    }
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${collName}/${id}`);
  }
}

async function updateUserStatus(uid, status) {
  if (!db || !isAdminUser) throw new Error('Admin required');
  try {
    await updateDoc(doc(db, 'users', String(uid)), {
      status,
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
  }
}

async function updateOwnProfile({ name, grade }) {
  if (!db || !currentUser) throw new Error('Sign in required');
  const uid = currentUser.uid;
  const cleanName = str(name || currentProfile?.name || 'طالب', 120);
  const cleanGrade = str(grade || currentProfile?.grade || 'الثالث الثانوي', 80);
  const batch = writeBatch(db);
  batch.update(doc(db, 'users', uid), {
    name: cleanName,
    grade: cleanGrade,
    updatedAt: serverTimestamp(),
  });
  batch.set(doc(db, 'leaderboard', uid), {
    userId: uid,
    name: cleanName,
    grade: cleanGrade,
    points: Number(currentProfile?.points) || 0,
    updatedAt: serverTimestamp(),
  });
  try {
    await batch.commit();
    if (currentProfile) {
      currentProfile.name = cleanName;
      currentProfile.grade = cleanGrade;
    }
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `users/${uid}`);
  }
}

async function gradeResultDoc(id, score) {
  if (!db || !isAdminUser) throw new Error('Admin required');
  try {
    await updateDoc(doc(db, 'results', String(id)), {
      score: Math.max(0, Number(score) || 0),
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `results/${id}`);
  }
}

async function updateDocStatus(collName, id, status) {
  if (!db || !isAdminUser) throw new Error('Admin required');
  try {
    await updateDoc(doc(db, collName, String(id)), {
      status,
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${collName}/${id}`);
  }
}

async function init() {
  try {
    const cfg = await fetch('/firebase-applet-config.json').then((r) => {
      if (!r.ok) throw new Error('Missing firebase-applet-config.json');
      return r.json();
    });
    app = initializeApp(cfg);
    storage = getStorage(app);
    auth = getAuth(app);
    db = getFirestore(app, cfg.firestoreDatabaseId);
    googleProvider = new GoogleAuthProvider();
    googleProvider.setCustomParameters({ prompt: 'select_account' });
    configLoaded = true;

    testConnection();

    const api = {
      OperationType,
      handleFirestoreError,
      get ready() {
        return configLoaded;
      },
      get authReady() {
        return authReady;
      },
      get user() {
        return currentUser;
      },
      get profile() {
        return currentProfile;
      },
      get isAdmin() {
        return isAdminUser;
      },
      signInWithGoogle,
      signOutGoogle,
      loadPublicData,
      loadRoleData,
      saveSiteConfig,

      enrollInCourse,
      submitExamOrHw,
      postForumQuestion,
      replyForumPost,
      submitSupport,
      submitJoin,
      createTeacher,
      uploadMedia, saveLesson, readLesson, saveCourseCover, requestEnrollment, reviewEnrollment,
      updateTeacherImages,
      createSubject,
      createCourse,
      updateCourseLessons,
      createSession,
      deleteDocument,
      updateUserStatus,
      updateOwnProfile,
      gradeResultDoc,
      updateDocStatus,
    };
    window.FRAME_FB = api;
    window.dispatchEvent(new CustomEvent('frame-fb-ready'));

    onAuthStateChanged(auth, async (user) => {
      currentUser = user;
      currentProfile = null;
      isAdminUser = false;
      if (user) {
        try {
          const res = await ensureUserProfile(user);
          currentProfile = res.profile;
          isAdminUser = res.isAdmin;
        } catch (err) {
          console.error('Profile sync error:', err);
        }
      }
      authReady = true;
      window.dispatchEvent(
        new CustomEvent('frame-auth-changed', {
          detail: { user: currentUser, profile: currentProfile, isAdmin: isAdminUser },
        })
      );
    });
  } catch (err) {
    console.error('Firebase init failed:', err);
    authReady = true;
  }
}

init();
