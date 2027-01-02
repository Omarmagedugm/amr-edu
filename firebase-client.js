import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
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
  onSnapshot,
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js';

const BOOTSTRAP_ADMIN_EMAIL = 'megastudiodm@gmail.com';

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
let storage = null;
let storageMod = null;
let analytics = null;
let activeStorageBucket = '';
let googleProvider = null;
let currentUser = null;
let currentProfile = null;
let isAdminUser = false;
let authReady = false;
let configLoaded = false;
let pendingProfile = null;
const PENDING_REG_KEY = 'frame_pending_reg_v1';

function readPendingProfile() {
  if (pendingProfile) return pendingProfile;
  try {
    const raw = sessionStorage.getItem(PENDING_REG_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function savePendingProfile(data) {
  pendingProfile = data || null;
  try {
    if (data) sessionStorage.setItem(PENDING_REG_KEY, JSON.stringify(data));
    else sessionStorage.removeItem(PENDING_REG_KEY);
  } catch {
    // Ignore storage errors
  }
}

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
    const code = error && error.code ? String(error.code) : '';
    const msg = error instanceof Error ? error.message : String(error);
    if (code === 'unavailable' || msg.includes('the client is offline')) {
      console.warn('Firestore unavailable: verify Firestore Database is created/enabled for this Firebase project.');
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

function hasPermission(permission) {
  return isAdminUser || Array.isArray(currentProfile?.permissions) && currentProfile.permissions.includes(permission);
}

async function ensureUserProfile(user) {
  const uid = user.uid;
  const pending = readPendingProfile();
  if (!user.emailVerified) {
    return {
      profile: {
        id: uid,
        userId: uid,
        name: str(pending?.name || user.displayName || user.email?.split('@')[0] || 'طالب جديد', 120),
        grade: str(pending?.grade || 'الثالث الثانوي', 80),
        role: 'student',
        permissions: [],
        status: 'مفعّل',
        points: 0,
        photoURL: str(user.photoURL || '', 500),
        emailVerified: false,
      },
      isAdmin: false,
    };
  }
  const userRef = doc(db, 'users', uid);
  const privRef = doc(db, 'users', uid, 'private', 'info');
  const lbRef = doc(db, 'leaderboard', uid);

  let snap;
  let adminFlag = false;
  try {
    const [userSnap, adminRes] = await Promise.all([
      getDoc(userRef),
      checkIsAdmin(user),
    ]);
    snap = userSnap;
    adminFlag = adminRes;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `users/${uid}`);
  }

  if (!snap.exists()) {
    const chosenName = str(pending?.name || user.displayName || user.email?.split('@')[0] || 'طالب جديد', 120);
    const chosenGrade = str(pending?.grade || 'الثالث الثانوي', 80);
    const chosenPhone = str(pending?.phone || '', 40);
    const profileData = {
      userId: uid,
      name: chosenName,
      grade: chosenGrade,
      role: adminFlag ? 'admin' : 'student',
      permissions: adminFlag ? ['manageCourses', 'manageLessons', 'manageMembers', 'manageEnrollments', 'manageSupport'] : [],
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
        phone: chosenPhone,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${uid}/private/info`);
    }
    savePendingProfile(null);
    return {
      profile: {
        id: uid,
        userId: uid,
        name: profileData.name,
        grade: profileData.grade,
        role: profileData.role,
        permissions: profileData.permissions,
        status: profileData.status,
        points: 0,
        photoURL: profileData.photoURL,
        emailVerified: true,
      },
      isAdmin: adminFlag,
    };
  }

  const existing = { id: snap.id, ...snap.data(), emailVerified: true };
  const privSyncKey = `frame_priv_synced_${uid}`;
  let alreadySynced = false;
  try { alreadySynced = sessionStorage.getItem(privSyncKey) === '1'; } catch {}
  if (pending || !alreadySynced) {
    try {
      const emailStr = str(user.email || '', 160);
      const phonePending = str(pending?.phone || '', 40);
      const privSnap = await getDoc(privRef);
      const prev = privSnap.exists() ? privSnap.data() : null;
      if (!prev || prev.email !== emailStr || (phonePending && !prev.phone)) {
        await setDoc(privRef, {
          email: emailStr,
          phone: phonePending || (prev ? str(prev.phone || '', 40) : ''),
          updatedAt: serverTimestamp(),
        });
      }
      if (pending) savePendingProfile(null);
      try { sessionStorage.setItem(privSyncKey, '1'); } catch {}
    } catch {
      // Non-fatal if private info update is skipped
    }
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
  };

  const siteTask = getDoc(doc(db, 'site', 'config')).then(
    (siteSnap) => {
      if (siteSnap.exists()) result.site = siteSnap.data();
    },
    (error) => {
      const code = error && error.code ? String(error.code) : '';
      const msg = String(error?.message || '');
      if (code === 'unavailable' || msg.includes('the client is offline')) {
        const offlineErr = new Error('Firestore database is offline or not enabled for this project.');
        offlineErr.code = 'unavailable';
        throw offlineErr;
      }
      if (code === 'permission-denied' || msg.includes('Missing or insufficient permissions')) {
        const permErr = new Error('Firestore rules have not been published yet for this project.');
        permErr.code = 'permission-denied';
        throw permErr;
      }
      handleFirestoreError(error, OperationType.GET, 'site/config');
    }
  );

  const coreSpecs = [
    ['teachers', 50],
    ['subjects', 50],
    ['courses', 50],
  ];
  await Promise.all([
    siteTask,
    ...coreSpecs.map(async ([colName, maxDocs]) => {
      try {
        const snap = await getDocs(query(collection(db, colName), limit(maxDocs)));
        result[colName] = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, colName);
      }
    }),
  ]);
  return result;
}

async function loadSecondaryPublicData() {
  if (!db) return null;
  const result = { sessions: [], forum: [], assessments: [] };
  const specs = [
    ['sessions', 50],
    ['forum', 100],
    ['assessments', 100],
  ];
  await Promise.all(
    specs.map(async ([colName, maxDocs]) => {
      try {
        const snap = await getDocs(query(collection(db, colName), limit(maxDocs)));
        result[colName] = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      } catch {
        // Non-fatal background fetch
      }
    })
  );
  return result;
}

async function loadRoleData(options = {}) {
  if (!db || !currentUser) {
    return { enrollments: [], results: [], users: [], support: [], join: [], requests: [], teacherChanges: [] };
  }
  const uid = currentUser.uid;
  const out = { enrollments: [], results: [], users: [], support: [], join: [], requests: [], teacherChanges: [] };
  const teacherCourseIds = Array.isArray(options?.teacherCourseIds)
    ? [...new Set(options.teacherCourseIds.map((id) => String(id || '').trim()).filter(Boolean))].slice(0, 25)
    : [];

  const requestsTask = getDocs(
    hasPermission('manageEnrollments')
      ? collection(db, 'requests')
      : query(collection(db, 'requests'), where('studentId', '==', uid))
  ).then(
    (pending) => { out.requests = pending.docs.map((d) => ({ id: d.id, ...d.data() })); },
    () => { out.requestsUnavailable = true; out.requests = []; }
  );

  const enrollmentsMap = new Map();
  const ownEnrollTask = getDocs(
    hasPermission('manageEnrollments')
      ? collection(db, 'enrollments')
      : query(collection(db, 'enrollments'), where('studentId', '==', uid))
  ).then(
    (enSnap) => {
      enSnap.docs.forEach((d) => enrollmentsMap.set(d.id, { id: d.id, ...d.data() }));
    },
    (error) => { handleFirestoreError(error, OperationType.LIST, 'enrollments'); }
  );

  if (!currentUser.emailVerified) {
    await Promise.all([requestsTask, ownEnrollTask]);
    out.enrollments = [...enrollmentsMap.values()];
    return out;
  }

  const teacherEnrollTasks = (!hasPermission('manageEnrollments') && teacherCourseIds.length)
    ? teacherCourseIds.map((cid) =>
        getDocs(query(collection(db, 'enrollments'), where('courseId', '==', cid))).then(
          (snap) => {
            snap.docs.forEach((d) => enrollmentsMap.set(d.id, { id: d.id, ...d.data() }));
          },
          () => {
            out.teacherEnrollUnavailable = true;
          }
        )
      )
    : [];

  const teacherChangesTask = getDocs(
    hasPermission('manageCourses')
      ? query(collection(db, 'teacher_changes'), limit(150))
      : query(collection(db, 'teacher_changes'), where('teacherUid', '==', uid), limit(100))
  ).then(
    (tcSnap) => { out.teacherChanges = tcSnap.docs.map((d) => ({ id: d.id, ...d.data() })); },
    () => { out.teacherChangesUnavailable = true; out.teacherChanges = []; }
  );

  const resultsTask = getDocs(
    isAdminUser
      ? query(collection(db, 'results'), limit(100))
      : query(collection(db, 'results'), where('studentId', '==', uid), limit(100))
  ).then(
    (rsSnap) => { out.results = rsSnap.docs.map((d) => ({ id: d.id, ...d.data() })); },
    (error) => { handleFirestoreError(error, OperationType.LIST, 'results'); }
  );

  const extraTasks = isAdminUser
    ? [['users', 100], ['support', 100], ['join', 100]].map(([colName, maxDocs]) =>
        getDocs(query(collection(db, colName), limit(maxDocs))).then(
          (snap) => { out[colName] = snap.docs.map((d) => ({ id: d.id, ...d.data() })); },
          (error) => { handleFirestoreError(error, OperationType.LIST, colName); }
        )
      )
    : [
        getDocs(query(collection(db, 'support'), where('ownerUid', '==', uid), limit(25))).then(
          (supSnap) => { out.support = supSnap.docs.map((d) => ({ id: d.id, ...d.data() })); },
          () => {}
        ),
        getDocs(query(collection(db, 'join'), where('ownerUid', '==', uid), limit(25))).then(
          (joinSnap) => { out.join = joinSnap.docs.map((d) => ({ id: d.id, ...d.data() })); },
          () => {}
        ),
      ];

  await Promise.all([requestsTask, ownEnrollTask, resultsTask, teacherChangesTask, ...teacherEnrollTasks, ...extraTasks]);
  out.enrollments = [...enrollmentsMap.values()];
  return out;
}

async function signInWithGoogle() {
  if (!auth || !googleProvider) throw new Error('Firebase غير جاهز بعد.');
  return signInWithPopup(auth, googleProvider);
}

async function signInWithEmail(email, password) {
  if (!auth) throw new Error('Firebase غير جاهز بعد.');
  return signInWithEmailAndPassword(auth, String(email || '').trim(), String(password || ''));
}

async function registerWithEmail({ email, password, name, phone, grade }) {
  if (!auth) throw new Error('Firebase غير جاهز بعد.');
  const cleanEmail = String(email || '').trim();
  const cleanName = str(String(name || '').trim(), 120);
  const cleanPhone = str(String(phone || '').trim(), 40);
  const cleanGrade = str(String(grade || 'الثالث الثانوي').trim(), 80);
  savePendingProfile({ name: cleanName, phone: cleanPhone, grade: cleanGrade });
  try {
    const cred = await createUserWithEmailAndPassword(auth, cleanEmail, String(password || ''));
    const tasks = [];
    if (cleanName) tasks.push(updateProfile(cred.user, { displayName: cleanName }).catch(() => {}));
    tasks.push(sendEmailVerification(cred.user).catch(() => {}));
    await Promise.allSettled(tasks);
    return cred;
  } catch (err) {
    savePendingProfile(null);
    throw err;
  }
}

async function resendVerificationEmail() {
  if (!auth || !auth.currentUser) throw new Error('سجّل الدخول أولاً');
  return sendEmailVerification(auth.currentUser);
}

async function resetPasswordByEmail(email) {
  if (!auth) throw new Error('Firebase غير جاهز بعد.');
  return sendPasswordResetEmail(auth, String(email || '').trim());
}

async function refreshAuthUser() {
  if (!auth || !auth.currentUser) return false;
  await auth.currentUser.reload();
  await auth.currentUser.getIdToken(true);
  const user = auth.currentUser;
  if (user.emailVerified) {
    const res = await ensureUserProfile(user);
    currentUser = user;
    currentProfile = res.profile;
    isAdminUser = res.isAdmin;
    window.dispatchEvent(
      new CustomEvent('frame-auth-changed', {
        detail: { user: currentUser, profile: currentProfile, isAdmin: isAdminUser, profileError: '' },
      })
    );
  }
  return Boolean(user.emailVerified);
}

async function signOutGoogle() {
  if (!auth) return;
  savePendingProfile(null);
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

async function seedInitialData(localDb, existingIds = {}) {
  if (!db || !currentUser || !isAdminUser) {
    throw new Error('Admin login required');
  }
  const hasT = new Set((existingIds.teachers || []).map(String));
  const hasS = new Set((existingIds.subjects || []).map(String));
  const hasC = new Set((existingIds.courses || []).map(String));
  const hasSes = new Set((existingIds.sessions || []).map(String));
  const hasF = new Set((existingIds.forum || []).map(String));
  const teacherIdMap = new Map();
  const courseIdMap = new Map();

  // Stage 1: Independent parent collections (teachers, subjects, site/config)
  const batch1 = writeBatch(db);
  let count1 = 0;
  for (const t of (localDb.teachers || []).slice(0, 20)) {
    const tid = safeId(`t_${t.id}`, 't');
    teacherIdMap.set(String(t.id), tid);
    if (hasT.has(tid)) continue;
    count1++;
    batch1.set(doc(db, 'teachers', tid), {
      name: str(t.name, 120),
      subject: str(t.subject, 100),
      grades: Array.isArray(t.grades) ? t.grades.slice(0, 10).map((g) => str(g, 60)) : [],
      tracks: Array.isArray(t.tracks) ? t.tracks.slice(0, 10).map((g) => str(g, 60)) : [],
      bio: str(t.bio || '', 1000),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  for (const s of (localDb.subjects || []).slice(0, 30)) {
    const sid = safeId(`s_${s.id}`, 's');
    if (hasS.has(sid)) continue;
    count1++;
    batch1.set(doc(db, 'subjects', sid), {
      name: str(s.name, 100),
      grade: str(s.grade, 80),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  if (!existingIds.hasSite) {
    count1++;
    batch1.set(doc(db, 'site', 'config'), cleanSitePayload(localDb.site || {}, currentUser.uid));
  }

  if (count1 > 0) {
    try {
      await batch1.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'seed_batch_parents');
    }
  }

  // Stage 2: Children of teachers (private info & courses)
  const batch2 = writeBatch(db);
  let count2 = 0;
  for (const t of (localDb.teachers || []).slice(0, 20)) {
    const tid = teacherIdMap.get(String(t.id));
    if (tid && !hasT.has(tid) && t.phone) {
      count2++;
      batch2.set(doc(db, 'teachers', tid, 'private', 'info'), {
        phone: str(t.phone, 40),
        email: '',
        updatedAt: serverTimestamp(),
      });
    }
  }

  for (const c of (localDb.courses || []).slice(0, 30)) {
    const cid = safeId(`c_${c.id}`, 'c');
    const tid = teacherIdMap.get(String(c.teacherId));
    if (!tid) continue;
    courseIdMap.set(String(c.id), cid);
    if (hasC.has(cid)) continue;
    count2++;
    batch2.set(doc(db, 'courses', cid), {
      teacherId: tid,
      subject: str(c.subject, 100),
      grade: str(c.grade, 80),
      price: Math.max(0, Math.min(100000, Number(c.price) || 0)),
      pkg: str(c.pkg, 100),
      mandatory: Boolean(c.mandatory),
      title: str(c.title, 160),
      desc: str(c.desc || '', 2000),
      start: str(c.start || '', 80),
      end: str(c.end || '', 80),
      lessons: Array.isArray(c.lessons) ? c.lessons.slice(0, 50) : [],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  if (count2 > 0) {
    try {
      await batch2.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'seed_batch_courses');
    }
  }

  // Stage 3: Children of courses (sessions & forum)
  const batch3 = writeBatch(db);
  let count3 = 0;
  for (const ses of (localDb.sessions || []).slice(0, 20)) {
    const cid = courseIdMap.get(String(ses.courseId));
    if (!cid) continue;
    const id = safeId(`ses_${ses.id}`, 'ses');
    if (hasSes.has(id)) continue;
    count3++;
    batch3.set(doc(db, 'sessions', id), {
      courseId: cid,
      title: str(ses.title, 160),
      when: str(ses.when, 120),
      createdAt: serverTimestamp(),
    });
  }

  for (const f of (localDb.forum || []).slice(0, 20)) {
    const cid = courseIdMap.get(String(f.courseId));
    if (!cid) continue;
    const id = safeId(`f_${f.id}`, 'f');
    if (hasF.has(id)) continue;
    count3++;
    batch3.set(doc(db, 'forum', id), {
      courseId: cid,
      authorUid: currentUser.uid,
      author: str(f.author, 120),
      text: str(f.text, 2000),
      reply: str(f.reply || '', 2000),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  if (count3 > 0) {
    try {
      await batch3.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'seed_batch_children');
    }
  }
  return count1 + count2 + count3;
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

async function manualEnrollStudent(studentId, studentName, courseId) {
  if (!db || !hasPermission('manageEnrollments')) throw new Error('Permission required');
  const sid = safeId(studentId, 'u');
  const cid = safeId(courseId, 'c');
  const docId = `${sid}_${cid}`;
  const payload = {
    studentId: sid,
    courseId: cid,
    studentName: str(studentName || 'طالب', 120),
    createdAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, 'enrollments', docId), payload);
    return { id: docId, ...payload };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `enrollments/${docId}`);
  }
}

async function submitExamOrHw({ courseId, type, title, total, answer }) {
  if (!db || !currentUser) throw new Error('Sign in required');
  const cid = safeId(courseId, 'c');
  const resRef = doc(collection(db, 'results'));
  const newPoints = Number(currentProfile?.points) || 0;

  const batch = writeBatch(db);
  batch.set(resRef, {
    studentId: currentUser.uid,
    studentName: str(currentProfile?.name || 'طالب', 120),
    courseId: cid,
    type: type === 'واجب' ? 'واجب' : 'امتحان',
    title: str(title, 160),
    score: null, // graded by teacher/admin only; client never sets a score
    total: Math.max(1, Math.min(1000, Number(total) || 4)),
    answer: str(answer || '', 3000),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  try {
    await batch.commit();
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

async function replyForumPost(postId, reply, text) {
  if (!db || !isAdminUser) throw new Error('Admin required');
  const payload = {
    reply: str(reply, 2000),
    updatedAt: serverTimestamp(),
  };
  if (typeof text === 'string' && text.trim()) {
    payload.text = str(text.trim(), 2000);
  }
  try {
    await updateDoc(doc(db, 'forum', String(postId)), payload);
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

async function replySupportTicket(ticketId, reply, status) {
  if (!db || !hasPermission('manageSupport')) throw new Error('Permission required');
  const payload = {
    reply: str(reply || '', 2000).trim(),
    updatedAt: serverTimestamp(),
  };
  if (status === 'مفتوحة' || status === 'مغلقة') payload.status = status;
  try {
    await updateDoc(doc(db, 'support', String(ticketId)), payload);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `support/${ticketId}`);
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


// Cloudinary unsigned upload (no API secret in the browser).
const CLOUDINARY_CLOUD_NAME = 'p62r4twp';
const CLOUDINARY_UPLOAD_PRESET = 'frame_uploads';
function cloudinaryUpload(file, resourceType, progress) {
  return new Promise((resolve, reject) => {
    const form = new FormData();
    form.append('file', file);
    form.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/${resourceType}/upload`);
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) progress?.(Math.round((100 * e.loaded) / e.total));
    };
    xhr.onload = () => {
      try {
        const data = JSON.parse(xhr.responseText || '{}');
        if (xhr.status >= 200 && xhr.status < 300 && data.secure_url) resolve(data.secure_url);
        else reject(new Error(data?.error?.message || 'Cloudinary upload failed'));
      } catch { reject(new Error('Cloudinary upload failed')); }
    };
    xhr.onerror = () => reject(new Error('Cloudinary upload failed'));
    xhr.send(form);
  });
}

async function ensureStorage() {
  if (!storageMod) {
    storageMod = await import('https://www.gstatic.com/firebasejs/11.4.0/firebase-storage.js');
  }
  if (!storage) {
    storage = storageMod.getStorage(app);
  }
  return storageMod;
}

// The public course document contains only lesson names and IDs.
async function uploadMedia(file, kind, progress) {
  if (!hasPermission(kind === 'videos' ? 'manageLessons' : 'manageCourses')) throw new Error('Permission required');
  const resourceType = kind === 'videos' ? 'video' : kind === 'pdfs' ? 'raw' : 'image';
  return cloudinaryUpload(file, resourceType, progress);
}

async function saveLesson(courseId, title, source, lessonId) {
  if (!hasPermission('manageLessons')) throw new Error('Permission required');
  const parent = doc(db, 'courses', String(courseId));
  const id = lessonId || crypto.randomUUID();
  const isPdf = source && source.kind === 'pdf';
  await runTransaction(db, async tx => {
    const snap = await tx.get(parent);
    const lessons = [...snap.data().lessons];
    const i = lessons.findIndex(l => String(l.id) === id);
    if (i < 0 && (lessonId || lessons.length >= 50)) throw new Error('Lesson unavailable');
    lessons[i < 0 ? lessons.length : i] = {
      id,
      title,
      parts: [isPdf ? 'PDF' : 'شرح'],
      video: !isPdf,
      pdf: isPdf,
      mediaType: source.kind,
    };
    tx.set(doc(parent, 'media', id), source);
    tx.update(parent, { lessons, updatedAt: serverTimestamp() });
  });
}
async function readLesson(cid, id) {
  if (!currentUser) throw new Error('Login required');
  const ref = doc(db, 'courses', String(cid), 'media', String(id));
  try {
    return (await getDocFromServer(ref)).data();
  } catch (err) {
    try {
      return (await getDoc(ref)).data();
    } catch {
      throw err;
    }
  }
}
async function saveCourseCover(cid, coverImage) {
  if (!hasPermission('manageCourses')) throw new Error('Permission required');
  await updateDoc(doc(db,'courses',String(cid)), { coverImage, updatedAt:serverTimestamp() });
}
const PAYMENT_METHODS = ['instapay', 'wallet', 'fawry'];
const DEFAULT_PAYMENT_SETTINGS = Object.freeze({
  instapayEnabled: false,
  instapayIpa: '',
  instapayPhone: '',
  walletEnabled: false,
  walletNumbers: [],
  fawryEnabled: false,
  fawryCodeOrPhone: '',
  fawryInstructions: '',
});

function normalizePaymentSettings(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const walletNumbers = Array.isArray(src.walletNumbers)
    ? src.walletNumbers
        .slice(0, 10)
        .map((item) => ({
          network: str(item?.network || 'فودافون كاش', 60).trim(),
          number: str(item?.number || '', 40).trim(),
        }))
        .filter((w) => w.network && w.number)
    : [];
  return {
    instapayEnabled: Boolean(src.instapayEnabled),
    instapayIpa: str(src.instapayIpa || '', 120).trim(),
    instapayPhone: str(src.instapayPhone || '', 40).trim(),
    walletEnabled: Boolean(src.walletEnabled),
    walletNumbers,
    fawryEnabled: Boolean(src.fawryEnabled),
    fawryCodeOrPhone: str(src.fawryCodeOrPhone || '', 60).trim(),
    fawryInstructions: str(src.fawryInstructions || '', 1000).trim(),
  };
}

async function loadPaymentSettings() {
  if (!db) return { ...DEFAULT_PAYMENT_SETTINGS };
  try {
    const snap = await getDoc(doc(db, 'payment_settings', 'config'));
    if (!snap.exists()) return { ...DEFAULT_PAYMENT_SETTINGS };
    return normalizePaymentSettings(snap.data());
  } catch (err) {
    console.warn('Could not load payment settings:', err?.message || err);
    return { ...DEFAULT_PAYMENT_SETTINGS };
  }
}

async function savePaymentSettings(settings) {
  if (!db || !currentUser || !isAdminUser) throw new Error('Admin required');
  const clean = normalizePaymentSettings(settings);
  const payload = {
    ...clean,
    updatedAt: serverTimestamp(),
    updatedBy: currentUser.uid,
  };
  try {
    await setDoc(doc(db, 'payment_settings', 'config'), payload);
    return clean;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'payment_settings/config');
  }
}

async function uploadReceipt(file, progress) {
  if (!currentUser) throw new Error('يرجى تسجيل الدخول أولاً');
  if (!file || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    throw new Error('صيغة الإيصال غير مدعومة (JPG / PNG / WebP)');
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('حجم صورة الإيصال يجب ألا يتجاوز 5 ميجابايت');
  }
  return cloudinaryUpload(file, 'image', progress);
}

async function requestEnrollment(courseId, contactOrPayload, legacyRef) {
  if (!currentUser || !currentProfile) throw new Error('Login required');
  const cid = safeId(courseId, 'c');
  const id = `${currentUser.uid}_${cid}`;
  const reqRef = doc(db, 'requests', id);

  if (contactOrPayload && typeof contactOrPayload === 'object') {
    const method = String(contactOrPayload.paymentMethod || '').trim();
    if (!PAYMENT_METHODS.includes(method)) throw new Error('اختر وسيلة دفع صالحة');
    const paymentReference = str(contactOrPayload.paymentReference || '', 120).trim();
    const senderPhone = str(contactOrPayload.senderPhone || '', 40).trim();
    const receiptUrl = str(contactOrPayload.receiptUrl || '', 180000).trim();
    if (!paymentReference && !receiptUrl) {
      throw new Error('أدخل رقم المرجع أو ارفع صورة الإيصال على الأقل');
    }
    const contact = str(contactOrPayload.contact || currentUser.email || '', 120).trim();
    if (!contact) throw new Error('أدخل بيانات التواصل');
    const amount = Math.max(0, Number(contactOrPayload.amount) || 0);

    let existingSnap = null;
    try {
      existingSnap = await getDoc(reqRef);
    } catch {
      existingSnap = null;
    }

    if (existingSnap && existingSnap.exists()) {
      const prev = existingSnap.data();
      if (prev.paymentStatus !== 'rejected') {
        throw new Error('لديك طلب دفع بالفعل لهذا الكورس');
      }
      const patch = {
        contact,
        reference: paymentReference,
        paymentMethod: method,
        paymentStatus: 'pending_verification',
        paymentReference,
        senderPhone,
        receiptUrl,
        updatedAt: serverTimestamp(),
      };
      try {
        await updateDoc(reqRef, patch);
        return { id, ...prev, ...patch };
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `requests/${id}`);
      }
    }

    const rec = {
      studentId: currentUser.uid,
      studentName: str(currentProfile.name || 'طالب', 120),
      courseId: cid,
      contact,
      reference: paymentReference,
      paymentMethod: method,
      paymentStatus: 'pending_verification',
      paymentReference,
      senderPhone,
      receiptUrl,
      amount,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    try {
      await setDoc(reqRef, rec);
      return { id, ...rec };
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `requests/${id}`);
    }
  }

  const rec = {
    studentId: currentUser.uid,
    studentName: str(currentProfile.name || 'طالب', 120),
    courseId: cid,
    contact: str(contactOrPayload || '', 120),
    reference: str(legacyRef || '', 120),
    createdAt: serverTimestamp(),
  };
  await setDoc(reqRef, rec);
  return { id, ...rec };
}

let studentUnsubs = [];
function stopStudentUpdates() {
  studentUnsubs.forEach((fn) => {
    try { fn(); } catch {}
  });
  studentUnsubs = [];
}
function subscribeStudentUpdates(onUpdate) {
  stopStudentUpdates();
  if (!db || !currentUser || typeof onUpdate !== 'function') return stopStudentUpdates;
  const uid = currentUser.uid;
  const state = { enrollments: null, requests: null };
  const emit = () => {
    onUpdate({
      enrollments: state.enrollments,
      requests: state.requests,
    });
  };
  try {
    const unsubEnroll = onSnapshot(
      query(collection(db, 'enrollments'), where('studentId', '==', uid)),
      (snap) => {
        state.enrollments = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        emit();
      },
      (err) => { console.warn('enrollments snapshot error:', err?.code || err?.message || err); }
    );
    studentUnsubs.push(unsubEnroll);
  } catch {}
  try {
    const unsubReq = onSnapshot(
      query(collection(db, 'requests'), where('studentId', '==', uid)),
      (snap) => {
        state.requests = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        emit();
      },
      (err) => { console.warn('requests snapshot error:', err?.code || err?.message || err); }
    );
    studentUnsubs.push(unsubReq);
  } catch {}
  return stopStudentUpdates;
}

async function reviewEnrollment(id, approve, note = '') {
  if (!hasPermission('manageEnrollments')) throw new Error('Permission required');
  const reqId = String(id);
  const pending = doc(db, 'requests', reqId);
  const status = approve ? 'paid' : 'rejected';
  const cleanNote = str(note || '', 300).trim();
  let finalEnrollId = reqId;
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(pending);
    const r = snap.exists() ? snap.data() : null;
    if (!r) throw new Error('Request unavailable');
    const sid = safeId(r.studentId, 'u');
    const cid = safeId(r.courseId, 'c');
    const safeName = str(r.studentName || 'طالب', 120);
    finalEnrollId = `${sid}_${cid}`;
    const enrollRef = doc(db, 'enrollments', finalEnrollId);
    let existingEnroll = null;
    if (approve) {
      existingEnroll = await tx.get(enrollRef);
    }
    if (approve && (!existingEnroll || !existingEnroll.exists())) {
      tx.set(enrollRef, {
        studentId: sid,
        studentName: safeName,
        courseId: cid,
        createdAt: serverTimestamp(),
      });
    }
    tx.update(pending, {
      paymentStatus: status,
      reviewNote: cleanNote,
      reviewedAt: serverTimestamp(),
      reviewedBy: currentUser.uid,
      updatedAt: serverTimestamp(),
    });
  });
  return { enrollmentId: finalEnrollId, status };
}
async function updateTeacherImages(id, images) {
  if (!db || !hasPermission('manageCourses')) throw new Error('Permission required');
  const changes = { updatedAt: serverTimestamp() };
  for (const key of ['profileImage', 'coverImage']) {
    if (typeof images[key] === 'string') changes[key] = images[key];
  }
  await updateDoc(doc(db, 'teachers', String(id)), changes);
}

async function createTeacher(data) {
  if (!db || !hasPermission('manageCourses')) throw new Error('Permission required');
  const id = `t_${Date.now()}`;
  const cleanUserId = String(data.userId || '').trim().replace(/[^a-zA-Z0-9_\-]/g, '').slice(0, 128);
  const payload = {
    name: str(data.name, 120),
    subject: str(data.subject, 100),
    grades: Array.isArray(data.grades) ? data.grades.slice(0, 10) : ['الثالث الثانوي'],
    tracks: Array.isArray(data.tracks) ? data.tracks.slice(0, 10) : ['علمي علوم'],
    bio: str(data.bio || '', 1000),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (cleanUserId) payload.userId = cleanUserId;
  try {
    await setDoc(doc(db, 'teachers', id), payload);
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

async function updateTeacher(id, data) {
  if (!db || !hasPermission('manageCourses')) throw new Error('Permission required');
  const payload = { updatedAt: serverTimestamp() };
  if (data.name !== undefined) payload.name = str(data.name, 120).trim();
  if (data.subject !== undefined) payload.subject = str(data.subject, 100).trim();
  if (Array.isArray(data.grades)) payload.grades = data.grades.slice(0, 10).map((g) => str(g, 60));
  if (Array.isArray(data.tracks)) payload.tracks = data.tracks.slice(0, 10).map((t) => str(t, 60));
  if (data.bio !== undefined) payload.bio = str(data.bio, 1000);
  if (data.userId !== undefined) {
    payload.userId = String(data.userId || '').trim().replace(/[^a-zA-Z0-9_\-]/g, '').slice(0, 128);
  }
  try {
    await updateDoc(doc(db, 'teachers', String(id)), payload);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `teachers/${id}`);
  }
}

async function createSubject(data) {
  if (!db || !hasPermission('manageCourses')) throw new Error('Permission required');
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

async function updateSubject(id, data) {
  if (!db || !hasPermission('manageCourses')) throw new Error('Permission required');
  const payload = {
    name: str(data.name, 100).trim(),
    grade: str(data.grade, 80).trim(),
    updatedAt: serverTimestamp(),
  };
  try {
    await updateDoc(doc(db, 'subjects', String(id)), payload);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `subjects/${id}`);
  }
}

async function createCourse(data) {
  if (!db || !hasPermission('manageCourses')) throw new Error('Permission required');
  const id = `c_${Date.now()}`;
  const payload = {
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
  };
  const cover = str(data.coverImage || '', 150000).trim();
  if (cover) payload.coverImage = cover;
  try {
    await setDoc(doc(db, 'courses', id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `courses/${id}`);
  }
}

async function updateCourse(courseId, data) {
  if (!db || !hasPermission('manageCourses')) throw new Error('Permission required');
  const payload = {
    updatedAt: serverTimestamp(),
  };
  if (data.teacherId !== undefined) payload.teacherId = safeId(data.teacherId, 't');
  if (data.subject !== undefined) payload.subject = str(data.subject, 100);
  if (data.grade !== undefined) payload.grade = str(data.grade, 80);
  if (data.price !== undefined) payload.price = Math.max(0, Math.min(100000, Number(data.price) || 0));
  if (data.pkg !== undefined) payload.pkg = str(data.pkg, 100);
  if (data.mandatory !== undefined) payload.mandatory = Boolean(data.mandatory);
  if (data.title !== undefined) payload.title = str(data.title, 160);
  if (data.desc !== undefined) payload.desc = str(data.desc, 2000);
  if (data.start !== undefined) payload.start = str(data.start, 80);
  if (data.end !== undefined) payload.end = str(data.end, 80);
  try {
    await updateDoc(doc(db, 'courses', String(courseId)), payload);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `courses/${courseId}`);
  }
}

async function renameLesson(courseId, lessonId, title) {
  if (!db || !hasPermission('manageLessons')) throw new Error('Permission required');
  const parent = doc(db, 'courses', String(courseId));
  const id = String(lessonId);
  const cleanTitle = str(title, 160).trim();
  if (!cleanTitle) throw new Error('Title required');
  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(parent);
      if (!snap.exists()) throw new Error('Course not found');
      const lessons = [...(snap.data().lessons || [])];
      const idx = lessons.findIndex((l) => String(l.id) === id);
      if (idx < 0) throw new Error('Lesson not found');
      lessons[idx] = { ...lessons[idx], title: cleanTitle };
      tx.update(parent, { lessons, updatedAt: serverTimestamp() });
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `courses/${courseId}`);
  }
}

async function deleteLesson(courseId, lessonId) {
  if (!db || !hasPermission('manageLessons')) throw new Error('Permission required');
  const parent = doc(db, 'courses', String(courseId));
  const id = String(lessonId);
  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(parent);
      if (!snap.exists()) throw new Error('Course not found');
      const lessons = (snap.data().lessons || []).filter((l) => String(l.id) !== id);
      tx.update(parent, { lessons, updatedAt: serverTimestamp() });
      tx.delete(doc(parent, 'media', id));
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `courses/${courseId}/media/${id}`);
  }
}

async function updateCourseLessons(courseId, lessons) {
  if (!db || !hasPermission('manageLessons')) throw new Error('Permission required');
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
  if (!db || !hasPermission('manageCourses')) throw new Error('Permission required');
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

async function updateSession(id, data) {
  if (!db || !hasPermission('manageCourses')) throw new Error('Permission required');
  const payload = {
    courseId: safeId(data.courseId, 'c'),
    title: str(data.title, 160).trim(),
    when: str(data.when, 120).trim(),
  };
  try {
    await updateDoc(doc(db, 'sessions', String(id)), payload);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `sessions/${id}`);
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

const MEMBER_ROLES = ['student', 'teacher', 'admin'];
const MEMBER_PERMISSIONS = [
  'manageCourses', 'manageLessons', 'manageMembers', 'manageEnrollments', 'manageSupport',
];

async function updateMemberAccess(uid, { name, grade, role, status, permissions = [] } = {}) {
  if (!db || !isAdminUser) throw new Error('صلاحية الأدمن مطلوبة لتعديل العضو.');
  if (!currentUser?.emailVerified) throw new Error('يرجى تفعيل بريدك الإلكتروني أولاً.');
  const memberId = str(uid, 128).trim();
  const cleanRole = MEMBER_ROLES.includes(role) ? role : 'student';
  const cleanStatus = ['مفعّل', 'قيد المراجعة', 'مرفوض'].includes(status) ? status : 'مفعّل';
  const cleanPermissions = [...new Set(permissions.filter((p) => MEMBER_PERMISSIONS.includes(p)))];
  if (!memberId) throw new Error('أدخل معرّف Google UID أولاً.');
  const userRef = doc(db, 'users', memberId);
  const adminRef = doc(db, 'admins', memberId);
  try {
    const [userSnap, adminSnap] = await Promise.all([
      getDoc(userRef),
      getDoc(adminRef),
    ]);
    if (!userSnap.exists()) {
      throw new Error('لم يتم العثور على هذا المستخدم. تأكد من أن صاحب الحساب سجّل الدخول أولاً.');
    }
    const existingData = userSnap.data() || {};
    const updatePayload = {
      role: cleanRole,
      status: cleanStatus,
      permissions: cleanPermissions,
      updatedAt: serverTimestamp(),
    };
    const requestedName = typeof name === 'string' ? name.trim() : '';
    const requestedGrade = typeof grade === 'string' ? grade.trim() : '';
    if (requestedName) {
      updatePayload.name = str(requestedName, 120);
    } else if (typeof existingData.name !== 'string' || !existingData.name.trim() || existingData.name.length > 120) {
      updatePayload.name = str((existingData.name || 'مستخدم').trim() || 'مستخدم', 120);
    }
    if (requestedGrade) {
      updatePayload.grade = str(requestedGrade, 80);
    } else if (typeof existingData.grade !== 'string' || existingData.grade.length > 80) {
      updatePayload.grade = str(existingData.grade || 'الثالث الثانوي', 80);
    }
    if (typeof existingData.points !== 'number' || !Number.isFinite(existingData.points) || existingData.points < 0 || existingData.points > 100000) {
      updatePayload.points = Math.max(0, Math.min(100000, Number(existingData.points) || 0));
    }
    if (typeof existingData.photoURL !== 'string' || existingData.photoURL.length > 500) {
      updatePayload.photoURL = '';
    }
    const batch = writeBatch(db);
    batch.update(userRef, updatePayload);
    if (cleanRole === 'admin') {
      if (adminSnap.exists()) {
        batch.update(adminRef, { permissions: cleanPermissions });
      } else {
        batch.set(adminRef, { uid: memberId, permissions: cleanPermissions, createdAt: serverTimestamp() });
      }
    } else if (adminSnap.exists()) {
      batch.delete(adminRef);
    }
    await batch.commit();
    return true;
  } catch (error) {
    if (error instanceof Error && !error.code && (
      error.message.includes('لم يتم العثور') ||
      error.message.includes('صلاحية الأدمن') ||
      error.message.includes('تفعيل بريدك')
    )) {
      throw error;
    }
    handleFirestoreError(error, OperationType.UPDATE, `users/${memberId}`);
  }
}

async function updateOwnProfile({ name, grade }) {
  if (!db || !currentUser) throw new Error('يرجى تسجيل الدخول أولاً.');
  if (!currentUser.emailVerified) throw new Error('يرجى تفعيل بريدك الإلكتروني أولاً قبل تعديل البيانات.');
  const uid = currentUser.uid;
  const cleanName = str((name || currentProfile?.name || 'طالب').trim() || 'طالب', 120);
  const cleanGrade = str(grade || currentProfile?.grade || 'الثالث الثانوي', 80);
  const userRef = doc(db, 'users', uid);
  try {
    const payload = {
      name: cleanName,
      grade: cleanGrade,
      updatedAt: serverTimestamp(),
    };
    if (typeof currentProfile?.photoURL === 'string' && currentProfile.photoURL.length > 500) {
      payload.photoURL = '';
    }
    await updateDoc(userRef, payload);
    if (currentProfile) {
      currentProfile.name = cleanName;
      currentProfile.grade = cleanGrade;
      if ('photoURL' in payload) currentProfile.photoURL = '';
    }
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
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

async function editResultDoc(id, data) {
  if (!db || !isAdminUser) throw new Error('Admin required');
  const payload = { updatedAt: serverTimestamp() };
  if (data.title !== undefined) payload.title = str(data.title, 160).trim() || 'نتيجة';
  if (data.type === 'امتحان' || data.type === 'واجب') payload.type = data.type;
  if (data.total !== undefined) payload.total = Math.max(1, Math.min(1000, Number(data.total) || 10));
  if (data.score === null) payload.score = null;
  else if (data.score !== undefined) payload.score = Math.max(0, Number(data.score) || 0);
  try {
    await updateDoc(doc(db, 'results', String(id)), payload);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `results/${id}`);
  }
}

function normalizeAssessmentQuestions(raw) {
  if (!Array.isArray(raw)) return { questions: [], answers: [] };
  const questions = [];
  const answers = [];
  for (const q of raw.slice(0, 50)) {
    const text = str(q?.text || '', 500).trim();
    const options = Array.isArray(q?.options)
      ? q.options.slice(0, 6).map((o) => str(o || '', 200).trim()).filter(Boolean)
      : [];
    if (!text || options.length < 2) continue;
    questions.push({ text, options }); // public: no correct answer
    answers.push(Math.max(0, Math.min(options.length - 1, Number(q?.correct) || 0)));
  }
  return { questions, answers };
}

async function loadAssessmentAnswers(id) {
  if (!db || !hasPermission('manageCourses')) return null;
  const snap = await getDoc(doc(db, 'assessmentAnswers', String(id)));
  return snap.exists() ? (snap.data().answers || []) : null;
}

// One-time migration (admin, from browser console: FRAME_FB.migrateAssessmentAnswers()):
// moves legacy `correct` fields out of public assessments into assessmentAnswers.
async function migrateAssessmentAnswers() {
  if (!db || !hasPermission('manageCourses')) throw new Error('Permission required');
  const snap = await getDocs(collection(db, 'assessments'));
  let migrated = 0;
  for (const d of snap.docs) {
    const data = d.data();
    const qs = Array.isArray(data.questions) ? data.questions : [];
    if (!qs.some((q) => q && 'correct' in q)) continue;
    const { questions, answers } = normalizeAssessmentQuestions(qs);
    const batch = writeBatch(db);
    batch.set(doc(db, 'assessmentAnswers', d.id), { answers, updatedAt: serverTimestamp() });
    batch.update(doc(db, 'assessments', d.id), { questions, updatedAt: serverTimestamp() });
    await batch.commit();
    migrated += 1;
  }
  return migrated;
}

async function createAssessment(data) {
  if (!db || !hasPermission('manageCourses')) throw new Error('Permission required');
  const id = `a_${Date.now()}`;
  const link = str(data.link || '', 1000).trim();
  if (link && !/^https?:\/\//i.test(link)) throw new Error('الرابط يجب أن يبدأ بـ https:// أو http://');
  const payload = {
    courseId: safeId(data.courseId, 'c'),
    type: data.type === 'واجب' ? 'واجب' : 'امتحان',
    title: str(data.title, 160).trim(),
    description: str(data.description || '', 3000).trim(),
    dueDate: str(data.dueDate || '', 80).trim(),
    totalPoints: Math.max(0, Math.min(1000, Number(data.totalPoints) || 0)),
    link,
    questions: normalizeAssessmentQuestions(data.questions).questions,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'assessments', id), payload);
    batch.set(doc(db, 'assessmentAnswers', id), {
      answers: normalizeAssessmentQuestions(data.questions).answers,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `assessments/${id}`);
  }
}

async function updateAssessment(id, data) {
  if (!db || !hasPermission('manageCourses')) throw new Error('Permission required');
  const link = data.link !== undefined ? str(data.link || '', 1000).trim() : undefined;
  if (link && !/^https?:\/\//i.test(link)) throw new Error('الرابط يجب أن يبدأ بـ https:// أو http://');
  const payload = { updatedAt: serverTimestamp() };
  if (data.courseId !== undefined) payload.courseId = safeId(data.courseId, 'c');
  if (data.type !== undefined) payload.type = data.type === 'واجب' ? 'واجب' : 'امتحان';
  if (data.title !== undefined) payload.title = str(data.title, 160).trim();
  if (data.description !== undefined) payload.description = str(data.description || '', 3000).trim();
  if (data.dueDate !== undefined) payload.dueDate = str(data.dueDate || '', 80).trim();
  if (data.totalPoints !== undefined) payload.totalPoints = Math.max(0, Math.min(1000, Number(data.totalPoints) || 0));
  if (link !== undefined) payload.link = link;
  if (data.questions !== undefined) payload.questions = normalizeAssessmentQuestions(data.questions).questions;
  try {
    if (data.questions !== undefined) {
      const batch = writeBatch(db);
      batch.update(doc(db, 'assessments', String(id)), payload);
      batch.set(doc(db, 'assessmentAnswers', String(id)), {
        answers: normalizeAssessmentQuestions(data.questions).answers,
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
    } else {
      await updateDoc(doc(db, 'assessments', String(id)), payload);
    }
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `assessments/${id}`);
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

const TEACHER_CHANGE_TYPES = ['course_update', 'course_create', 'lesson_add', 'lesson_update', 'lesson_delete'];

async function submitTeacherChange(data) {
  if (!db || !currentUser) throw new Error('يرجى تسجيل الدخول أولاً');
  if (!currentUser.emailVerified) throw new Error('يرجى تفعيل بريدك الإلكتروني أولاً');
  const changeType = String(data?.changeType || '');
  if (!TEACHER_CHANGE_TYPES.includes(changeType)) throw new Error('نوع التعديل غير صالح');
  const id = `tc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const cleanCourseId = data?.courseId ? safeId(data.courseId, 'c') : '';
  const cleanLessonId = data?.lessonId ? safeId(data.lessonId, 'l') : '';
  const docData = {
    teacherUid: currentUser.uid,
    teacherId: safeId(data?.teacherId || currentUser.uid, 't'),
    teacherName: str(data?.teacherName || currentProfile?.name || 'مدرس', 120).trim() || 'مدرس',
    courseId: cleanCourseId,
    courseTitle: str(data?.courseTitle || '', 160).trim(),
    changeType,
    lessonId: cleanLessonId,
    payload: data?.payload && typeof data.payload === 'object' ? data.payload : {},
    summary: str(data?.summary || '', 500).trim(),
    status: 'pending',
    adminNote: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, 'teacher_changes', id), docData);
    return { id, ...docData };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `teacher_changes/${id}`);
  }
}

async function reviewTeacherChange(changeId, approve, adminNote = '') {
  if (!db || !hasPermission('manageCourses')) throw new Error('صلاحية الأدمن مطلوبة');
  const id = String(changeId);
  const ref = doc(db, 'teacher_changes', id);
  const snap = await getDoc(ref);
  if (!snap.exists()) throw new Error('الطلب غير موجود');
  const ch = snap.data() || {};
  const p = ch.payload && typeof ch.payload === 'object' ? ch.payload : {};

  if (approve) {
    if (ch.changeType === 'course_update') {
      if (!ch.courseId) throw new Error('معرّف الكورس مفقود');
      await updateCourse(ch.courseId, {
        title: p.title,
        subject: p.subject,
        grade: p.grade,
        price: p.price,
        pkg: p.pkg,
        mandatory: p.mandatory,
        desc: p.desc,
        start: p.start,
        end: p.end,
      });
    } else if (ch.changeType === 'course_create') {
      await createCourse({
        teacherId: ch.teacherId,
        title: p.title,
        subject: p.subject,
        grade: p.grade,
        price: p.price,
        pkg: p.pkg || 'الباقة الأساسية',
        mandatory: Boolean(p.mandatory),
        desc: p.desc || '',
        start: p.start || '',
        end: p.end || '',
      });
    } else if (ch.changeType === 'lesson_add') {
      if (!ch.courseId || !p.title || !p.source) throw new Error('بيانات الدرس غير مكتملة');
      await saveLesson(ch.courseId, str(p.title, 160).trim(), p.source, '');
    } else if (ch.changeType === 'lesson_update') {
      if (!ch.courseId || !ch.lessonId || !p.title) throw new Error('بيانات الدرس غير مكتملة');
      if (p.source && p.source.kind && p.source.value) {
        await saveLesson(ch.courseId, str(p.title, 160).trim(), p.source, ch.lessonId);
      } else {
        await renameLesson(ch.courseId, ch.lessonId, str(p.title, 160).trim());
      }
    } else if (ch.changeType === 'lesson_delete') {
      if (!ch.courseId || !ch.lessonId) throw new Error('بيانات الدرس غير مكتملة');
      await deleteLesson(ch.courseId, ch.lessonId);
    }
  }

  try {
    await updateDoc(ref, {
      status: approve ? 'approved' : 'rejected',
      adminNote: str(adminNote || '', 500).trim(),
      reviewedAt: serverTimestamp(),
      reviewedBy: currentUser.uid,
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `teacher_changes/${id}`);
  }
}

async function init() {
  try {
    const cfgPromise = window.__FRAME_CFG_PROMISE || fetch('/firebase-applet-config.json').then((r) => {
      if (!r.ok) throw new Error('Missing firebase-applet-config.json');
      return r.json();
    });
    const cfg = await cfgPromise;
    app = initializeApp(cfg);
    activeStorageBucket = String(cfg.storageBucket || '');
    auth = getAuth(app);
    db = cfg.firestoreDatabaseId ? getFirestore(app, cfg.firestoreDatabaseId) : getFirestore(app);
    if (cfg.measurementId) {
      setTimeout(() => {
        import('https://www.gstatic.com/firebasejs/11.4.0/firebase-analytics.js')
          .then(({ getAnalytics, isSupported }) => isSupported().then((ok) => { if (ok) analytics = getAnalytics(app); }))
          .catch(() => {});
      }, 2000);
    }
    googleProvider = new GoogleAuthProvider();
    googleProvider.setCustomParameters({ prompt: 'select_account' });
    configLoaded = true;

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
      hasPermission,
      get storageBucket() {
        return activeStorageBucket;
      },
      get analytics() {
        return analytics;
      },
      signInWithGoogle,
      signInWithEmail,
      registerWithEmail,
      resendVerificationEmail,
      resetPasswordByEmail,
      refreshAuthUser,
      signOutGoogle,
      loadPublicData,
      loadSecondaryPublicData,
      loadRoleData,
      saveSiteConfig,
      seedInitialData,

      enrollInCourse,
      manualEnrollStudent,
      submitExamOrHw,
      postForumQuestion,
      replyForumPost,
      submitSupport,
      replySupportTicket,
      submitJoin,
      createTeacher,
      updateTeacher,
      uploadMedia, uploadReceipt, saveLesson, readLesson, saveCourseCover,
      loadPaymentSettings, savePaymentSettings, requestEnrollment, reviewEnrollment,
      subscribeStudentUpdates, stopStudentUpdates,
      updateTeacherImages,
      createSubject,
      updateSubject,
      createCourse,
      updateCourse,
      renameLesson,
      deleteLesson,
      updateCourseLessons,
      createSession,
      updateSession,
      deleteDocument,
      updateUserStatus,
      updateMemberAccess,
      updateOwnProfile,
      gradeResultDoc,
      editResultDoc,
      createAssessment,
      updateAssessment,
      loadAssessmentAnswers,
      migrateAssessmentAnswers,
      updateDocStatus,
      submitTeacherChange,
      reviewTeacherChange,
    };
    window.FRAME_FB = api;
    window.dispatchEvent(new CustomEvent('frame-fb-ready'));

    onAuthStateChanged(auth, async (user) => {
      currentUser = user;
      currentProfile = null;
      isAdminUser = false;
      let profileError = '';
      if (user) {
        try {
          const res = await ensureUserProfile(user);
          currentProfile = res.profile;
          isAdminUser = res.isAdmin;
        } catch (err) {
          console.error('Profile sync error:', err);
          profileError = err instanceof Error ? err.message : String(err);
          isAdminUser = await checkIsAdmin(user);
          currentProfile = {
            id: user.uid,
            userId: user.uid,
            name: str(user.displayName || user.email?.split('@')[0] || 'مستخدم', 120),
            grade: 'الثالث الثانوي',
            role: isAdminUser ? 'admin' : 'student',
            permissions: isAdminUser ? ['manageCourses', 'manageLessons', 'manageMembers', 'manageEnrollments', 'manageSupport'] : [],
            status: 'مفعّل',
            points: 0,
            photoURL: str(user.photoURL || '', 500),
          };
        }
      }
      authReady = true;
      window.dispatchEvent(
        new CustomEvent('frame-auth-changed', {
          detail: { user: currentUser, profile: currentProfile, isAdmin: isAdminUser, profileError },
        })
      );
    });
  } catch (err) {
    console.error('Firebase init failed:', err);
    authReady = true;
  }
}

init();
