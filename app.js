const GRADES=["الأول الإعدادي","الثاني الإعدادي","الثالث الإعدادي","الأول الثانوي","الثاني الثانوي","الثالث الثانوي"];
const TRACKS={"الأول الإعدادي":["عام"],"الثاني الإعدادي":["عام"],"الثالث الإعدادي":["عام"],"الأول الثانوي":["عام"],"الثاني الثانوي":["علمي","أدبي"],"الثالث الثانوي":["علمي علوم","علمي رياضة","أدبي"]};
function seed(){return {
settings:{name:"فريم",tagline:"منصة متكاملة لنجاح الطالب",support:"support@example.com"},
teachers:[
{id:1,name:"أحمد الشاذلي",subject:"اللغة العربية",grades:["الثالث الثانوي","الثاني الثانوي"],tracks:["علمي علوم","أدبي","علمي","أدبي"],bio:"مدرس لغة عربية بخبرة 15 سنة في الثانوية العامة.",phone:"01000000002",password:"123456"},
{id:2,name:"سارة محمود",subject:"اللغة الإنجليزية",grades:["الثالث الثانوي","الأول الثانوي"],tracks:["علمي علوم","عام"],bio:"متخصصة في تأسيس الإنجليزي والترجمة.",phone:"01000000003",password:"123456"},
{id:3,name:"محمد سامي",subject:"الفيزياء",grades:["الثالث الثانوي","الثاني الثانوي"],tracks:["علمي علوم","علمي رياضة","علمي"],bio:"تبسيط الفيزياء بالتجارب والأمثلة.",phone:"01000000004",password:"123456"},
{id:4,name:"منى خالد",subject:"الكيمياء",grades:["الثالث الثانوي"],tracks:["علمي علوم"],bio:"كيمياء عضوية وغير عضوية بأسلوب عملي.",phone:"01000000005",password:"123456"},
{id:5,name:"كريم عادل",subject:"الرياضيات",grades:["الثالث الإعدادي","الثالث الثانوي"],tracks:["عام","علمي رياضة"],bio:"رياضيات من الأساس حتى التفوق.",phone:"01000000006",password:"123456"},
{id:6,name:"هبة حسن",subject:"الأحياء",grades:["الثالث الثانوي","الثاني الثانوي"],tracks:["علمي علوم","علمي"],bio:"أحياء بالخرائط الذهنية والرسومات.",phone:"01000000007",password:"123456"},
{id:7,name:"عمر فاروق",subject:"التاريخ",grades:["الثالث الثانوي"],tracks:["أدبي"],bio:"تاريخ مصر والعالم بربط الأحداث.",phone:"01000000008",password:"123456"},
{id:8,name:"نور الدين",subject:"البرمجة",grades:["الأول الثانوي","الثاني الثانوي"],tracks:["عام","علمي"],bio:"برمجة وذكاء اصطناعي للمبتدئين.",phone:"01000000009",password:"123456"}],
subjects:["اللغة العربية","اللغة الإنجليزية","الفيزياء","الكيمياء","الأحياء","الرياضيات","التاريخ","الجغرافيا","الفلسفة","الألماني","الفرنسي","البرمجة"].map((n,i)=>({id:i+1,name:n,grade:GRADES[i%6]})),
courses:[],students:[
{id:1,name:"طالب تجريبي",phone:"01000000001",password:"123456",grade:"الثالث الثانوي",status:"مفعّل",points:320},
{id:2,name:"ليلى أحمد",phone:"01011111111",password:"123456",grade:"الثالث الثانوي",status:"مفعّل",points:410},
{id:3,name:"يوسف محمد",phone:"01022222222",password:"123456",grade:"الثاني الثانوي",status:"قيد المراجعة",points:90}],
enrollments:[{id:1,studentId:1,courseId:1},{id:2,studentId:2,courseId:1},{id:3,studentId:1,courseId:3}],
results:[{id:1,studentId:1,courseId:1,type:"امتحان",title:"امتحان النحو",score:18,total:20},{id:2,studentId:2,courseId:1,type:"واجب",title:"واجب الأدب",score:9,total:10}],
forum:[{id:1,courseId:1,author:"ليلى أحمد",text:"إزاي أفرق بين الحال والنعت؟",reply:"أحمد الشاذلي: الحال نكرة وصاحبه معرفة."}],
sessions:[{id:1,courseId:1,title:"مراجعة مباشرة: النحو",when:"الخميس 7 مساءً"}],
join:[{id:1,name:"مدرس جديد",job:"مدرس فيزياء",status:"جديد"}],
support:[{id:1,name:"طالب",contact:"01033333333",category:"اشتراك",text:"مش عارف أكمل الاشتراك",status:"مفتوحة"}]
}}
function mkCourses(db){const defs=[[1,"اللغة العربية","الثالث الثانوي",440,"باقة 3 شهور",1],[1,"اللغة العربية","الثالث الثانوي",175,"اشتراك شهري",0],[3,"الفيزياء","الثالث الثانوي",175,"اشتراك شهري",1],[4,"الكيمياء","الثالث الثانوي",440,"باقة 3 شهور",0],[6,"الأحياء","الثالث الثانوي",175,"اشتراك شهري",0],[2,"اللغة الإنجليزية","الثالث الثانوي",125,"اشتراك شهري",0],[5,"الرياضيات","الثالث الإعدادي",125,"اشتراك شهري",0],[7,"التاريخ","الثالث الثانوي",150,"باقة الترم",0],[1,"اللغة العربية","الثاني الثانوي",0,"تأسيس مجاني",0],[3,"الفيزياء","الثاني الثانوي",50,"محاضرة واحدة",0],[8,"البرمجة","الأول الثانوي",280,"باقة الترم",0],[5,"الرياضيات","الثالث الثانوي",440,"باقة 3 شهور",1]];
db.courses=defs.map((d,i)=>({id:i+1,teacherId:d[0],subject:d[1],grade:d[2],price:d[3],pkg:d[4],mandatory:!!d[5],title:`${d[1]} — ${d[4]}`,desc:"شرح مبسط وتدريبات ومتابعة مستمرة حتى الامتحان.",start:"1 يناير 2027",end:"31 مارس 2027",lessons:[1,2,3].map(n=>({id:n,title:`الدرس ${n}: أساسيات ${d[1]}`,parts:["شرح","تطبيق تفاعلي","تسليم واجب","امتحان"]}))}));return db}
let DB;try{DB=JSON.parse(localStorage.getItem("frame_v1")||localStorage.getItem("noor_v1"))||null}catch(e){DB=null}
if(DB&&DB.settings)DB.settings.name="فريم";
if(!DB||!DB.courses||!DB.courses.length){DB=mkCourses(seed());save()}
function save(){localStorage.setItem("frame_v1",JSON.stringify(DB))}
let session=JSON.parse(localStorage.getItem("frame_session")||localStorage.getItem("noor_session")||"null");
let view={name:"home"},filters={grade:"",track:"",sgrade:"الثالث الثانوي"},adminSec="overview",teacherSec="overview",courseTab="about",dark=localStorage.getItem("frame_dark")==="1";
const $=s=>document.querySelector(s),esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const teacher=id=>DB.teachers.find(t=>t.id==id),course=id=>DB.courses.find(c=>c.id==id),student=id=>DB.students.find(s=>s.id==id);
function toast(m){const t=$("#toast");t.textContent=m;t.style.display="block";setTimeout(()=>t.style.display="none",3200)}
function go(name,id){view={name,id};window.scrollTo(0,0);render()}
function setSession(s){session=s;localStorage.setItem("frame_session",JSON.stringify(s));render()}
function header(){const u=session;return `<header><div class="hbar"><a class="logo" href="#" onclick="go('home');return false"><span class="logo-mark">📚</span><span class="logo-text">فريم<small>منصة تعليمية</small></span></a>
<button class="icon-btn" title="الوضع الليلي" onclick="toggleDark()">${dark?"☀️":"🌙"}</button>
<button class="search-pill" onclick="searchModal()">🔍 ابحث في الموقع</button><div class="sp"></div>
${u?`<span class="hello">أهلًا، ${esc(u.name)} (${u.role==="admin"?"أدمن":u.role==="teacher"?"مدرس":"طالب"})</span>
${u.role==="admin"?`<button class="btn green sm" onclick="go('admin')">لوحة تحكم الأدمن</button>`:""}
${u.role==="teacher"?`<button class="btn green sm" onclick="go('teacherPanel')">لوحة تحكم المدرس</button>`:""}
${u.role==="student"?`<button class="btn green sm" onclick="go('student')">حسابي</button>`:""}
<button class="btn darkb sm" onclick="logout()">خروج</button>`
:`<button class="btn darkb sm" onclick="go('login')">تسجيل الدخول</button><button class="btn green sm" onclick="go('register')">حساب جديد</button>
<button class="btn ghost sm" onclick="demoLogin('admin')">دخول أدمن تجريبي</button><button class="btn ghost sm" onclick="demoLogin('teacher')">دخول مدرس تجريبي</button>`}
</div></header>`}
function toggleDark(){dark=!dark;localStorage.setItem("frame_dark",dark?"1":"0");render()}
function logout(){setSession(null);go("home")}
function demoLogin(role){if(role==="admin")setSession({role:"admin",name:"الأدمن"});else{const t=DB.teachers[0];setSession({role:"teacher",id:t.id,name:t.name})}toast("تم الدخول التجريبي");go(role==="admin"?"admin":"teacherPanel")}
function switchRole(role){demoLogin(role)}
function courseCard(c){const t=teacher(c.teacherId);return `<div class="card course-card"><div class="cover ${c.id%4==1?"":c.id%4==2?"g":c.id%4==3?"p":"o"}"><span class="cover-sub">${esc(c.subject)}</span><span class="cover-pkg">${esc(c.pkg)}</span></div>
<div class="badges">${c.mandatory?'<span class="badge red">كورس إلزامي</span>':'<span class="badge grn">مرن</span>'}<span class="badge">${esc(c.grade)}</span></div>
<h3><a href="#" onclick="go('course',${c.id});return false">${esc(c.title)}</a></h3><div class="muted">👨‍🏫 ${esc(t?t.name:"")} • ${esc(c.pkg)}</div>
<p class="desc">${esc(c.desc)} <a href="#" onclick="go('course',${c.id});return false">عرض المزيد من التفاصيل</a></p><div class="dates">📅 ${esc(c.start)} ← ${esc(c.end)}</div>
<div class="price-row"><span class="price">${c.price?c.price+" جنيه":"كورس مجاني"}</span></div>
<div class="card-actions"><button class="btn sm" onclick="go('course',${c.id})">الدخول للكورس</button>
<button class="btn green sm" onclick="subscribe(${c.id})">${c.price?"اشترك الآن":"اشترك ببلاش"}</button></div></div>`}
function subscribe(id){if(!session||session.role!=="student"){modal(`<h3>لازم تسجل دخول</h3><p>سجل دخولك كطالب عشان تشترك في الكورس.</p><button class="btn" onclick="closeModal();go('login')">تسجيل الدخول</button>`);return}
if(DB.enrollments.some(e=>e.studentId==session.id&&e.courseId==id)){toast("إنت مشترك في الكورس ده بالفعل");go("course",id);return}
DB.enrollments.push({id:Date.now(),studentId:session.id,courseId:id});save();toast("تم الاشتراك بنجاح (تجريبي، بدون دفع)");go("course",id)}
function scrollRow(id,dir){const el=document.getElementById(id);if(el)el.scrollBy({left:dir*560,behavior:"smooth"})}
function home(){const ts=DB.teachers.filter(t=>(!filters.grade||t.grades.includes(filters.grade))&&(!filters.track||t.tracks.includes(filters.track)));
const subs=DB.subjects.filter(s=>s.grade===filters.sgrade);
const icons={"اللغة العربية":"📖","اللغة الإنجليزية":"🔤","الفيزياء":"⚛️","الكيمياء":"🧪","الأحياء":"🧬","الرياضيات":"➗","التاريخ":"🏛️","الجغرافيا":"🌍","الفلسفة":"🤔","الألماني":"🇩🇪","الفرنسي":"🇫🇷","البرمجة":"💻"};
return `<div class="wrap"><div class="hero"><div class="hero-text"><span class="hero-chip">🎓 إعدادي وثانوي • شرح وواجبات وامتحانات</span><h1>منصة <span class="hl">فريم</span><br>مذاكرتك بقت أبسط<br>ونجاحك أقرب</h1><p>كل اللي محتاجه في مكان واحد: مدرسين شاطرين، كورسات منظمة، ومتابعة خطوة بخطوة من موبايلك أو اللابتوب.</p>
<button class="btn green big" onclick="go('register')">ابدأ رحلتك 🚀</button>
<div class="stats"><div class="stat"><b>${DB.teachers.length}</b>مدرس</div><div class="stat"><b>${DB.courses.length}</b>كورس</div><div class="stat"><b>${DB.students.length}</b>طالب</div><div class="stat"><b>${DB.subjects.length}</b>مادة</div></div></div>
<div class="hero-art" aria-hidden="true"><div class="phone"><div class="phone-top">فريم</div><div class="phone-play">▶</div><div class="phone-line w80"></div><div class="phone-line w60"></div><div class="phone-badge">🏆 +40 نقطة</div></div><div class="float f1">📚</div><div class="float f2">✏️</div><div class="float f3">💡</div><div class="float f4">🎯</div></div></div>
<section><div class="sec-head"><div><h2 class="sec">مدرسينا مش زي أي مدرسين 👨‍🏫</h2><p class="sub">اختر الصف والشعبة وشوف المدرسين المناسبين ليك، كل مدرس له أسلوبه وطريقته في تبسيط المعلومة.</p></div><div class="arrows"><button class="arrow" onclick="scrollRow('trow',1)">›</button><button class="arrow" onclick="scrollRow('trow',-1)">‹</button></div></div>
<div class="filters"><select onchange="filters.grade=this.value;filters.track='';render()"><option value="">اختر الصف الدراسي</option>${GRADES.map(g=>`<option ${filters.grade===g?"selected":""}>${g}</option>`).join("")}</select>
<select onchange="filters.track=this.value;render()"><option value="">اختر الشعبة العلمية</option>${(TRACKS[filters.grade]||[]).map(g=>`<option ${filters.track===g?"selected":""}>${g}</option>`).join("")}</select></div>
<div class="carousel" id="trow">${ts.map(t=>`<div class="card teacher-card"><div class="portrait"><span>${esc(t.name[0])}</span></div><h3><a href="#" onclick="go('teacher',${t.id});return false">${esc(t.name)}</a></h3><span class="badge">${esc(t.subject)}</span><p>${esc(t.bio)}</p><button class="btn sm ghost" onclick="go('teacher',${t.id})">شوف كورساته</button></div>`).join("")||"<p>لا يوجد مدرسون بهذا الفلتر.</p>"}</div></section>
<section><h2 class="sec center">إزاي فريم بيشتغل؟ 🤔</h2><p class="sub center">خمس خطوات بسيطة من أول ما تسجل لحد ما تشوف ترتيبك بين زمايلك.</p><div class="steps">${[["🎯","اختر الصف والمادة"],["👀","شوف المدرسين والكورسات"],["📱","اشترك واتعلم من موبايلك أو لابتوبك"],["🏆","شاهد الدروس وحل الامتحانات واجمع نقاط"],["💬","اسأل ونافس وشوف ترتيبك بين زمايلك"]].map((s,i)=>`<div class="step"><b class="num">${i+1}</b><div class="step-icon">${s[0]}</div><h3>${s[1]}</h3></div>`).join("")}</div></section>
<section><div class="sec-head"><div><h2 class="sec">كورسات مختارة مخصوص ليك ✨</h2><p class="sub">مواد صفك الدراسي وعدد المدرسين والكورسات المتاحة في كل مادة.</p></div><div class="arrows"><button class="arrow" onclick="scrollRow('srow',1)">›</button><button class="arrow" onclick="scrollRow('srow',-1)">‹</button></div></div>
<div class="filters"><select onchange="filters.sgrade=this.value;render()">${GRADES.map(g=>`<option ${filters.sgrade===g?"selected":""}>${g}</option>`).join("")}</select></div>
<div class="carousel" id="srow">${subs.map(s=>{const cs=DB.courses.filter(c=>c.subject===s.name&&c.grade===s.grade);return `<div class="card subject-card"><div class="subject-icon">${icons[s.name]||"📘"}</div><h3>${esc(s.name)}</h3><span class="badge">${esc(s.grade)}</span><p class="muted">👨‍🏫 ${new Set(cs.map(c=>c.teacherId)).size} مدرس • 📚 ${cs.length} كورس</p><button class="btn sm" onclick="go('subject',${s.id})">اعرف اكثر</button></div>`}).join("")||"<p>لا توجد مواد لهذا الصف حاليًا.</p>"}</div></section>
<section><div class="sec-head"><div><h2 class="sec">كورسات مختارة مخصوص ليك 🎬</h2><p class="sub">محاضرات وباقات مقترحة ليك، شهرية وثلاثة شهور ومراجعات وتأسيس.</p></div><button class="btn ghost sm" onclick="go('register')">الكل</button></div><div class="grid courses-grid">${DB.courses.map(courseCard).join("")}</div></section>
<section><div class="join-cta"><div><h2>إنت مدرس؟ انضم لفريق فريم 👩‍🏫</h2><p>درّس مناهج الإعدادي والثانوي ووصل لآلاف الطلبة من مكانك.</p></div><button class="btn green big" onclick="go('join')">ابدأ رحلتك الآن</button></div></section></div>`}
function teacherPage(id){const t=teacher(id);if(!t)return home();const cs=DB.courses.filter(c=>c.teacherId==id);
return `<div class="wrap"><div class="panel"><div class="avatar">${esc(t.name[0])}</div><h1>${esc(t.name)}</h1><span class="badge">${esc(t.subject)}</span>${t.grades.map(g=>`<span class="badge">${esc(g)}</span>`).join("")}<p>${esc(t.bio)}</p><p><b>${cs.length}</b> كورس • <b>${DB.enrollments.filter(e=>cs.some(c=>c.id==e.courseId)).length}</b> اشتراك</p></div>
<h2 class="sec">كورسات المدرس</h2><div class="grid">${cs.map(courseCard).join("")||"<p>لا توجد كورسات بعد.</p>"}</div></div>`}
function subjectPage(id){const s=DB.subjects.find(x=>x.id==id);if(!s)return home();const cs=DB.courses.filter(c=>c.subject===s.name);
return `<div class="wrap"><h1>${esc(s.name)} — ${esc(s.grade)}</h1><div class="grid">${cs.map(courseCard).join("")||"<p>لا توجد كورسات في المادة دي حاليًا.</p>"}</div></div>`}
function coursePage(id){const c=course(id);if(!c)return home();const t=teacher(c.teacherId);const enrolled=session&&session.role==="student"&&DB.enrollments.some(e=>e.studentId==session.id&&e.courseId==id);
let body="";
if(courseTab==="about")body=c.lessons.map((l,i)=>`<div class="lesson"><b>${esc(l.title)}</b><div class="parts">${l.parts.map(p=>`<button class="btn ghost sm" onclick="lessonPart(${c.id},${i},'${p}')">${p}</button>`).join("")}</div></div>`).join("");
if(courseTab==="forum")body=DB.forum.filter(f=>f.courseId==id).map(f=>`<div class="lesson"><b>${esc(f.author)}</b><p>${esc(f.text)}</p>${f.reply?`<p>↩ ${esc(f.reply)}</p>`:""}</div>`).join("")+`<textarea id="fq" placeholder="اكتب سؤالك..."></textarea><br><button class="btn sm" onclick="askForum(${id})">انشر السؤال</button>`;
if(courseTab==="live")body=DB.sessions.filter(s=>s.courseId==id).map(s=>`<div class="lesson"><b>${esc(s.title)}</b><div>${esc(s.when)}</div><button class="btn sm" onclick="toast('الجلسة التجريبية هتبدأ في موعدها')">انضم للجلسة</button></div>`).join("")||"<p>لا توجد جلسات مباشرة مجدولة.</p>";
return `<div class="wrap"><div class="panel"><div class="cover">${esc(c.subject)}</div><h1>${esc(c.title)}</h1>
${c.mandatory?'<span class="badge red">إلزامي — متابعة بمواعيد</span>':'<span class="badge grn">مرن — ذاكر براحتك</span>'}<span class="badge">${esc(c.grade)}</span>
<p>${esc(c.desc)}</p><p>المدرس: <a href="#" onclick="go('teacher',${t.id});return false">${esc(t.name)}</a> • ${esc(c.start)} ← ${esc(c.end)}</p>
<div class="price">${c.price?c.price+" جنيه":"مجاني"}</div>
${enrolled?'<span class="badge grn">مشترك</span>':`<button class="btn green" onclick="subscribe(${c.id})">${c.price?"اشترك الآن":"اشترك ببلاش"}</button>`}</div>
<div class="tabs">${[["about","عن الكورس"],["forum","المنتدى"],["live","الجلسات المباشرة"]].map(x=>`<button class="tab ${courseTab===x[0]?"on":""}" onclick="courseTab='${x[0]}';render()">${x[1]}</button>`).join("")}</div>${body}</div>`}
function lessonPart(cid,li,part){const c=course(cid),l=c.lessons[li];
if(part==="امتحان"){modal(`<h3>امتحان: ${esc(l.title)}</h3>${[1,2,3,4].map(n=>`<p>${n}. سؤال تجريبي رقم ${n}؟</p><label><input type="radio" name="q${n}" value="1"> إجابة صحيحة</label><label><input type="radio" name="q${n}" value="0"> إجابة خاطئة</label>`).join("")}<br><button class="btn green" onclick="submitExam(${cid})">سلّم الامتحان</button>`);return}
if(part==="تسليم واجب"){modal(`<h3>واجب: ${esc(l.title)}</h3><textarea id="hw" placeholder="اكتب إجابتك..."></textarea><br><button class="btn green" onclick="submitHw(${cid})">سلّم الواجب</button>`);return}
modal(`<h3>${part}: ${esc(l.title)}</h3><div class="cover">▶ ${part}</div><p>محتوى تجريبي للدرس. في النسخة الحقيقية هنا فيديو الشرح أو التطبيق التفاعلي.</p><button class="btn" onclick="closeModal()">إغلاق</button>`)}
function addPoints(n){if(session&&session.role==="student"){const s=student(session.id);if(s){s.points=(s.points||0)+n;save()}}}
function submitExam(cid){let score=0;for(let n=1;n<=4;n++){const r=document.querySelector(`input[name=q${n}]:checked`);if(r&&r.value==="1")score++}
if(session&&session.role==="student")DB.results.push({id:Date.now(),studentId:session.id,courseId:cid,type:"امتحان",title:course(cid).title,score,total:4});
addPoints(score*10);save();modal(`<h3>نتيجة الامتحان: ${score} من 4</h3><p>+${score*10} نقطة</p><button class="btn" onclick="closeModal();render()">تمام</button>`)}
function submitHw(cid){if(session&&session.role==="student")DB.results.push({id:Date.now(),studentId:session.id,courseId:cid,type:"واجب",title:course(cid).title,score:null,total:10});
addPoints(5);save();closeModal();toast("تم تسليم الواجب +5 نقاط")}
function askForum(cid){const v=$("#fq").value.trim();if(!v)return;DB.forum.push({id:Date.now(),courseId:cid,author:session?session.name:"زائر",text:v,reply:""});save();render()}
function loginPage(){return `<div class="wrap"><div class="panel" style="max-width:480px;margin:30px auto"><h1>تسجيل الدخول</h1>
<label>رقم الموبايل</label><input id="ph" style="width:100%" placeholder="01000000001">
<label>كلمة المرور</label><input id="pw" type="password" style="width:100%" placeholder="123456">
<p><button class="btn ghost sm" onclick="let p=document.getElementById('pw');p.type=p.type==='password'?'text':'password'">إظهار/إخفاء</button>
<button class="btn ghost sm" onclick="toast('هنبعت لك كود استرجاع على موبايلك (تجريبي)')">نسيت كلمة المرور؟</button></p>
<button class="btn green" style="width:100%" onclick="doLogin()">دخول</button>
<div class="panel"><b>حسابات تجريبية:</b><br>طالب: 01000000001 / 123456<br>مدرس (أحمد الشاذلي): 01000000002 / 123456<br>أدمن: admin / 123456</div>
<p>لسه معندكش حساب؟ <a href="#" onclick="go('register');return false">حساب جديد</a></p></div></div>`}
function doLogin(){const ph=$("#ph").value.trim(),pw=$("#pw").value;
if(ph==="admin"&&pw==="123456"){setSession({role:"admin",name:"الأدمن"});go("admin");return}
const t=DB.teachers.find(x=>x.phone===ph&&x.password===pw);if(t){setSession({role:"teacher",id:t.id,name:t.name});go("teacherPanel");return}
const s=DB.students.find(x=>x.phone===ph&&x.password===pw);if(s){if(s.status!=="مفعّل"){toast("حسابك لسه قيد المراجعة");return}setSession({role:"student",id:s.id,name:s.name});go("student");return}
toast("بيانات الدخول غير صحيحة")}
let regStep=1,regData={};
function registerPage(){const steps=[`<label>الاسم الأول</label><input id="r1"><label>الاسم الثاني</label><input id="r2"><label>الاسم الثالث</label><input id="r3"><label>الاسم الرابع</label><input id="r4">`,
`<label>رقم الموبايل</label><input id="rph"><label>الصف الدراسي</label><select id="rgr">${GRADES.map(g=>`<option>${g}</option>`).join("")}</select><label>الرقم القومي</label><input id="rnid">`,
`<label>كلمة المرور</label><input id="rpw" type="password"><p>طلبك هيتراجع ويتفعل من الإدارة، وتقدر تتابع حالته بتسجيل الدخول.</p>`];
return `<div class="wrap"><div class="panel modal-box" style="margin:30px auto"><h1>حساب جديد</h1>
<div class="progress"><i style="width:${regStep*33}%"></i></div><p>خطوة ${regStep} من 3</p>${steps[regStep-1]}<br>
${regStep>1?`<button class="btn ghost" onclick="regStep--;render()">رجوع</button>`:""}
<button class="btn green" onclick="regNext()">${regStep<3?"التالي":"إرسال الطلب"}</button></div></div>`}
function regNext(){if(regStep===1){regData.name=[$("#r1").value,$("#r2").value,$("#r3").value,$("#r4").value].join(" ").trim();if(regData.name.length<3){toast("اكتب اسمك");return}}
if(regStep===2){regData.phone=$("#rph").value.trim();regData.grade=$("#rgr").value;if(!regData.phone){toast("اكتب رقم الموبايل");return}}
if(regStep===3){DB.students.push({id:Date.now(),name:regData.name,phone:regData.phone,password:$("#rpw").value||"123456",grade:regData.grade,status:"قيد المراجعة",points:0});save();regStep=1;toast("تم إرسال طلب التسجيل، قيد المراجعة");go("login");return}
regStep++;render()}
function joinPage(){return `<div class="wrap"><div class="panel modal-box" style="margin:30px auto"><h1>انضم لفريق المنصة</h1>
<label>الوظيفة</label><select id="job"><option>مدرس</option><option>مساعد مدرس</option><option>دعم فني</option></select>
<label>الاسم بالكامل</label><input id="jn"><label>رقم الموبايل</label><input id="jph"><br>
<button class="btn green" onclick="DB.join.push({id:Date.now(),name:document.getElementById('jn').value,job:document.getElementById('job').value,status:'جديد'});save();toast('تم إرسال طلب الانضمام');go('home')">إرسال</button></div></div>`}
function studentPage(){if(!session||session.role!=="student")return loginPage();const s=student(session.id);
const my=DB.enrollments.filter(e=>e.studentId==s.id).map(e=>course(e.courseId)).filter(Boolean);
const board=[...DB.students].sort((a,b)=>(b.points||0)-(a.points||0));
return `<div class="wrap"><h1>أهلًا ${esc(s.name)}</h1><p><span class="badge">${esc(s.grade)}</span> <span class="badge grn">${s.points||0} نقطة</span></p>
<h2 class="sec">كورساتي</h2><div class="grid">${my.map(courseCard).join("")||"<p>لسه مشتركتش في كورسات.</p>"}</div>
<h2 class="sec">نتائجي</h2><div class="panel tbl"><table><tr><th>النوع</th><th>العنوان</th><th>النتيجة</th></tr>${DB.results.filter(r=>r.studentId==s.id).map(r=>`<tr><td>${esc(r.type)}</td><td>${esc(r.title)}</td><td>${r.score==null?"قيد التصحيح":r.score+" / "+r.total}</td></tr>`).join("")}</table></div>
<h2 class="sec">لوحة الصدارة</h2><div class="panel">${board.map((x,i)=>`<p>${i+1}. ${esc(x.name)} — ${x.points||0} نقطة</p>`).join("")}</div></div>`}
function modal(html){$("#modal").innerHTML=`<div class="overlay" onclick="if(event.target===this)closeModal()"><div class="modal-box">${html}</div></div>`}
function closeModal(){$("#modal").innerHTML=""}
function searchModal(){modal(`<h3>ابحث في الكورسات</h3><input id="sq" style="width:100%" placeholder="اسم الكورس أو المادة أو المدرس" oninput="searchRes(this.value)"><div id="sres"></div>`);searchRes("")}
function searchRes(q){const res=DB.courses.filter(c=>(c.title+c.subject+(teacher(c.teacherId)||{}).name).includes(q));
$("#sres").innerHTML=res.map(c=>`<p><a href="#" onclick="closeModal();go('course',${c.id});return false">${esc(c.title)}</a> — ${c.price?c.price+" جنيه":"مجاني"}</p>`).join("")||"<p>لا نتائج.</p>"}
function supportModal(){modal(`<h3>تواصل مع الدعم</h3><label>الاسم</label><input id="sn"><label>رقم الموبايل</label><input id="sc">
<label>نوع المشكلة</label><select id="scat"><option>اشتراك</option><option>حساب</option><option>كورس</option><option>أخرى</option></select>
<label>رسالتك</label><textarea id="st"></textarea><br><button class="btn green" onclick="DB.support.push({id:Date.now(),name:document.getElementById('sn').value,contact:document.getElementById('sc').value,category:document.getElementById('scat').value,text:document.getElementById('st').value,status:'مفتوحة'});save();closeModal();toast('تم إرسال تذكرة الدعم')">إرسال</button>`)}

// ===== لوحات التحكم حسب الصلاحيات =====
function guard(role){return session&&session.role===role}
function crudTable(title,rows,cols,addFn,delColl){return `<div class="panel"><h2>${title}</h2>
<div class="filters"><input placeholder="بحث..." oninput="let q=this.value;[...this.closest('.panel').querySelectorAll('tbody tr')].forEach(r=>r.style.display=r.textContent.includes(q)?'':'none')">
${addFn?`<button class="btn green sm" onclick="${addFn}">+ إضافة</button>`:""}</div>
<div class="tbl"><table><thead><tr>${cols.map(c=>`<th>${c[0]}</th>`).join("")}<th>إجراءات</th></tr></thead><tbody>
${rows.map(r=>`<tr>${cols.map(c=>`<td>${esc(c[1](r))}</td>`).join("")}<td>${delColl?`<button class="btn red sm" onclick="delItem('${delColl}',${r.id})">حذف</button>`:""}</td></tr>`).join("")}
</tbody></table></div></div>`}
function delItem(coll,id){if(!guard("admin")&&!(guard("teacher")&&["courses","sessions","forum"].includes(coll))){toast("مش من صلاحياتك");return}
if(guard("teacher")){const mine=DB.courses.filter(c=>c.teacherId==session.id).map(c=>c.id);
const item=DB[coll].find(x=>x.id==id);const cid=coll==="courses"?id:item&&item.courseId;
if(!mine.includes(cid)){toast("مش من صلاحياتك");return}}
DB[coll]=DB[coll].filter(x=>x.id!=id);save();toast("تم الحذف");render()}
function formModal(title,fields,onSave){window._onSave=onSave;
modal(`<h3>${title}</h3>${fields.map(f=>`<label>${f[1]}</label>${f[2]?`<select id="f_${f[0]}">${f[2].map(o=>`<option>${esc(o)}</option>`).join("")}</select>`:`<input id="f_${f[0]}" value="${esc(f[3]||"")}">`}`).join("")}
<br><button class="btn green" onclick="window._onSave()">حفظ</button> <button class="btn ghost" onclick="closeModal()">إلغاء</button>`)}
const fv=id=>document.getElementById("f_"+id).value;
function addTeacher(){formModal("إضافة مدرس",[["name","الاسم"],["subject","المادة"],["phone","الموبايل"]],()=>{DB.teachers.push({id:Date.now(),name:fv("name"),subject:fv("subject"),grades:["الثالث الثانوي"],tracks:["علمي علوم"],bio:"",phone:fv("phone"),password:"123456"});save();closeModal();render()})}
function addSubject(){formModal("إضافة مادة",[["name","المادة"],["grade","الصف",GRADES]],()=>{DB.subjects.push({id:Date.now(),name:fv("name"),grade:fv("grade")});save();closeModal();render()})}
function addCourse(teacherId){formModal("إضافة كورس",[["title","عنوان الكورس"],["subject","المادة"],["grade","الصف",GRADES],["price","السعر بالجنيه"],["pkg","الباقة",["اشتراك شهري","باقة 3 شهور","باقة الترم","محاضرة واحدة","تأسيس مجاني"]],["mandatory","النوع",["مرن","إلزامي"]]],()=>{
DB.courses.push({id:Date.now(),teacherId:teacherId||DB.teachers[0].id,subject:fv("subject"),grade:fv("grade"),price:+fv("price")||0,pkg:fv("pkg"),mandatory:fv("mandatory")==="إلزامي",title:fv("title"),desc:"وصف الكورس",start:"1 يناير 2027",end:"31 مارس 2027",lessons:[{id:1,title:"الدرس 1",parts:["شرح","تطبيق تفاعلي","تسليم واجب","امتحان"]}]});save();closeModal();render()})}
function addLesson(cid){formModal("إضافة درس",[["title","عنوان الدرس"]],()=>{course(cid).lessons.push({id:Date.now(),title:fv("title"),parts:["شرح","تطبيق تفاعلي","تسليم واجب","امتحان"]});save();closeModal();render()})}
function addSession(courseIds){formModal("جلسة مباشرة",[["title","العنوان"],["when","الموعد"],["courseId","رقم الكورس",courseIds.map(String)]],()=>{DB.sessions.push({id:Date.now(),courseId:+fv("courseId"),title:fv("title"),when:fv("when")});save();closeModal();render()})}
function setStatus(coll,id,status){const x=DB[coll].find(y=>y.id==id);if(x){x.status=status;save();render()}}
function gradeResult(id){formModal("تصحيح",[["score","الدرجة"]],()=>{const r=DB.results.find(x=>x.id==id);r.score=+fv("score")||0;save();closeModal();render()})}
function overviewCards(cards){return `<div class="stats" style="justify-content:flex-start">${cards.map(c=>`<div class="stat"><b>${c[1]}</b>${c[0]}</div>`).join("")}</div>`}
function adminPage(){if(!guard("admin"))return `<div class="wrap"><div class="panel"><h1>لوحة تحكم الأدمن</h1><p>الصفحة دي للأدمن بس.</p><button class="btn" onclick="demoLogin('admin')">دخول أدمن تجريبي</button></div></div>`;
const secs=[["overview","نظرة عامة"],["students","الطلاب وطلبات التسجيل"],["teachers","المدرسين"],["subjects","المواد والصفوف"],["courses","الكورسات والباقات"],["lessons","الدروس"],["enrollments","الاشتراكات"],["results","الواجبات والامتحانات"],["points","النقاط والصدارة"],["forum","المنتدى"],["sessions","الجلسات المباشرة"],["join","طلبات الانضمام"],["support","تذاكر الدعم"],["settings","إعدادات المنصة"]];
let body="";
if(adminSec==="overview")body=overviewCards([["طالب",DB.students.length],["مدرس",DB.teachers.length],["كورس",DB.courses.length],["اشتراك",DB.enrollments.length],["طلب تسجيل",DB.students.filter(s=>s.status!=="مفعّل").length],["تذكرة دعم",DB.support.filter(s=>s.status==="مفتوحة").length]])+`<div class="panel"><h3>تبديل الأدوار للتجربة</h3><button class="btn sm" onclick="switchRole('teacher')">ادخل كمدرس</button></div>`;
if(adminSec==="students")body=crudTable("الطلاب وطلبات التسجيل",DB.students,[["الاسم",r=>r.name],["الموبايل",r=>r.phone],["الصف",r=>r.grade],["الحالة",r=>r.status],["النقاط",r=>r.points||0]],null,"students")
.replaceAll("حذف</button>","حذف</button>"); 
if(adminSec==="students")body+=DB.students.filter(s=>s.status!=="مفعّل").map(s=>`<div class="panel">${esc(s.name)} — ${esc(s.status)} <button class="btn green sm" onclick="setStatus('students',${s.id},'مفعّل')">قبول وتفعيل</button> <button class="btn red sm" onclick="setStatus('students',${s.id},'مرفوض')">رفض</button></div>`).join("");
if(adminSec==="teachers")body=crudTable("المدرسين",DB.teachers,[["الاسم",r=>r.name],["المادة",r=>r.subject],["الموبايل",r=>r.phone],["الصفوف",r=>r.grades.join("، ")]],"addTeacher()","teachers");
if(adminSec==="subjects")body=crudTable("المواد",DB.subjects,[["المادة",r=>r.name],["الصف",r=>r.grade]],"addSubject()","subjects");
if(adminSec==="courses")body=crudTable("الكورسات",DB.courses,[["العنوان",r=>r.title],["المدرس",r=>(teacher(r.teacherId)||{}).name],["الصف",r=>r.grade],["السعر",r=>r.price+" جنيه"],["الباقة",r=>r.pkg],["النوع",r=>r.mandatory?"إلزامي":"مرن"]],"addCourse()","courses");
if(adminSec==="lessons")body=DB.courses.map(c=>`<div class="panel"><b>${esc(c.title)}</b> <button class="btn green sm" onclick="addLesson(${c.id})">+ درس</button>${c.lessons.map(l=>`<p>${esc(l.title)} — ${l.parts.join(" / ")}</p>`).join("")}</div>`).join("");
if(adminSec==="enrollments")body=crudTable("الاشتراكات",DB.enrollments,[["الطالب",r=>(student(r.studentId)||{}).name],["الكورس",r=>(course(r.courseId)||{}).title]],null,"enrollments");
if(adminSec==="results")body=crudTable("الواجبات والامتحانات والنتائج",DB.results,[["الطالب",r=>(student(r.studentId)||{}).name],["النوع",r=>r.type],["العنوان",r=>r.title],["النتيجة",r=>r.score==null?"قيد التصحيح":r.score+" / "+r.total]],null,null)
+DB.results.filter(r=>r.score==null).map(r=>`<div class="panel">${esc((student(r.studentId)||{}).name)} — ${esc(r.title)} <button class="btn sm" onclick="gradeResult(${r.id})">تصحيح</button></div>`).join("");
if(adminSec==="points")body=crudTable("النقاط والصدارة",[...DB.students].sort((a,b)=>(b.points||0)-(a.points||0)),[["الطالب",r=>r.name],["الصف",r=>r.grade],["النقاط",r=>r.points||0]],null,null);
if(adminSec==="forum")body=crudTable("المنتدى",DB.forum,[["الكورس",r=>(course(r.courseId)||{}).title],["الكاتب",r=>r.author],["النص",r=>r.text],["الرد",r=>r.reply||"—"]],null,"forum");
if(adminSec==="sessions")body=crudTable("الجلسات المباشرة",DB.sessions,[["العنوان",r=>r.title],["الكورس",r=>(course(r.courseId)||{}).title],["الموعد",r=>r.when]],`addSession([${DB.courses.map(c=>c.id).join(",")}])`,"sessions");
if(adminSec==="join")body=crudTable("طلبات الانضمام",DB.join,[["الاسم",r=>r.name],["الوظيفة",r=>r.job],["الحالة",r=>r.status]],null,"join");
if(adminSec==="support")body=crudTable("تذاكر الدعم",DB.support,[["الاسم",r=>r.name],["التواصل",r=>r.contact],["النوع",r=>r.category],["الرسالة",r=>r.text],["الحالة",r=>r.status]],null,"support")
+DB.support.filter(s=>s.status==="مفتوحة").map(s=>`<div class="panel">${esc(s.name)} <button class="btn green sm" onclick="setStatus('support',${s.id},'مغلقة')">إغلاق التذكرة</button></div>`).join("");
if(adminSec==="settings")body=`<div class="panel modal-box"><h2>إعدادات المنصة</h2><label>اسم المنصة</label><input id="setName" value="${esc(DB.settings.name)}">
<label>بريد الدعم</label><input id="setSup" value="${esc(DB.settings.support)}"><br>
<button class="btn green" onclick="DB.settings.name=document.getElementById('setName').value;DB.settings.support=document.getElementById('setSup').value;save();toast('تم حفظ الإعدادات');render()">حفظ</button>
<button class="btn red" onclick="localStorage.removeItem('frame_v1');localStorage.removeItem('noor_v1');location.reload()">إعادة البيانات التجريبية</button></div>`;
return `<div class="wrap"><h1>لوحة تحكم الأدمن</h1><div class="admin"><aside class="side">${secs.map(s=>`<button class="${adminSec===s[0]?"on":""}" onclick="adminSec='${s[0]}';render()">${s[1]}</button>`).join("")}</aside><div>${body}</div></div></div>`}
function teacherPanel(){if(!guard("teacher"))return `<div class="wrap"><div class="panel"><h1>لوحة تحكم المدرس</h1><p>الصفحة دي للمدرسين بس، وكل مدرس يشوف محتواه فقط.</p><button class="btn" onclick="demoLogin('teacher')">دخول مدرس تجريبي</button></div></div>`;
const me=teacher(session.id),myCourses=DB.courses.filter(c=>c.teacherId==me.id),myIds=myCourses.map(c=>c.id);
const myEnroll=DB.enrollments.filter(e=>myIds.includes(e.courseId));
const myStudents=[...new Set(myEnroll.map(e=>e.studentId))].map(student).filter(Boolean);
const myResults=DB.results.filter(r=>myIds.includes(r.courseId));
const secs=[["overview","نظرة عامة"],["courses","كورساتي"],["lessons","دروسي"],["students","طلابي"],["results","واجباتي وامتحاناتي"],["points","نقاط طلابي"],["forum","منتدى كورساتي"],["sessions","جلساتي المباشرة"],["profile","ملفي"]];
let body="";
if(teacherSec==="overview")body=overviewCards([["كورساتي",myCourses.length],["طلابي",myStudents.length],["اشتراكات",myEnroll.length],["نتائج",myResults.length]])+`<div class="panel"><h3>تبديل الأدوار للتجربة</h3><button class="btn sm" onclick="switchRole('admin')">ادخل كأدمن</button></div>`;
if(teacherSec==="courses")body=crudTable("كورساتي",myCourses,[["العنوان",r=>r.title],["الصف",r=>r.grade],["السعر",r=>r.price+" جنيه"],["الباقة",r=>r.pkg],["النوع",r=>r.mandatory?"إلزامي":"مرن"]],`addCourse(${me.id})`,"courses");
if(teacherSec==="lessons")body=myCourses.map(c=>`<div class="panel"><b>${esc(c.title)}</b> <button class="btn green sm" onclick="addLesson(${c.id})">+ درس</button>${c.lessons.map(l=>`<p>${esc(l.title)} — ${l.parts.join(" / ")}</p>`).join("")}</div>`).join("")||"<p>لا كورسات بعد.</p>";
if(teacherSec==="students")body=crudTable("طلابي المشتركين في كورساتي",myStudents,[["الاسم",r=>r.name],["الصف",r=>r.grade],["النقاط",r=>r.points||0]],null,null);
if(teacherSec==="results")body=crudTable("واجباتي وامتحاناتي ونتائجها",myResults,[["الطالب",r=>(student(r.studentId)||{}).name],["النوع",r=>r.type],["العنوان",r=>r.title],["النتيجة",r=>r.score==null?"قيد التصحيح":r.score+" / "+r.total]],null,null)
+myResults.filter(r=>r.score==null).map(r=>`<div class="panel">${esc((student(r.studentId)||{}).name)} — ${esc(r.title)} <button class="btn sm" onclick="gradeResult(${r.id})">تصحيح</button></div>`).join("");
if(teacherSec==="points")body=crudTable("نقاط طلابي",[...myStudents].sort((a,b)=>(b.points||0)-(a.points||0)),[["الطالب",r=>r.name],["النقاط",r=>r.points||0]],null,null);
if(teacherSec==="forum")body=crudTable("منتدى كورساتي",DB.forum.filter(f=>myIds.includes(f.courseId)),[["الكورس",r=>(course(r.courseId)||{}).title],["الكاتب",r=>r.author],["النص",r=>r.text],["الرد",r=>r.reply||"—"]],null,"forum");
if(teacherSec==="sessions")body=crudTable("جلساتي المباشرة",DB.sessions.filter(s=>myIds.includes(s.courseId)),[["العنوان",r=>r.title],["الكورس",r=>(course(r.courseId)||{}).title],["الموعد",r=>r.when]],`addSession([${myIds.join(",")}])`,"sessions");
if(teacherSec==="profile")body=`<div class="panel modal-box"><h2>ملفي</h2><label>الاسم</label><input id="tpName" value="${esc(me.name)}"><label>المادة</label><input id="tpSub" value="${esc(me.subject)}"><label>نبذة</label><textarea id="tpBio">${esc(me.bio)}</textarea><br>
<button class="btn green" onclick="let t=teacher(${me.id});t.name=document.getElementById('tpName').value;t.subject=document.getElementById('tpSub').value;t.bio=document.getElementById('tpBio').value;save();toast('تم حفظ الملف');render()">حفظ</button></div>`;
return `<div class="wrap"><h1>لوحة تحكم المدرس — ${esc(me.name)}</h1><p class="sub">صلاحياتك مقيدة بكورساتك وطلابك فقط.</p><div class="admin"><aside class="side">${secs.map(s=>`<button class="${teacherSec===s[0]?"on":""}" onclick="teacherSec='${s[0]}';render()">${s[1]}</button>`).join("")}</aside><div>${body}</div></div></div>`}
function footer(){return `<footer><div class="wrap foot-grid"><div><a class="logo" href="#" onclick="go('home');return false"><span class="logo-mark">📚</span><span class="logo-text">فريم<small>منصة تعليمية</small></span></a><p>بنجهزك للثانوية العامة وما بعدها، بخطوات بسيطة ومتابعة مستمرة.</p><p>© 2026 فريم — نسخة تجريبية، البيانات محفوظة في متصفحك فقط.</p></div>
<div><h4>الصفحات</h4><p><a href="#" onclick="go('home');return false">الرئيسية</a></p><p><a href="#" onclick="go('register');return false">حساب جديد</a></p><p><a href="#" onclick="go('login');return false">تسجيل الدخول</a></p><p><a href="#" onclick="go('join');return false">انضم للفريق</a></p></div>
<div><h4>تابعنا</h4><p><a href="#" onclick="toast('روابط السوشيال تجريبية');return false">فيسبوك</a></p><p><a href="#" onclick="toast('روابط السوشيال تجريبية');return false">إنستجرام</a></p><p><a href="#" onclick="toast('روابط السوشيال تجريبية');return false">تيك توك</a></p><p><a href="#" onclick="toast('روابط السوشيال تجريبية');return false">يوتيوب</a></p></div></div></footer>`}
function render(){document.body.classList.toggle("dark",dark);
const pages={home:()=>home(),teacher:()=>teacherPage(view.id),subject:()=>subjectPage(view.id),course:()=>coursePage(view.id),login:loginPage,register:registerPage,join:joinPage,student:studentPage,admin:adminPage,teacherPanel:teacherPanel};
$("#app").innerHTML=header()+(pages[view.name]||home)()+footer()}
$("#supportBtn").onclick=supportModal;
render();
