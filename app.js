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
function defaultSite(){return {
  branding:{
    name:"فريم",
    tagline:"منصة تعليمية",
    metaDesc:"فريم — منصة تعليمية عربية لطلبة الإعدادي والثانوي",
    support:"support@example.com",
    logo:"/assets/aistudio/logo_fc0d49a7.png",
    logoShape:"circle",
    footerUseLogo:true,
    footerEmoji:"📚",
    primaryColor:"#43269a",
    accentColor:"#6741df",
    greenColor:"#6035dc",
    showSupportBtn:true,
    supportBtnText:"تواصل مع الدعم",
    showDarkToggle:true,
    showSearchBtn:true,
    searchBtnText:"ابحث في الموقع",
    showDemoButtons:true,
    loginBtnText:"تسجيل الدخول",
    registerBtnText:"حساب جديد",
    announcement:{enabled:false,text:"🎉 خصم خاص 20% على باقات الترم الجديد لفترة محدودة",bg:"#0b2547",color:"#ffffff",target:"register",url:""}
  },
  hero:{
    chip:"🎓 إعدادي وثانوي • شرح وواجبات وامتحانات",
    titleBefore:"مذاكرتك",
    titleHighlight:"أسهل",
    titleLine2:"ونجاحك أقرب",
    titleLine3:"",
    desc:"كل اللي محتاجه في مكان واحد: مدرسين شاطرين، كورسات منظمة، ومتابعة خطوة بخطوة من موبايلك أو اللابتوب.",
    ctaText:"ابدأ رحلتك",
    ctaTarget:"register",
    ctaUrl:"",
    showArt:true,
    phoneBadge:"🏆 +40 نقطة",
    floats:["📚","✏️","💡","🎯"],
    showStats:true,
    statsLabels:{teachers:"مدرس",courses:"كورس",students:"طالب",subjects:"مادة"}
  },
  steps:[
    {id:1,icon:"🎯",text:"اختر الصف والمادة"},
    {id:2,icon:"👀",text:"شوف المدرسين والكورسات"},
    {id:3,icon:"📱",text:"اشترك واتعلم من موبايلك أو لابتوبك"},
    {id:4,icon:"🏆",text:"شاهد الدروس وحل الامتحانات واجمع نقاط"},
    {id:5,icon:"💬",text:"اسأل ونافس وشوف ترتيبك بين زمايلك"}
  ],
  widgets:[
    {id:"hero",type:"hero",label:"البانر الرئيسي (الهيرو)",enabled:true,title:"",subtitle:""},
    {id:"teachers",type:"teachers",label:"قسم المدرسين",enabled:true,title:"اختار مدرّسك",subtitle:"اختر الصف والشعبة وشوف المدرسين المناسبين ليك، كل مدرس له أسلوبه وطريقته في تبسيط المعلومة.",showFilters:true},
    {id:"steps",type:"steps",label:"خطوات العمل",enabled:true,title:"إزاي فريم بيشتغل؟ 🤔",subtitle:"خمس خطوات بسيطة من أول ما تسجل لحد ما تشوف ترتيبك بين زمايلك."},
    {id:"subjects",type:"subjects",label:"المواد حسب الصف",enabled:true,title:"المواد الدراسية",subtitle:"مواد صفك الدراسي وعدد المدرسين والكورسات المتاحة في كل مادة."},
    {id:"courses",type:"courses",label:"قائمة الكورسات",enabled:true,title:"كورسات مختارة مخصوص ليك 🎬",subtitle:"محاضرات وباقات مقترحة ليك، شهرية وثلاثة شهور ومراجعات وتأسيس.",ctaText:"الكل",ctaTarget:"courses",ctaUrl:""},
    {id:"joinCta",type:"joinCta",label:"دعوة انضمام المدرسين",enabled:true,title:"إنت مدرس؟ انضم لفريق فريم 👩‍🏫",subtitle:"درّس مناهج الإعدادي والثانوي ووصل لآلاف الطلبة من مكانك.",ctaText:"ابدأ رحلتك الآن",ctaTarget:"join",ctaUrl:""}
  ],
  menus:{
    header:[],
    footerDesc:"بنجهزك للثانوية العامة وما بعدها، بخطوات بسيطة ومتابعة مستمرة.",
    footerCopyright:"© 2026 فريم — نسخة تجريبية، البيانات محفوظة في متصفحك فقط.",
    footerPagesTitle:"الصفحات",
    footerPages:[
      {id:1,label:"الرئيسية",target:"home",url:""},
      {id:2,label:"حساب جديد",target:"register",url:""},
      {id:3,label:"تسجيل الدخول",target:"login",url:""},
      {id:4,label:"انضم للفريق",target:"join",url:""}
    ],
    footerSocialTitle:"تابعنا",
    footerSocial:[
      {id:1,label:"فيسبوك",url:""},
      {id:2,label:"إنستجرام",url:""},
      {id:3,label:"تيك توك",url:""},
      {id:4,label:"يوتيوب",url:""}
    ]
  }
}}
function ensureSite(db){
  const def=defaultSite();
  if(!db.site||typeof db.site!=="object")db.site={};
  const s=db.site;
  s.branding=Object.assign({},def.branding,s.branding||{});
  s.branding.announcement=Object.assign({},def.branding.announcement,(s.branding&&s.branding.announcement)||{});
  if(db.settings){
    if(db.settings.name&&!s._inited)s.branding.name=db.settings.name;
    if(db.settings.support&&!s._inited)s.branding.support=db.settings.support;
  }
  s.hero=Object.assign({},def.hero,s.hero||{});
  s.hero.statsLabels=Object.assign({},def.hero.statsLabels,(s.hero&&s.hero.statsLabels)||{});
  if(!Array.isArray(s.hero.floats)||s.hero.floats.length!==4)s.hero.floats=def.hero.floats.slice();
  if(!Array.isArray(s.steps))s.steps=def.steps;
  if(!Array.isArray(s.widgets)||!s.widgets.length)s.widgets=def.widgets;
  s.menus=Object.assign({},def.menus,s.menus||{});
  if(!Array.isArray(s.menus.header))s.menus.header=[];
  if(!Array.isArray(s.menus.footerPages))s.menus.footerPages=def.menus.footerPages;
  if(!Array.isArray(s.menus.footerSocial))s.menus.footerSocial=def.menus.footerSocial;
  if(!s._footerLogoEnabled){s.branding.footerUseLogo=true;s.branding.logo=s.branding.logo||def.branding.logo;s._footerLogoEnabled=true}
  s._inited=true;
  db.settings=Object.assign({},db.settings||{},{name:s.branding.name,support:s.branding.support});
  return db;
}
let DB;try{DB=JSON.parse(localStorage.getItem("frame_v1")||localStorage.getItem("noor_v1"))||null}catch(e){DB=null}
if(DB&&DB.settings&&!DB.site)DB.settings.name="فريم";
if(!DB||!DB.courses||!DB.courses.length){DB=mkCourses(seed());ensureSite(DB);save()}else{ensureSite(DB);save()}
function isCloudReady(){return Boolean(window.FRAME_FB&&window.FRAME_FB.ready)}
function isCloudUser(){return Boolean(session&&session.auth==="google"&&window.FRAME_FB&&window.FRAME_FB.user)}
function isCloudAdmin(){return Boolean(session&&session.auth==="google"&&window.FRAME_FB&&window.FRAME_FB.isAdmin)}
function coverTone(id){const s=String(id??"");let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;const m=Math.abs(h)%4;return m==1?"":m==2?"g":m==3?"p":"o"}
function save(){try{localStorage.setItem("frame_v1",JSON.stringify(DB));return true}catch(e){toast("المساحة التخزينية في المتصفح ممتلئة — جرّب صورة أصغر للوجو");return false}}
function saveSite(silent){
  const ok=save();
  if(isCloudAdmin()){
    window.FRAME_FB.saveSiteConfig(DB.site).then(()=>{if(!silent)toast("تم الحفظ في قاعدة البيانات")}).catch(()=>toast("تعذّر الحفظ في قاعدة البيانات"));
  }
  return ok;
}
let session=JSON.parse(localStorage.getItem("frame_session")||localStorage.getItem("noor_session")||"null");
if(session&&session.auth==="google")session=null;
let view={name:"home"},filters={grade:"",track:"",sgrade:"الثالث الثانوي",cgrade:"",cq:""},adminSec="overview",teacherSec="overview",courseTab="about",builderSub="widgets",dark=localStorage.getItem("frame_dark")==="1",cloudState={loaded:false,hasCloudData:false};
const $=s=>document.querySelector(s),esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeHex=(c,fb)=>/^#[0-9a-fA-F]{3,8}$/.test(String(c||"").trim())?String(c).trim():fb;
function safeUrl(u){const v=String(u||"").trim();if(!v)return"";if(v.startsWith("/")||v.startsWith("#"))return v;try{const p=new URL(v);return["https:","http:","mailto:","tel:"].includes(p.protocol)?v:""}catch(e){return""}}
function safeLogoSrc(src){const v=String(src||"").trim();if(!v)return"";if(v.startsWith("/"))return v;if(/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(v))return v;try{const p=new URL(v);return["https:","http:"].includes(p.protocol)?v:""}catch(e){return""}}
const SITE=()=>DB.site;
const teacher=id=>DB.teachers.find(t=>t.id==id),course=id=>DB.courses.find(c=>c.id==id),student=id=>DB.students.find(s=>s.id==id);
const NAV_TARGETS=[["home","الرئيسية"],["courses","كل الكورسات"],["register","حساب جديد"],["login","تسجيل الدخول"],["join","انضم للفريق"],["support","فتح الدعم"],["url","رابط خارجي"]];
function targetLabel(t){const f=NAV_TARGETS.find(x=>x[0]===t);return f?f[1]:t}
function navLinkHtml(label,target,url,cls){
  const safe=safeUrl(url);
  if(target==="url"&&safe)return `<a class="${cls||""}" href="${esc(safe)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
  if(target==="support")return `<a class="${cls||""}" href="#" onclick="supportModal();return false">${esc(label)}</a>`;
  const dest=NAV_TARGETS.some(x=>x[0]===target&&x[0]!=="url"&&x[0]!=="support")?target:"home";
  return `<a class="${cls||""}" href="#" onclick="go('${dest}');return false">${esc(label)}</a>`;
}
function navBtnHtml(label,target,url,cls){
  const safe=safeUrl(url);
  if(target==="url"&&safe)return `<a class="${cls||"btn"}" href="${esc(safe)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
  if(target==="support")return `<button class="${cls||"btn"}" onclick="supportModal()">${esc(label)}</button>`;
  const dest=NAV_TARGETS.some(x=>x[0]===target&&x[0]!=="url"&&x[0]!=="support")?target:"home";
  return `<button class="${cls||"btn"}" onclick="go('${dest}')">${esc(label)}</button>`;
}
function toast(m){const t=$("#toast");t.textContent=m;t.style.display="block";setTimeout(()=>t.style.display="none",3200)}
function go(name,id){view={name,id};window.scrollTo(0,0);render()}
function setSession(s){session=s;localStorage.setItem("frame_session",JSON.stringify(s));render()}
function applySiteTheme(){
  const b=SITE().branding,r=document.documentElement.style;
  r.setProperty("--brand-primary",safeHex(b.primaryColor,"#0659c9"));
  r.setProperty("--brand-accent",safeHex(b.accentColor,"#0a86ec"));
  r.setProperty("--brand-green",safeHex(b.greenColor,"#22c55e"));
  const title=b.name+(b.tagline?" — "+b.tagline:"");
  document.title=title;
  const setMeta=(sel,val)=>{const el=document.querySelector(sel);if(el)el.setAttribute("content",val)};
  setMeta('meta[name="description"]',b.metaDesc||title);
  setMeta('meta[property="og:title"]',title);
  setMeta('meta[property="og:description"]',b.metaDesc||title);
  const sb=$("#supportBtn");
  if(sb){sb.textContent=b.supportBtnText||"تواصل مع الدعم";sb.style.display=b.showSupportBtn===false?"none":""}
}
function renderLogoMark(forFooter){
  const b=SITE().branding,src=safeLogoSrc(b.logo);
  if(forFooter&&!b.footerUseLogo)return `<span class="logo-mark">${esc(b.footerEmoji||"📚")}</span>`;
  if(src)return `<span class="logo-mark header-logo-mark ${b.logoShape==="rounded"?"shape-rounded":""}"><img src="${esc(src)}" alt="${esc(b.name)}"></span>`;
  return `<span class="logo-mark">${esc(b.footerEmoji||"📚")}</span>`;
}
function header(){const u=session,b=SITE().branding,ann=b.announcement||{},hLinks=(SITE().menus.header||[]).filter(l=>l.enabled!==false);
const annBar=ann.enabled&&ann.text?`<div class="ann-bar" style="background:${safeHex(ann.bg,"#0b2547")};color:${safeHex(ann.color,"#ffffff")}"><span>${esc(ann.text)}</span>${ann.target==="url"&&safeUrl(ann.url)?` <a href="${esc(safeUrl(ann.url))}" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline">اعرف المزيد</a>`:ann.target&&ann.target!=="none"?` <a href="#" onclick="${ann.target==="support"?"supportModal()":`go('${esc(ann.target)}')`};return false" style="color:inherit;text-decoration:underline">اعرف المزيد</a>`:""}</div>`:"";
return `${annBar}<header><div class="hbar"><a class="logo" href="#" onclick="go('home');return false">${renderLogoMark(false)}<span class="logo-text">${esc(b.name)}<small>${esc(b.tagline)}</small></span></a>
${b.showDarkToggle!==false?`<button class="icon-btn" title="الوضع الليلي" onclick="toggleDark()">${dark?"☀️":"🌙"}</button>`:""}
${b.showSearchBtn!==false?`<button class="search-pill" aria-label="بحث" onclick="searchModal()">${esc(b.searchBtnText||"ابحث في الموقع")}</button>`:""}
${hLinks.length?`<nav class="hnav">${hLinks.map(l=>navLinkHtml(l.label,l.target,l.url,"hnav-link")).join("")}</nav>`:`<nav class="hnav"><button onclick="go('home')">الرئيسية</button><button onclick="go('courses')">الكورسات</button><button onclick="go('join')">انضم كمدرس</button></nav>`}
<div class="sp"></div>
${u?`<span class="hello">أهلًا، ${esc(u.name)} (${u.role==="admin"?"أدمن":u.role==="teacher"?"مدرس":"طالب"})</span>
${u.role==="admin"?`<button class="btn green sm" onclick="go('admin')">لوحة تحكم الأدمن</button>`:""}
${u.role==="teacher"?`<button class="btn green sm" onclick="go('teacherPanel')">لوحة تحكم المدرس</button>`:""}
${u.role==="student"?`<button class="btn green sm" onclick="go('student')">حسابي</button>`:""}
<button class="btn darkb sm" onclick="logout()">خروج</button>`
:`<button class="btn darkb sm" onclick="go('login')">${esc(b.loginBtnText||"تسجيل الدخول")}</button><button class="btn green sm" onclick="go('register')">${esc(b.registerBtnText||"حساب جديد")}</button>
`}
</div></header>`}
function toggleDark(){dark=!dark;localStorage.setItem("frame_dark",dark?"1":"0");render()}
async function googleSignIn(){
  if(!isCloudReady()){toast("جاري تحميل خدمة جوجل، جرّب بعد ثانية");return}
  try{
    await window.FRAME_FB.signInWithGoogle();
    toast("تم تسجيل الدخول بحساب جوجل");
  }catch(e){
    const msg=String(e&&e.message||"");
    if(!msg.includes("popup-closed-by-user")&&!msg.includes("cancelled-popup-request")){
      toast("تعذّر تسجيل الدخول بجوجل");
    }
  }
}
async function logout(){
  if(session&&session.auth==="google"&&window.FRAME_FB){
    try{await window.FRAME_FB.signOutGoogle()}catch(e){}
  }
  session=null;localStorage.removeItem("frame_session");go("home");
}
function demoLogin(role){if(role==="admin")setSession({role:"admin",name:"الأدمن"});else{const t=DB.teachers[0];setSession({role:"teacher",id:t.id,name:t.name})}toast("تم الدخول التجريبي");go(role==="admin"?"admin":"teacherPanel")}
function switchRole(role){demoLogin(role)}
async function syncPublicFromCloud(){
  if(!isCloudReady())return;
  try{
    const data=await window.FRAME_FB.loadPublicData();
    if(!data)return;
    cloudState.loaded=true;
    if(data.site){
      DB.site=data.site;
      ensureSite(DB);
      cloudState.hasCloudData=true;
    }
    if(data.teachers.length||data.courses.length||data.subjects.length){
      DB.teachers=data.teachers;
      DB.subjects=data.subjects;
      DB.courses=data.courses;
      DB.sessions=data.sessions;
      DB.forum=data.forum;
      cloudState.hasCloudData=true;
    }
    if(Array.isArray(data.leaderboard))DB.leaderboard=data.leaderboard;
    render();
  }catch(e){
    console.error("Cloud public load failed:",e);
  }
}
async function syncRoleFromCloud(){
  if(!isCloudUser())return;
  try{
    const r=await window.FRAME_FB.loadRoleData();
    if(Array.isArray(r.enrollments))DB.enrollments=r.enrollments;
    if(Array.isArray(r.results))DB.results=r.results;
    if(isCloudAdmin()){
      DB.students=r.users.map(u=>({...u,phone:u.phone||"—"}));
      DB.support=r.support;
      DB.join=r.join;
    }else{
      DB.support=r.support;
      DB.join=r.join;
    }
    render();
  }catch(e){
    console.error("Cloud role load failed:",e);
  }
}
async function seedCloudNow(){
  if(!isCloudAdmin()){toast("سجّل دخولك كأدمن بجوجل أولاً");return}
  try{
    toast("جاري رفع البيانات إلى قاعدة البيانات...");
    await window.FRAME_FB.seedInitialData(DB);
    await syncPublicFromCloud();
    await syncRoleFromCloud();
    toast("تم رفع البيانات إلى Firestore بنجاح");
  }catch(e){
    toast("تعذّر رفع البيانات إلى قاعدة البيانات");
  }
}
function courseCard(c){const t=teacher(c.teacherId);return `<div class="card course-card"><div class="cover ${coverTone(c.id)}"><span class="cover-sub">${esc(c.subject)}</span><span class="cover-pkg">${esc(c.pkg)}</span></div>
<div class="badges">${c.mandatory?'<span class="badge red">كورس إلزامي</span>':'<span class="badge grn">مرن</span>'}<span class="badge">${esc(c.grade)}</span></div>
<h3><a href="#" onclick="go('course','${esc(c.id)}');return false">${esc(c.title)}</a></h3><div class="muted">👨‍🏫 ${esc(t?t.name:"")} • ${esc(c.pkg)}</div>
<p class="desc">${esc(c.desc)} <a href="#" onclick="go('course','${esc(c.id)}');return false">عرض المزيد من التفاصيل</a></p><div class="dates">📅 ${esc(c.start)} ← ${esc(c.end)}</div>
<div class="price-row"><span class="price">${c.price?c.price+" جنيه":"كورس مجاني"}</span></div>
<div class="card-actions"><button class="btn sm" onclick="go('course','${esc(c.id)}')">الدخول للكورس</button>
<button class="btn green sm" onclick="subscribe('${esc(c.id)}')">${c.price?"اشترك الآن":"اشترك ببلاش"}</button></div></div>`}
async function subscribe(id){if(!session||session.role!=="student"){modal(`<h3>لازم تسجل دخول</h3><p>سجل دخولك كطالب عشان تشترك في الكورس.</p><button class="btn google-btn" onclick="closeModal();googleSignIn()">دخول بحساب جوجل</button> <button class="btn ghost" onclick="closeModal();go('login')">تسجيل الدخول</button>`);return}
if(DB.enrollments.some(e=>e.studentId==session.id&&e.courseId==id)){toast("إنت مشترك في الكورس ده بالفعل");go("course",id);return}
if(isCloudUser()&&cloudState.hasCloudData){
  try{
    const rec=await window.FRAME_FB.enrollInCourse(id,session.name);
    DB.enrollments.push(rec);toast("تم الاشتراك وحفظه في قاعدة البيانات");go("course",id);return;
  }catch(e){toast("تعذّر الاشتراك في قاعدة البيانات");return}
}
DB.enrollments.push({id:Date.now(),studentId:session.id,courseId:id});save();toast("تم الاشتراك بنجاح (تجريبي، بدون دفع)");go("course",id)}
function scrollRow(id,dir){const el=document.getElementById(id);if(el)el.scrollBy({left:dir*560,behavior:"smooth"})}
function renderCustomWidget(w){
  if(w.type==="banner"){
    const tone=["blue","green","purple","orange"].includes(w.tone)?w.tone:"blue";
    return `<section><div class="join-cta cw-banner cw-${tone}"><div><h2>${esc(w.title||"")}</h2>${w.subtitle?`<p>${esc(w.subtitle)}</p>`:""}</div>${w.ctaText?navBtnHtml(w.ctaText,w.ctaTarget||"register",w.ctaUrl,"btn green big"):""}</div></section>`;
  }
  if(w.type==="notice"){
    const tone=["info","success","warn"].includes(w.tone)?w.tone:"info";
    return `<section><div class="cw-notice cw-${tone}"><span class="cw-notice-ico">${esc(w.icon||"📢")}</span><div>${w.title?`<b>${esc(w.title)}</b>`:""}${w.subtitle?`<p>${esc(w.subtitle)}</p>`:""}</div>${w.ctaText?navBtnHtml(w.ctaText,w.ctaTarget||"courses",w.ctaUrl,"btn sm"):""}</div></section>`;
  }
  if(w.type==="features"){
    const items=Array.isArray(w.items)?w.items:[];
    return `<section>${w.title?`<h2 class="sec center">${esc(w.title)}</h2>`:""}${w.subtitle?`<p class="sub center">${esc(w.subtitle)}</p>`:""}<div class="grid cw-feat-grid">${items.map(it=>`<div class="card cw-feat"><div class="step-icon">${esc(it.icon||"⭐")}</div><h3>${esc(it.title||"")}</h3><p class="muted">${esc(it.text||"")}</p></div>`).join("")}</div></section>`;
  }
  if(w.type==="faq"){
    const items=Array.isArray(w.items)?w.items:[];
    return `<section>${w.title?`<h2 class="sec center">${esc(w.title)}</h2>`:""}${w.subtitle?`<p class="sub center">${esc(w.subtitle)}</p>`:""}<div class="cw-faq">${items.map(it=>`<details class="panel cw-faq-item"><summary>${esc(it.q||"")}</summary><p>${esc(it.a||"")}</p></details>`).join("")}</div></section>`;
  }
  if(w.type==="stats"){
    const items=Array.isArray(w.items)?w.items:[];
    return `<section>${w.title?`<h2 class="sec center">${esc(w.title)}</h2>`:""}${w.subtitle?`<p class="sub center">${esc(w.subtitle)}</p>`:""}<div class="stats cw-stats">${items.map(it=>`<div class="stat"><b>${esc(it.value||"0")}</b>${esc(it.label||"")}</div>`).join("")}</div></section>`;
  }
  return "";
}
function renderWidget(w){
  if(!w||w.enabled===false)return "";
  const h=SITE().hero,b=SITE().branding,sl=h.statsLabels||{};
  if(w.type==="hero"){
    const fl=h.floats||["📚","✏️","💡","🎯"];
    return `<div class="hero ${h.showArt===false?"hero-no-art":""}"><div class="hero-text">${h.chip?`<span class="hero-chip">${esc(h.chip)}</span>`:""}<h1>${esc(h.titleBefore||"")} <span class="hl">${esc(h.titleHighlight||"")}</span>${h.titleLine2?`<br>${esc(h.titleLine2)}`:""}${h.titleLine3?`<br>${esc(h.titleLine3)}`:""}</h1>${h.desc?`<p>${esc(h.desc)}</p>`:""}
    ${h.ctaText?navBtnHtml(h.ctaText,h.ctaTarget||"register",h.ctaUrl,"btn green big"):""} <button class="btn ghost browse" onclick="go('courses')">تصفّح الكورسات ←</button>
    ${h.showStats!==false?`<div class="stats"><div class="stat"><b>${DB.teachers.length}</b>${esc(sl.teachers||"مدرس")}</div><div class="stat"><b>${DB.courses.length}</b>${esc(sl.courses||"كورس")}</div><div class="stat"><b>${DB.students.length}</b>${esc(sl.students||"طالب")}</div><div class="stat"><b>${DB.subjects.length}</b>${esc(sl.subjects||"مادة")}</div></div>`:""}</div>
    ${h.showArt!==false?`<div class="hero-art" aria-hidden="true">${h.phoneBadge==="🏆 +40 نقطة" && fl.join("")==="📚✏️💡🎯"?`<img src="/assets/study.svg" alt="">`:`<div class="phone"><div class="phone-top">${esc(b.name)}</div><div class="phone-play">▶</div><div class="phone-line w80"></div><div class="phone-line w60"></div><div class="phone-badge">${esc(h.phoneBadge||"🏆 +40 نقطة")}</div></div><div class="float f1">${esc(fl[0]||"📚")}</div><div class="float f2">${esc(fl[1]||"✏️")}</div><div class="float f3">${esc(fl[2]||"💡")}</div><div class="float f4">${esc(fl[3]||"🎯")}</div>`}</div>`:""}</div>`;
  }
  if(w.type==="teachers"){
    const ts=DB.teachers.filter(t=>(!filters.grade||t.grades.includes(filters.grade))&&(!filters.track||t.tracks.includes(filters.track)));
    return `<section id="sec-teachers"><div class="sec-head"><div><h2 class="sec">${esc(w.title||"مدرسينا")}</h2>${w.subtitle?`<p class="sub">${esc(w.subtitle)}</p>`:""}</div><div class="arrows"><button class="arrow" onclick="scrollRow('trow',1)">›</button><button class="arrow" onclick="scrollRow('trow',-1)">‹</button></div></div>
    ${w.showFilters!==false?`<div class="filters"><select onchange="filters.grade=this.value;filters.track='';render()"><option value="">اختر الصف الدراسي</option>${GRADES.map(g=>`<option ${filters.grade===g?"selected":""}>${g}</option>`).join("")}</select>
    <select onchange="filters.track=this.value;render()"><option value="">اختر الشعبة العلمية</option>${(TRACKS[filters.grade]||[]).map(g=>`<option ${filters.track===g?"selected":""}>${g}</option>`).join("")}</select></div>`:""}
    <div class="carousel" id="trow">${ts.map(t=>`<div class="card teacher-card"><div class="portrait"><span>${esc(t.name[0])}</span></div><h3><a href="#" onclick="go('teacher','${esc(t.id)}');return false">${esc(t.name)}</a></h3><span class="badge">${esc(t.subject)}</span><p>${esc(t.bio)}</p><button class="btn sm ghost" onclick="go('teacher','${esc(t.id)}')">شوف كورساته</button></div>`).join("")||"<p>لا يوجد مدرسون بهذا الفلتر.</p>"}</div></section>`;
  }
  if(w.type==="steps"){
    const steps=SITE().steps||[];
    return `<section id="sec-steps"><h2 class="sec center">${esc(w.title||"")}</h2>${w.subtitle?`<p class="sub center">${esc(w.subtitle)}</p>`:""}<div class="steps">${steps.map((s,i)=>`<div class="step"><b class="num">${i+1}</b><div class="step-icon">${esc(s.icon)}</div><h3>${esc(s.text)}</h3></div>`).join("")}</div></section>`;
  }
  if(w.type==="subjects"){
    const subs=DB.subjects.filter((s,i,list)=>list.findIndex(x=>x.name===s.name)===i && DB.courses.some(c=>c.subject===s.name && c.grade===filters.sgrade));
    const icons={"اللغة العربية":"📖","اللغة الإنجليزية":"🔤","الفيزياء":"⚛️","الكيمياء":"🧪","الأحياء":"🧬","الرياضيات":"➗","التاريخ":"🏛️","الجغرافيا":"🌍","الفلسفة":"🤔","الألماني":"🇩🇪","الفرنسي":"🇫🇷","البرمجة":"💻"};
    return `<section id="sec-subjects"><div class="sec-head"><div><h2 class="sec">${esc(w.title||"")}</h2>${w.subtitle?`<p class="sub">${esc(w.subtitle)}</p>`:""}</div><div class="arrows"><button class="arrow" onclick="scrollRow('srow',1)">›</button><button class="arrow" onclick="scrollRow('srow',-1)">‹</button></div></div>
    <div class="filters"><select onchange="filters.sgrade=this.value;render()">${GRADES.map(g=>`<option ${filters.sgrade===g?"selected":""}>${g}</option>`).join("")}</select></div>
    <div class="carousel" id="srow">${subs.map(s=>{const cs=DB.courses.filter(c=>c.subject===s.name&&c.grade===filters.sgrade);return `<div class="card subject-card"><div class="subject-icon">${icons[s.name]||"📘"}</div><h3>${esc(s.name)}</h3><span class="badge">${esc(filters.sgrade)}</span><p class="muted">👨‍🏫 ${new Set(cs.map(c=>c.teacherId)).size} مدرس • 📚 ${cs.length} كورس</p><button class="btn sm" onclick="go('subject','${esc(s.id)}')">اعرف اكثر</button></div>`}).join("")||"<p>لا توجد مواد لهذا الصف حاليًا.</p>"}</div></section>`;
  }
  if(w.type==="courses"){
    return `<section id="sec-courses"><div class="sec-head"><div><h2 class="sec">${esc(w.title||"")}</h2>${w.subtitle?`<p class="sub">${esc(w.subtitle)}</p>`:""}</div>${w.ctaText?navBtnHtml(w.ctaText,w.ctaTarget||"courses",w.ctaUrl,"btn ghost sm"):""}</div><div class="grid courses-grid">${DB.courses.map(courseCard).join("")}</div></section>`;
  }
  if(w.type==="joinCta"){
    return `<section id="sec-join"><div class="join-cta"><div><h2>${esc(w.title||"")}</h2>${w.subtitle?`<p>${esc(w.subtitle)}</p>`:""}</div>${w.ctaText?navBtnHtml(w.ctaText,w.ctaTarget||"join",w.ctaUrl,"btn green big"):""}</div></section>`;
  }
  return renderCustomWidget(w);
}
function home(){
  return `<div class="wrap">${(SITE().widgets||[]).map(renderWidget).join("")}</div>`;
}
function coursesGridHtml(){
  const q=(filters.cq||"").trim(),gr=filters.cgrade||"";
  const cs=DB.courses.filter(c=>(!gr||c.grade===gr)&&(!q||(c.title+c.subject+c.pkg+(teacher(c.teacherId)||{}).name).includes(q)));
  return cs.map(courseCard).join("")||"<p>لا توجد كورسات مطابقة.</p>";
}
function filterCoursesPage(){
  const el=document.getElementById("coursesGrid");
  if(el)el.innerHTML=coursesGridHtml();
}
function coursesPage(){
  const q=(filters.cq||"").trim(),gr=filters.cgrade||"";
  return `<div class="wrap"><h1 class="sec">جميع الكورسات</h1><div class="filters"><input placeholder="ابحث باسم الكورس أو المادة أو المدرس..." value="${esc(q)}" oninput="filters.cq=this.value;filterCoursesPage()"><select onchange="filters.cgrade=this.value;filterCoursesPage()"><option value="">كل الصفوف</option>${GRADES.map(g=>`<option ${gr===g?"selected":""}>${g}</option>`).join("")}</select></div><div class="grid courses-grid" id="coursesGrid">${coursesGridHtml()}</div></div>`;
}
function teacherPage(id){const t=teacher(id);if(!t)return home();const cs=DB.courses.filter(c=>c.teacherId==id);
return `<div class="wrap"><div class="panel"><div class="avatar">${esc(t.name[0])}</div><h1>${esc(t.name)}</h1><span class="badge">${esc(t.subject)}</span>${t.grades.map(g=>`<span class="badge">${esc(g)}</span>`).join("")}<p>${esc(t.bio)}</p><p><b>${cs.length}</b> كورس • <b>${DB.enrollments.filter(e=>cs.some(c=>c.id==e.courseId)).length}</b> اشتراك</p></div>
<h2 class="sec">كورسات المدرس</h2><div class="grid">${cs.map(courseCard).join("")||"<p>لا توجد كورسات بعد.</p>"}</div></div>`}
function subjectPage(id){const s=DB.subjects.find(x=>x.id==id);if(!s)return home();const cs=DB.courses.filter(c=>c.subject===s.name&&c.grade===filters.sgrade);
return `<div class="wrap"><h1>${esc(s.name)} — ${esc(filters.sgrade)}</h1><div class="grid">${cs.map(courseCard).join("")||"<p>لا توجد كورسات في المادة دي حاليًا.</p>"}</div></div>`}
function coursePage(id){const c=course(id);if(!c)return home();const t=teacher(c.teacherId);const enrolled=session&&session.role==="student"&&DB.enrollments.some(e=>e.studentId==session.id&&e.courseId==id);
let body="";
if(courseTab==="about")body=c.lessons.map((l,i)=>`<div class="lesson"><b>${esc(l.title)}</b><div class="parts">${l.parts.map(p=>`<button class="btn ghost sm" onclick="lessonPart('${esc(c.id)}',${i},'${esc(p)}')">${esc(p)}</button>`).join("")}</div></div>`).join("");
if(courseTab==="forum")body=DB.forum.filter(f=>f.courseId==id).map(f=>`<div class="lesson"><b>${esc(f.author)}</b><p>${esc(f.text)}</p>${f.reply?`<p>↩ ${esc(f.reply)}</p>`:""}</div>`).join("")+`<textarea id="fq" placeholder="اكتب سؤالك..."></textarea><br><button class="btn sm" onclick="askForum('${esc(id)}')">انشر السؤال</button>`;
if(courseTab==="live")body=DB.sessions.filter(s=>s.courseId==id).map(s=>`<div class="lesson"><b>${esc(s.title)}</b><div>${esc(s.when)}</div><button class="btn sm" onclick="toast('الجلسة التجريبية هتبدأ في موعدها')">انضم للجلسة</button></div>`).join("")||"<p>لا توجد جلسات مباشرة مجدولة.</p>";
return `<div class="wrap"><div class="panel"><div class="cover ${coverTone(c.id)}">${esc(c.subject)}</div><h1>${esc(c.title)}</h1>
${c.mandatory?'<span class="badge red">إلزامي — متابعة بمواعيد</span>':'<span class="badge grn">مرن — ذاكر براحتك</span>'}<span class="badge">${esc(c.grade)}</span>
<p>${esc(c.desc)}</p><p>المدرس: ${t?`<a href="#" onclick="go('teacher','${esc(t.id)}');return false">${esc(t.name)}</a>`:"—"} • ${esc(c.start)} ← ${esc(c.end)}</p>
<div class="price">${c.price?c.price+" جنيه":"مجاني"}</div>
${enrolled?'<span class="badge grn">مشترك</span>':`<button class="btn green" onclick="subscribe('${esc(c.id)}')">${c.price?"اشترك الآن":"اشترك ببلاش"}</button>`}</div>
<div class="tabs">${[["about","عن الكورس"],["forum","المنتدى"],["live","الجلسات المباشرة"]].map(x=>`<button class="tab ${courseTab===x[0]?"on":""}" onclick="courseTab='${x[0]}';render()">${x[1]}</button>`).join("")}</div>${body}</div>`}
function lessonPart(cid,li,part){const c=course(cid),l=c.lessons[li];
if(part==="امتحان"){modal(`<h3>امتحان: ${esc(l.title)}</h3>${[1,2,3,4].map(n=>`<p>${n}. سؤال تجريبي رقم ${n}؟</p><label><input type="radio" name="q${n}" value="1"> إجابة صحيحة</label><label><input type="radio" name="q${n}" value="0"> إجابة خاطئة</label>`).join("")}<br><button class="btn green" onclick="submitExam('${esc(cid)}')">سلّم الامتحان</button>`);return}
if(part==="تسليم واجب"){modal(`<h3>واجب: ${esc(l.title)}</h3><textarea id="hw" placeholder="اكتب إجابتك..."></textarea><br><button class="btn green" onclick="submitHw('${esc(cid)}')">سلّم الواجب</button>`);return}
modal(`<h3>${esc(part)}: ${esc(l.title)}</h3><div class="cover">▶ ${esc(part)}</div><p>محتوى تجريبي للدرس. في النسخة الحقيقية هنا فيديو الشرح أو التطبيق التفاعلي.</p><button class="btn" onclick="closeModal()">إغلاق</button>`)}
function addPoints(n){if(session&&session.role==="student"){const s=student(session.id);if(s){s.points=(s.points||0)+n;save()}}}
async function submitExam(cid){let score=0;for(let n=1;n<=4;n++){const r=document.querySelector(`input[name=q${n}]:checked`);if(r&&r.value==="1")score++}
const c=course(cid);if(!c)return;
if(isCloudUser()&&cloudState.hasCloudData){
  try{
    const res=await window.FRAME_FB.submitExamOrHw({courseId:cid,type:"امتحان",title:c.title,score,total:4,answer:"",pointsDelta:score*10});
    if(session)session.points=res.newPoints;
    await syncRoleFromCloud();
    await syncPublicFromCloud();
    modal(`<h3>نتيجة الامتحان: ${score} من 4</h3><p>+${score*10} نقطة (محفوظة في قاعدة البيانات)</p><button class="btn" onclick="closeModal();render()">تمام</button>`);return;
  }catch(e){toast("تعذّر حفظ النتيجة في قاعدة البيانات");return}
}
if(session&&session.role==="student")DB.results.push({id:Date.now(),studentId:session.id,courseId:cid,type:"امتحان",title:c.title,score,total:4});
addPoints(score*10);save();modal(`<h3>نتيجة الامتحان: ${score} من 4</h3><p>+${score*10} نقطة</p><button class="btn" onclick="closeModal();render()">تمام</button>`)}
async function submitHw(cid){const c=course(cid);if(!c)return;const ans=($("#hw")&&$("#hw").value)||"";
if(isCloudUser()&&cloudState.hasCloudData){
  try{
    const res=await window.FRAME_FB.submitExamOrHw({courseId:cid,type:"واجب",title:c.title,score:null,total:10,answer:ans,pointsDelta:5});
    if(session)session.points=res.newPoints;
    await syncRoleFromCloud();
    await syncPublicFromCloud();
    closeModal();toast("تم تسليم الواجب وحفظه +5 نقاط");return;
  }catch(e){toast("تعذّر تسليم الواجب");return}
}
if(session&&session.role==="student")DB.results.push({id:Date.now(),studentId:session.id,courseId:cid,type:"واجب",title:c.title,score:null,total:10});
addPoints(5);save();closeModal();toast("تم تسليم الواجب +5 نقاط")}
async function askForum(cid){const v=$("#fq").value.trim();if(!v)return;
if(isCloudUser()&&cloudState.hasCloudData){
  try{
    await window.FRAME_FB.postForumQuestion(cid,v);
    await syncPublicFromCloud();
    toast("تم نشر السؤال في المنتدى");return;
  }catch(e){toast("تعذّر نشر السؤال");return}
}
if(cloudState.hasCloudData&&!isCloudUser()){toast("سجّل دخولك بحساب جوجل لنشر سؤال");return}
DB.forum.push({id:Date.now(),courseId:cid,author:session?session.name:"زائر",text:v,reply:""});save();render()}
function loginPage(){return `<div class="wrap"><div class="panel" style="max-width:480px;margin:30px auto"><h1>تسجيل الدخول</h1>${SITE().branding.showDemoButtons!==false?`<button class="btn ghost sm" onclick="demoLogin('admin')">تجربة الأدمن</button> <button class="btn ghost sm" onclick="demoLogin('teacher')">تجربة المدرس</button>`:""}
<button class="btn google-btn big-google" style="width:100%;justify-content:center;margin-bottom:14px" onclick="googleSignIn()"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg><span>المتابعة بحساب جوجل</span></button>
<div class="divider-or"><span>أو الدخول التجريبي المحلي</span></div>
<label>رقم الموبايل</label><input id="ph" style="width:100%" placeholder="01000000001">
<label>كلمة المرور</label><input id="pw" type="password" style="width:100%" placeholder="123456">
<p><button class="btn ghost sm" onclick="let p=document.getElementById('pw');p.type=p.type==='password'?'text':'password'">إظهار/إخفاء</button>
<button class="btn ghost sm" onclick="toast('هنبعت لك كود استرجاع على موبايلك (تجريبي)')">نسيت كلمة المرور؟</button></p>
<button class="btn green" style="width:100%" onclick="doLogin()">دخول</button>
<div class="panel"><b>حسابات تجريبية محلية:</b><br>طالب: 01000000001 / 123456<br>مدرس (أحمد الشاذلي): 01000000002 / 123456<br>أدمن: admin / 123456</div>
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
async function submitJoinForm(){
  const name=$("#jn").value.trim(),phone=$("#jph").value.trim(),job=$("#job").value;
  if(!name||!phone){toast("اكتب الاسم ورقم الموبايل");return}
  if(isCloudUser()){
    try{await window.FRAME_FB.submitJoin({name,phone,job});toast("تم إرسال طلب الانضمام وحفظه");go("home");return}catch(e){toast("تعذّر إرسال الطلب");return}
  }
  DB.join.push({id:Date.now(),name,phone,job,status:"جديد"});save();toast("تم إرسال طلب الانضمام (محلي)");go("home");
}
function joinPage(){return `<div class="wrap"><div class="panel modal-box" style="margin:30px auto"><h1>انضم لفريق المنصة</h1>
<label>الوظيفة</label><select id="job"><option>مدرس</option><option>مساعد مدرس</option><option>دعم فني</option></select>
<label>الاسم بالكامل</label><input id="jn"><label>رقم الموبايل</label><input id="jph"><br>
${isCloudUser()?"":`<p class="muted">لحفظ طلبك في قاعدة البيانات، سجّل دخولك بجوجل أولاً.</p>`}
<button class="btn green" onclick="submitJoinForm()">إرسال</button></div></div>`}
async function saveOwnStudentProfile(){
  const name=$("#spName").value.trim(),grade=$("#spGrade").value;
  if(!name){toast("اكتب اسمك");return}
  if(isCloudUser()){
    try{
      await window.FRAME_FB.updateOwnProfile({name,grade});
      session.name=name;session.grade=grade;
      await syncPublicFromCloud();
      toast("تم تحديث بياناتك في قاعدة البيانات");render();return;
    }catch(e){toast("تعذّر تحديث البيانات");return}
  }
  const s=student(session.id);if(s){s.name=name;s.grade=grade;session.name=name;save();toast("تم التحديث");render()}
}
function studentPage(){if(!session||session.role!=="student")return loginPage();
const isG=isCloudUser();
const s=isG?{id:session.id,name:(window.FRAME_FB.profile&&window.FRAME_FB.profile.name)||session.name,grade:(window.FRAME_FB.profile&&window.FRAME_FB.profile.grade)||session.grade||"الثالث الثانوي",points:(window.FRAME_FB.profile&&window.FRAME_FB.profile.points)||session.points||0}:student(session.id);
if(!s)return loginPage();
const my=DB.enrollments.filter(e=>e.studentId==s.id).map(e=>course(e.courseId)).filter(Boolean);
const board=(Array.isArray(DB.leaderboard)&&DB.leaderboard.length?DB.leaderboard:[...DB.students]).slice().sort((a,b)=>(b.points||0)-(a.points||0));
return `<div class="wrap"><h1>أهلًا ${esc(s.name)}</h1><p><span class="badge">${esc(s.grade)}</span> <span class="badge grn">${s.points||0} نقطة</span>${isG?` <span class="badge">متصل بجوجل</span>`:""}</p>
<div class="panel editor-form"><h3>تعديل بياناتي</h3><div class="form-grid"><div><label>الاسم</label><input id="spName" value="${esc(s.name)}"></div><div><label>الصف الدراسي</label><select id="spGrade">${GRADES.map(g=>`<option ${s.grade===g?"selected":""}>${g}</option>`).join("")}</select></div></div><br><button class="btn green sm" onclick="saveOwnStudentProfile()">حفظ البيانات</button></div>
<h2 class="sec">كورساتي</h2><div class="grid">${my.map(courseCard).join("")||"<p>لسه مشتركتش في كورسات.</p>"}</div>
<h2 class="sec">نتائجي</h2><div class="panel tbl"><table><tr><th>النوع</th><th>العنوان</th><th>النتيجة</th></tr>${DB.results.filter(r=>r.studentId==s.id).map(r=>`<tr><td>${esc(r.type)}</td><td>${esc(r.title)}</td><td>${r.score==null?"قيد التصحيح":r.score+" / "+r.total}</td></tr>`).join("")}</table></div>
<h2 class="sec">لوحة الصدارة</h2><div class="panel">${board.map((x,i)=>`<p>${i+1}. ${esc(x.name)} — ${x.points||0} نقطة</p>`).join("")}</div></div>`}
function modal(html){$("#modal").innerHTML=`<div class="overlay" onclick="if(event.target===this)closeModal()"><div class="modal-box">${html}</div></div>`}
function closeModal(){$("#modal").innerHTML=""}
function searchModal(){modal(`<h3>ابحث في الكورسات</h3><input id="sq" style="width:100%" placeholder="اسم الكورس أو المادة أو المدرس" oninput="searchRes(this.value)"><div id="sres"></div>`);searchRes("")}
function searchRes(q){const res=DB.courses.filter(c=>(c.title+c.subject+(teacher(c.teacherId)||{}).name).includes(q));
$("#sres").innerHTML=res.map(c=>`<p><a href="#" onclick="closeModal();go('course','${esc(c.id)}');return false">${esc(c.title)}</a> — ${c.price?c.price+" جنيه":"مجاني"}</p>`).join("")||"<p>لا نتائج.</p>"}
async function submitSupportForm(){
  const name=$("#sn").value.trim(),contact=$("#sc").value.trim(),category=$("#scat").value,text=$("#st").value.trim();
  if(!name||!contact||!text){toast("أكمل جميع الحقول");return}
  if(isCloudUser()){
    try{await window.FRAME_FB.submitSupport({name,contact,category,text});closeModal();toast("تم إرسال تذكرة الدعم وحفظها");return}catch(e){toast("تعذّر إرسال التذكرة");return}
  }
  DB.support.push({id:Date.now(),name,contact,category,text,status:"مفتوحة"});save();closeModal();toast("تم إرسال تذكرة الدعم (محلي)");
}
function supportModal(){modal(`<h3>تواصل مع الدعم</h3><label>الاسم</label><input id="sn"><label>رقم الموبايل أو البريد</label><input id="sc">
<label>نوع المشكلة</label><select id="scat"><option>اشتراك</option><option>حساب</option><option>كورس</option><option>أخرى</option></select>
<label>رسالتك</label><textarea id="st"></textarea>${isCloudUser()?"":`<p class="muted">لحفظ التذكرة في قاعدة البيانات سجّل دخولك بجوجل أولاً.</p>`}<br><button class="btn green" onclick="submitSupportForm()">إرسال</button>`)}

// ===== لوحات التحكم حسب الصلاحيات =====
function guard(role){return session&&session.role===role}
function crudTable(title,rows,cols,addFn,delColl){return `<div class="panel"><h2>${title}</h2>
<div class="filters"><input placeholder="بحث..." oninput="let q=this.value;[...this.closest('.panel').querySelectorAll('tbody tr')].forEach(r=>r.style.display=r.textContent.includes(q)?'':'none')">
${addFn?`<button class="btn green sm" onclick="${addFn}">+ إضافة</button>`:""}</div>
<div class="tbl"><table><thead><tr>${cols.map(c=>`<th>${c[0]}</th>`).join("")}<th>إجراءات</th></tr></thead><tbody>
${rows.map(r=>`<tr>${cols.map(c=>`<td>${esc(c[1](r))}</td>`).join("")}<td>${delColl?`<button class="btn red sm" onclick="delItem('${delColl}','${esc(r.id)}')">حذف</button>`:""}</td></tr>`).join("")}
</tbody></table></div></div>`}
async function delItem(coll,id){if(!guard("admin")&&!(guard("teacher")&&["courses","sessions","forum"].includes(coll))){toast("مش من صلاحياتك");return}
if(guard("teacher")){const mine=DB.courses.filter(c=>c.teacherId==session.id).map(c=>c.id);
const item=DB[coll].find(x=>x.id==id);const cid=coll==="courses"?id:item&&item.courseId;
if(!mine.includes(cid)){toast("مش من صلاحياتك");return}}
if(isCloudAdmin()&&cloudState.hasCloudData){
  const fbColl=coll==="students"?"users":coll;
  try{await window.FRAME_FB.deleteDocument(fbColl,id)}catch(e){toast("تعذّر الحذف من قاعدة البيانات");return}
}
DB[coll]=DB[coll].filter(x=>x.id!=id);save();toast("تم الحذف");render()}
function formModal(title,fields,onSave){window._onSave=onSave;
modal(`<h3>${title}</h3>${fields.map(f=>`<label>${f[1]}</label>${f[2]?`<select id="f_${f[0]}">${f[2].map(o=>`<option>${esc(o)}</option>`).join("")}</select>`:`<input id="f_${f[0]}" value="${esc(f[3]||"")}">`}`).join("")}
<br><button class="btn green" onclick="window._onSave()">حفظ</button> <button class="btn ghost" onclick="closeModal()">إلغاء</button>`)}
const fv=id=>document.getElementById("f_"+id).value;
function addTeacher(){formModal("إضافة مدرس",[["name","الاسم"],["subject","المادة"],["phone","الموبايل"]],async()=>{
  const data={name:fv("name"),subject:fv("subject"),grades:["الثالث الثانوي"],tracks:["علمي علوم"],bio:"",phone:fv("phone"),password:"123456"};
  if(isCloudAdmin()&&cloudState.hasCloudData){
    try{await window.FRAME_FB.createTeacher(data);await syncPublicFromCloud();closeModal();toast("تم إضافة المدرس في قاعدة البيانات");return}catch(e){toast("تعذّر حفظ المدرس");return}
  }
  DB.teachers.push({id:Date.now(),...data});save();closeModal();render()
})}
function addSubject(){formModal("إضافة مادة",[["name","المادة"],["grade","الصف",GRADES]],async()=>{
  const data={name:fv("name"),grade:fv("grade")};
  if(isCloudAdmin()&&cloudState.hasCloudData){
    try{await window.FRAME_FB.createSubject(data);await syncPublicFromCloud();closeModal();toast("تم إضافة المادة");return}catch(e){toast("تعذّر حفظ المادة");return}
  }
  DB.subjects.push({id:Date.now(),...data});save();closeModal();render()
})}
function addCourse(teacherId){formModal("إضافة كورس",[["title","عنوان الكورس"],["subject","المادة"],["grade","الصف",GRADES],["price","السعر بالجنيه"],["pkg","الباقة",["اشتراك شهري","باقة 3 شهور","باقة الترم","محاضرة واحدة","تأسيس مجاني"]],["mandatory","النوع",["مرن","إلزامي"]]],async()=>{
  const data={teacherId:teacherId||(DB.teachers[0]&&DB.teachers[0].id),subject:fv("subject"),grade:fv("grade"),price:+fv("price")||0,pkg:fv("pkg"),mandatory:fv("mandatory")==="إلزامي",title:fv("title"),desc:"وصف الكورس",start:"1 يناير 2027",end:"31 مارس 2027",lessons:[{id:1,title:"الدرس 1",parts:["شرح","تطبيق تفاعلي","تسليم واجب","امتحان"]}]};
  if(isCloudAdmin()&&cloudState.hasCloudData){
    try{await window.FRAME_FB.createCourse(data);await syncPublicFromCloud();closeModal();toast("تم إضافة الكورس في قاعدة البيانات");return}catch(e){toast("تعذّر حفظ الكورس");return}
  }
  DB.courses.push({id:Date.now(),...data});save();closeModal();render()
})}
function addLesson(cid){formModal("إضافة درس",[["title","عنوان الدرس"]],async()=>{
  const c=course(cid);if(!c)return;
  const lessons=[...(c.lessons||[]),{id:Date.now(),title:fv("title"),parts:["شرح","تطبيق تفاعلي","تسليم واجب","امتحان"]}];
  if(isCloudAdmin()&&cloudState.hasCloudData){
    try{await window.FRAME_FB.updateCourseLessons(cid,lessons);await syncPublicFromCloud();closeModal();toast("تم إضافة الدرس");return}catch(e){toast("تعذّر حفظ الدرس");return}
  }
  c.lessons=lessons;save();closeModal();render()
})}
function addSession(courseIds){formModal("جلسة مباشرة",[["title","العنوان"],["when","الموعد"],["courseId","رقم الكورس",courseIds.map(String)]],async()=>{
  const data={courseId:fv("courseId"),title:fv("title"),when:fv("when")};
  if(isCloudAdmin()&&cloudState.hasCloudData){
    try{await window.FRAME_FB.createSession(data);await syncPublicFromCloud();closeModal();toast("تم إضافة الجلسة");return}catch(e){toast("تعذّر حفظ الجلسة");return}
  }
  DB.sessions.push({id:Date.now(),...data});save();closeModal();render()
})}
async function setStatus(coll,id,status){
  if(isCloudAdmin()&&cloudState.hasCloudData){
    try{
      if(coll==="students")await window.FRAME_FB.updateUserStatus(id,status);
      else await window.FRAME_FB.updateDocStatus(coll,id,status);
      await syncRoleFromCloud();toast("تم التحديث");return;
    }catch(e){toast("تعذّر تحديث الحالة");return}
  }
  const x=DB[coll].find(y=>y.id==id);if(x){x.status=status;save();render()}
}
function gradeResult(id){formModal("تصحيح",[["score","الدرجة"]],async()=>{
  const score=+fv("score")||0;
  if(isCloudAdmin()&&cloudState.hasCloudData){
    try{await window.FRAME_FB.gradeResultDoc(id,score);await syncRoleFromCloud();closeModal();toast("تم التصحيح");return}catch(e){toast("تعذّر حفظ الدرجة");return}
  }
  const r=DB.results.find(x=>x.id==id);r.score=score;save();closeModal();render()
})}
function replyForumModal(id){
  const f=DB.forum.find(x=>x.id==id);if(!f)return;
  formModal("الرد على السؤال",[["reply","الرد",null,f.reply||""]],async()=>{
    const reply=fv("reply");
    if(isCloudAdmin()&&cloudState.hasCloudData){
      try{await window.FRAME_FB.replyForumPost(id,reply);await syncPublicFromCloud();closeModal();toast("تم حفظ الرد");return}catch(e){toast("تعذّر حفظ الرد");return}
    }
    f.reply=reply;save();closeModal();render();
  });
}
function overviewCards(cards){return `<div class="stats" style="justify-content:flex-start">${cards.map(c=>`<div class="stat"><b>${c[1]}</b>${c[0]}</div>`).join("")}</div>`}
// ===== محرر الصفحة الرئيسية والودجات والهوية والقوائم =====
function isCustomWidget(w){return ["banner","notice","features","faq","stats"].includes(w.type)}
function moveArr(arr,idx,dir){const j=idx+dir;if(j<0||j>=arr.length)return;const tmp=arr[idx];arr[idx]=arr[j];arr[j]=tmp}
function moveWidget(idx,dir){if(!guard("admin"))return;moveArr(SITE().widgets,idx,dir);saveSite(true);render()}
function toggleWidget(idx){if(!guard("admin"))return;const w=SITE().widgets[idx];if(w){w.enabled=w.enabled===false;saveSite(true);render()}}
function deleteWidget(idx){if(!guard("admin"))return;const w=SITE().widgets[idx];if(!w||!isCustomWidget(w))return;SITE().widgets.splice(idx,1);saveSite(true);toast("تم حذف الودجت");render()}
function addCustomWidgetModal(){
  modal(`<h3>إضافة ودجت جديد للصفحة الرئيسية</h3>
  <label>نوع الودجت</label><select id="cw_type">
    <option value="banner">بانر إعلاني بارز (عنوان + وصف + زر)</option>
    <option value="notice">شريط تنبيه / إعلان</option>
    <option value="features">شبكة مميزات / بطاقات</option>
    <option value="faq">أسئلة شائعة (قابلة للفتح)</option>
    <option value="stats">شريط أرقام وإحصائيات</option>
  </select>
  <label>العنوان</label><input id="cw_title" placeholder="مثال: عرض خاص للمتفوقين">
  <label>الوصف / النص</label><textarea id="cw_sub" rows="3" placeholder="اكتب التفاصيل هنا..."></textarea>
  <br><br><button class="btn green" onclick="createCustomWidget()">إضافة</button> <button class="btn ghost" onclick="closeModal()">إلغاء</button>`);
}
function createCustomWidget(){
  if(!guard("admin"))return;
  const type=$("#cw_type").value,title=$("#cw_title").value.trim(),subtitle=$("#cw_sub").value.trim();
  const base={id:"cw_"+Date.now(),type,label:type==="banner"?"بانر مخصص":type==="notice"?"شريط تنبيه":type==="features"?"شبكة مميزات":type==="faq"?"أسئلة شائعة":"شريط إحصائيات",enabled:true,title:title||"قسم جديد",subtitle};
  if(type==="banner")Object.assign(base,{tone:"blue",ctaText:"اكتشف المزيد",ctaTarget:"courses",ctaUrl:""});
  if(type==="notice")Object.assign(base,{tone:"info",icon:"📢",ctaText:"",ctaTarget:"courses",ctaUrl:""});
  if(type==="features")base.items=[{icon:"⚡",title:"شرح مبسط",text:"دروس منظمة بأسلوب سهل وممتع."},{icon:"📝",title:"امتحانات دورية",text:"تابع مستواك بعد كل درس."},{icon:"🏆",title:"نقاط ومكافآت",text:"نافس زمايلك وتصدر الترتيب."}];
  if(type==="faq")base.items=[{q:"كيف أشترك في كورس؟",a:"سجّل حسابك كطالب واختر الكورس واضغط اشترك الآن."},{q:"هل توجد متابعة مستمرة؟",a:"نعم، عبر المنتدى والواجبات والامتحانات المباشرة."}];
  if(type==="stats")base.items=[{value:"+5000",label:"طالب ناجح"},{value:"+120",label:"محاضرة مسجلة"},{value:"98%",label:"نسبة الرضا"}];
  SITE().widgets.push(base);saveSite(true);closeModal();toast("تم إضافة الودجت");render();
}
function editWidgetModal(idx){
  const w=SITE().widgets[idx];if(!w)return;
  const targetOpts=sel=>NAV_TARGETS.map(t=>`<option value="${t[0]}" ${sel===t[0]?"selected":""}>${t[1]}</option>`).join("");
  if(w.type==="hero"){builderSub="hero";render();return}
  let extra="";
  if(w.type==="teachers")extra=`<label><input type="checkbox" id="ew_filters" style="width:auto" ${w.showFilters!==false?"checked":""}> إظهار فلاتر الصف والشعبة</label>`;
  if(["courses","joinCta","banner","notice"].includes(w.type)){
    extra+=`<label>نص الزر (اتركه فارغاً لإخفائه)</label><input id="ew_cta" value="${esc(w.ctaText||"")}">
    <label>وجهة الزر</label><select id="ew_target">${targetOpts(w.ctaTarget||"courses")}</select>
    <label>رابط خارجي (لو اخترت رابط خارجي)</label><input id="ew_url" value="${esc(w.ctaUrl||"")}" placeholder="https://...">`;
  }
  if(w.type==="banner")extra+=`<label>لون البانر</label><select id="ew_tone">${[["blue","أزرق"],["green","أخضر"],["purple","بنفسجي"],["orange","برتقالي"]].map(t=>`<option value="${t[0]}" ${w.tone===t[0]?"selected":""}>${t[1]}</option>`).join("")}</select>`;
  if(w.type==="notice")extra+=`<label>الأيقونة</label><input id="ew_icon" value="${esc(w.icon||"📢")}"><label>النمط</label><select id="ew_tone">${[["info","أزرق معلوماتي"],["success","أخضر نجاح"],["warn","أصفر تنبيه"]].map(t=>`<option value="${t[0]}" ${w.tone===t[0]?"selected":""}>${t[1]}</option>`).join("")}</select>`;
  if(w.type==="features"||w.type==="faq"||w.type==="stats"){
    const items=w.items||[];
    extra+=`<div class="item-editor-list"><label>العناصر (يمكنك التعديل أو الحذف أو الإضافة)</label>`+items.map((it,i)=>{
      if(w.type==="features")return `<div class="mini-row"><input class="ew-fi" data-i="${i}" value="${esc(it.icon||"")}" style="width:64px" placeholder="أيقونة"><input class="ew-ft" data-i="${i}" value="${esc(it.title||"")}" placeholder="عنوان"><input class="ew-fx" data-i="${i}" value="${esc(it.text||"")}" placeholder="وصف"><button type="button" class="btn red sm" onclick="removeWidgetItem(${idx},${i})">×</button></div>`;
      if(w.type==="faq")return `<div class="mini-col"><div class="mini-row"><input class="ew-fq" data-i="${i}" value="${esc(it.q||"")}" placeholder="السؤال"><button type="button" class="btn red sm" onclick="removeWidgetItem(${idx},${i})">×</button></div><textarea class="ew-fa" data-i="${i}" rows="2" placeholder="الإجابة">${esc(it.a||"")}</textarea></div>`;
      return `<div class="mini-row"><input class="ew-sv" data-i="${i}" value="${esc(it.value||"")}" style="width:110px" placeholder="الرقم"><input class="ew-sl" data-i="${i}" value="${esc(it.label||"")}" placeholder="التسمية"><button type="button" class="btn red sm" onclick="removeWidgetItem(${idx},${i})">×</button></div>`;
    }).join("")+`<button type="button" class="btn ghost sm" onclick="addWidgetItem(${idx})">+ إضافة عنصر</button></div>`;
  }
  modal(`<h3>تعديل: ${esc(w.label||w.title)}</h3>
  <label>العنوان</label><input id="ew_title" value="${esc(w.title||"")}">
  <label>الوصف / النص الفرعي</label><textarea id="ew_sub" rows="3">${esc(w.subtitle||"")}</textarea>
  ${extra}
  <br><br><button class="btn green" onclick="saveWidgetEdit(${idx})">حفظ التغييرات</button> <button class="btn ghost" onclick="closeModal()">إلغاء</button>`);
}
function addWidgetItem(idx){
  if(!guard("admin"))return;
  const w=SITE().widgets[idx];if(!w)return;if(!Array.isArray(w.items))w.items=[];
  if(w.type==="features")w.items.push({icon:"⭐",title:"ميزة جديدة",text:"وصف مختصر"});
  if(w.type==="faq")w.items.push({q:"سؤال جديد؟",a:"الإجابة هنا."});
  if(w.type==="stats")w.items.push({value:"+100",label:"وصف الرقم"});
  saveSite(true);editWidgetModal(idx);
}
function removeWidgetItem(idx,itemIdx){
  if(!guard("admin"))return;
  const w=SITE().widgets[idx];if(!w||!Array.isArray(w.items))return;
  w.items.splice(itemIdx,1);saveSite(true);editWidgetModal(idx);
}
function saveWidgetEdit(idx){
  if(!guard("admin"))return;
  const w=SITE().widgets[idx];if(!w)return;
  w.title=$("#ew_title").value;
  w.subtitle=$("#ew_sub").value;
  if($("#ew_filters"))w.showFilters=$("#ew_filters").checked;
  if($("#ew_cta"))w.ctaText=$("#ew_cta").value;
  if($("#ew_target"))w.ctaTarget=$("#ew_target").value;
  if($("#ew_url"))w.ctaUrl=$("#ew_url").value;
  if($("#ew_tone"))w.tone=$("#ew_tone").value;
  if($("#ew_icon"))w.icon=$("#ew_icon").value;
  if(w.type==="features"){
    const icons=[...document.querySelectorAll(".ew-fi")],titles=[...document.querySelectorAll(".ew-ft")],texts=[...document.querySelectorAll(".ew-fx")];
    w.items=titles.map((el,i)=>({icon:icons[i].value,title:el.value,text:texts[i].value}));
  }
  if(w.type==="faq"){
    const qs=[...document.querySelectorAll(".ew-fq")],as=[...document.querySelectorAll(".ew-fa")];
    w.items=qs.map((el,i)=>({q:el.value,a:as[i].value}));
  }
  if(w.type==="stats"){
    const vs=[...document.querySelectorAll(".ew-sv")],ls=[...document.querySelectorAll(".ew-sl")];
    w.items=vs.map((el,i)=>({value:el.value,label:ls[i].value}));
  }
  saveSite(true);closeModal();toast("تم حفظ القسم");render();
}
function saveHero(){
  if(!guard("admin"))return;
  const h=SITE().hero;
  h.chip=$("#h_chip").value;
  h.titleBefore=$("#h_tb").value;
  h.titleHighlight=$("#h_th").value;
  h.titleLine2=$("#h_t2").value;
  h.titleLine3=$("#h_t3").value;
  h.desc=$("#h_desc").value;
  h.ctaText=$("#h_cta").value;
  h.ctaTarget=$("#h_target").value;
  h.ctaUrl=$("#h_url").value;
  h.showArt=$("#h_art").checked;
  h.phoneBadge=$("#h_badge").value;
  h.floats=[$("#h_f0").value,$("#h_f1").value,$("#h_f2").value,$("#h_f3").value];
  h.showStats=$("#h_stats").checked;
  h.statsLabels={teachers:$("#h_slt").value,courses:$("#h_slc").value,students:$("#h_sls").value,subjects:$("#h_slm").value};
  saveSite(true);toast("تم حفظ إعدادات الهيرو");render();
}
function saveStep(idx){
  if(!guard("admin"))return;
  const st=SITE().steps[idx];if(!st)return;
  st.icon=$("#st_i_"+idx).value;st.text=$("#st_t_"+idx).value;saveSite(true);toast("تم تحديث الخطوة");render();
}
function addStep(){if(!guard("admin"))return;SITE().steps.push({id:Date.now(),icon:"✨",text:"خطوة جديدة"});saveSite(true);render()}
function moveStep(idx,dir){if(!guard("admin"))return;moveArr(SITE().steps,idx,dir);saveSite(true);render()}
function delStep(idx){if(!guard("admin"))return;SITE().steps.splice(idx,1);saveSite(true);render()}
function saveBranding(){
  if(!guard("admin"))return;
  const b=SITE().branding;
  b.name=$("#b_name").value.trim()||"فريم";
  b.tagline=$("#b_tagline").value;
  b.metaDesc=$("#b_meta").value;
  b.support=$("#b_sup").value;
  b.logo=$("#b_logo").value.trim();
  b.logoShape=$("#b_shape").value;
  b.footerUseLogo=$("#b_ful").checked;
  b.footerEmoji=$("#b_femo").value||"📚";
  b.primaryColor=safeHex($("#b_pc").value,"#0659c9");
  b.accentColor=safeHex($("#b_ac").value,"#0a86ec");
  b.greenColor=safeHex($("#b_gc").value,"#22c55e");
  b.showSupportBtn=$("#b_ssb").checked;
  b.supportBtnText=$("#b_sbt").value;
  b.showDarkToggle=$("#b_sdt").checked;
  b.showSearchBtn=$("#b_ssrh").checked;
  b.searchBtnText=$("#b_srht").value;
  b.showDemoButtons=$("#b_sdb").checked;
  b.loginBtnText=$("#b_lbt").value;
  b.registerBtnText=$("#b_rbt").value;
  b.announcement={
    enabled:$("#b_anne").checked,
    text:$("#b_annt").value,
    bg:safeHex($("#b_annbg").value,"#0b2547"),
    color:safeHex($("#b_annc").value,"#ffffff"),
    target:$("#b_anntar").value,
    url:$("#b_annu").value
  };
  DB.settings.name=b.name;DB.settings.support=b.support;
  saveSite(true);toast("تم حفظ الهوية واللوجو والألوان");render();
}
function uploadLogo(input){
  if(!guard("admin"))return;
  const file=input.files&&input.files[0];if(!file)return;
  if(!/^image\/(png|jpeg|jpg|webp|gif)$/.test(file.type)){toast("ارفع صورة PNG أو JPG أو WebP أو GIF");return}
  if(file.size>2*1024*1024){toast("حجم الصورة كبير جداً (الحد الأقصى 2 ميجابايت)");return}
  const reader=new FileReader();
  reader.onload=()=>{
    const img=new Image();
    img.onload=()=>{
      const maxDim=256;
      const scale=Math.min(1,maxDim/Math.max(img.width,img.height));
      const cv=document.createElement("canvas");
      cv.width=Math.max(1,Math.round(img.width*scale));
      cv.height=Math.max(1,Math.round(img.height*scale));
      const ctx=cv.getContext("2d");
      ctx.drawImage(img,0,0,cv.width,cv.height);
      const out=cv.toDataURL("image/webp",0.85)||cv.toDataURL("image/png");
      const safeOut=safeLogoSrc(out)?out:cv.toDataURL("image/png");
      if(!safeLogoSrc(safeOut)){toast("صيغة الصورة غير مدعومة");return}
      SITE().branding.logo=safeOut;
      if(saveSite(true)){toast("تم تحديث اللوجو");render()}
    };
    img.onerror=()=>toast("تعذّر قراءة الصورة");
    img.src=String(reader.result||"");
  };
  reader.readAsDataURL(file);
}
function addMenuItem(listName){
  if(!guard("admin"))return;
  const targetOpts=NAV_TARGETS.map(t=>`<option value="${t[0]}">${t[1]}</option>`).join("");
  modal(`<h3>إضافة رابط قائمة</h3>
  <label>النص</label><input id="mi_label" placeholder="مثال: الكورسات">
  ${listName==="footerSocial"?"":`<label>الوجهة</label><select id="mi_target">${targetOpts}</select>`}
  <label>رابط خارجي (اختياري)</label><input id="mi_url" placeholder="https://...">
  <br><br><button class="btn green" onclick="saveNewMenuItem('${listName}')">إضافة</button> <button class="btn ghost" onclick="closeModal()">إلغاء</button>`);
}
function saveNewMenuItem(listName){
  if(!guard("admin"))return;
  const label=$("#mi_label").value.trim();if(!label){toast("اكتب نص الرابط");return}
  const url=$("#mi_url").value.trim();
  const target=$("#mi_target")?$("#mi_target").value:"url";
  const arr=SITE().menus[listName];
  if(listName==="footerSocial")arr.push({id:Date.now(),label,url});
  else arr.push({id:Date.now(),label,target,url,enabled:true});
  saveSite(true);closeModal();toast("تم إضافة الرابط");render();
}
function saveMenuItem(listName,idx){
  if(!guard("admin"))return;
  const it=SITE().menus[listName][idx];if(!it)return;
  it.label=$(`#m_${listName}_l_${idx}`).value;
  if($(`#m_${listName}_t_${idx}`))it.target=$(`#m_${listName}_t_${idx}`).value;
  it.url=$(`#m_${listName}_u_${idx}`).value;
  saveSite(true);toast("تم تحديث الرابط");render();
}
function toggleHeaderLink(idx){if(!guard("admin"))return;const it=SITE().menus.header[idx];if(it){it.enabled=it.enabled===false;saveSite(true);render()}}
function moveMenuItem(listName,idx,dir){if(!guard("admin"))return;moveArr(SITE().menus[listName],idx,dir);saveSite(true);render()}
function delMenuItem(listName,idx){if(!guard("admin"))return;SITE().menus[listName].splice(idx,1);saveSite(true);toast("تم الحذف");render()}
function saveFooterSettings(){
  if(!guard("admin"))return;
  const m=SITE().menus;
  m.footerDesc=$("#f_desc").value;
  m.footerCopyright=$("#f_copy").value;
  m.footerPagesTitle=$("#f_pt").value;
  m.footerSocialTitle=$("#f_st").value;
  saveSite(true);toast("تم حفظ إعدادات الفوتر");render();
}
function exportBackup(){
  if(!guard("admin"))return;
  const blob=new Blob([JSON.stringify(DB,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="frame-backup.json";document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);toast("تم تصدير النسخة الاحتياطية");
}
function importBackup(input){
  if(!guard("admin"))return;
  const file=input.files&&input.files[0];if(!file)return;
  const reader=new FileReader();
  reader.onload=()=>{
    try{
      const parsed=JSON.parse(String(reader.result||""));
      if(!parsed||typeof parsed!=="object"||!Array.isArray(parsed.courses)){toast("ملف النسخة الاحتياطية غير صالح");return}
      DB=ensureSite(parsed);saveSite(true);toast("تم استيراد البيانات بنجاح");render();
    }catch(e){toast("تعذّر قراءة ملف JSON")}
  };
  reader.readAsText(file);
}
function renderHomeBuilder(){
  const tabs=[["widgets","ترتيب الأقسام والودجات"],["hero","تعديل البانر الرئيسي (الهيرو)"],["steps","تعديل خطوات العمل"]];
  const bar=`<div class="tabs">${tabs.map(t=>`<button class="tab ${builderSub===t[0]?"on":""}" onclick="builderSub='${t[0]}';render()">${t[1]}</button>`).join("")}<button class="btn ghost sm" onclick="go('home')">👁 معاينة الرئيسية</button></div>`;
  if(builderSub==="hero"){
    const h=SITE().hero,fl=h.floats||["📚","✏️","💡","🎯"],sl=h.statsLabels||{};
    return bar+`<div class="panel editor-form"><h2>البانر الرئيسي (الهيرو)</h2>
    <div class="form-grid">
      <div><label>الشارة العلوية</label><input id="h_chip" value="${esc(h.chip)}"></div>
      <div><label>نص الزر</label><input id="h_cta" value="${esc(h.ctaText)}"></div>
      <div><label>الكلمة قبل المميزة</label><input id="h_tb" value="${esc(h.titleBefore)}"></div>
      <div><label>الكلمة المميزة بالتدرج</label><input id="h_th" value="${esc(h.titleHighlight)}"></div>
      <div><label>السطر الثاني</label><input id="h_t2" value="${esc(h.titleLine2)}"></div>
      <div><label>السطر الثالث</label><input id="h_t3" value="${esc(h.titleLine3)}"></div>
      <div><label>وجهة الزر</label><select id="h_target">${NAV_TARGETS.map(t=>`<option value="${t[0]}" ${h.ctaTarget===t[0]?"selected":""}>${t[1]}</option>`).join("")}</select></div>
      <div><label>رابط خارجي (عند الاختيار)</label><input id="h_url" value="${esc(h.ctaUrl||"")}" placeholder="https://..."></div>
    </div>
    <label>الوصف</label><textarea id="h_desc" rows="3">${esc(h.desc)}</textarea>
    <div class="form-grid">
      <div><label>شارة الهاتف التوضيحي</label><input id="h_badge" value="${esc(h.phoneBadge)}"></div>
      <div><label>الأيقونات العائمة (4)</label><div class="mini-row"><input id="h_f0" value="${esc(fl[0])}"><input id="h_f1" value="${esc(fl[1])}"><input id="h_f2" value="${esc(fl[2])}"><input id="h_f3" value="${esc(fl[3])}"></div></div>
    </div>
    <div class="checks"><label><input type="checkbox" id="h_art" ${h.showArt!==false?"checked":""}> إظهار مجسم الهاتف والأيقونات</label><label><input type="checkbox" id="h_stats" ${h.showStats!==false?"checked":""}> إظهار شريط الإحصائيات</label></div>
    <h3>تسميات بطاقات الإحصائيات</h3>
    <div class="form-grid4"><input id="h_slt" value="${esc(sl.teachers||"مدرس")}" placeholder="مدرسين"><input id="h_slc" value="${esc(sl.courses||"كورس")}" placeholder="كورسات"><input id="h_sls" value="${esc(sl.students||"طالب")}" placeholder="طلاب"><input id="h_slm" value="${esc(sl.subjects||"مادة")}" placeholder="مواد"></div>
    <br><button class="btn green" onclick="saveHero()">حفظ الهيرو</button></div>`;
  }
  if(builderSub==="steps"){
    const steps=SITE().steps||[];
    return bar+`<div class="panel"><h2>خطوات العمل (إزاي المنصة بتشتغل؟)</h2><p class="muted">عدّل الأيقونات والنصوص أو غيّر الترتيب أو أضف خطوات جديدة.</p>
    ${steps.map((s,i)=>`<div class="builder-row"><span class="badge">${i+1}</span><input id="st_i_${i}" value="${esc(s.icon)}" style="width:68px;text-align:center"><input id="st_t_${i}" value="${esc(s.text)}" style="flex:1"><div class="row-actions"><button class="btn ghost sm" onclick="moveStep(${i},-1)" ${i===0?"disabled":""}>↑</button><button class="btn ghost sm" onclick="moveStep(${i},1)" ${i===steps.length-1?"disabled":""}>↓</button><button class="btn green sm" onclick="saveStep(${i})">حفظ</button><button class="btn red sm" onclick="delStep(${i})">حذف</button></div></div>`).join("")}
    <br><button class="btn green sm" onclick="addStep()">+ إضافة خطوة</button></div>`;
  }
  const ws=SITE().widgets||[];
  return bar+`<div class="panel"><div class="sec-head"><div><h2>ودجات وأقسام الصفحة الرئيسية</h2><p class="muted">رتّب الأقسام، أخفِ أو أظهر أي قسم، عدّل المحتوى، أو أضف ودجات مخصصة.</p></div><button class="btn green sm" onclick="addCustomWidgetModal()">+ إضافة ودجت جديد</button></div>
  <div class="builder-list">${ws.map((w,i)=>`<div class="builder-row ${w.enabled===false?"is-off":""}">
    <div class="builder-info"><b>${esc(w.label||w.title)}</b><div class="muted">${esc(w.title||"")}${isCustomWidget(w)?` <span class="badge">مخصص</span>`:""} ${w.enabled===false?`<span class="badge red">مخفي</span>`:`<span class="badge grn">ظاهر</span>`}</div></div>
    <div class="row-actions">
      <button class="btn ghost sm" title="تحريك لأعلى" onclick="moveWidget(${i},-1)" ${i===0?"disabled":""}>↑</button>
      <button class="btn ghost sm" title="تحريك لأسفل" onclick="moveWidget(${i},1)" ${i===ws.length-1?"disabled":""}>↓</button>
      <button class="btn sm" onclick="editWidgetModal(${i})">تعديل</button>
      <button class="btn ghost sm" onclick="toggleWidget(${i})">${w.enabled===false?"إظهار":"إخفاء"}</button>
      ${isCustomWidget(w)?`<button class="btn red sm" onclick="deleteWidget(${i})">حذف</button>`:""}
    </div>
  </div>`).join("")}</div></div>`;
}
function renderBrandingEditor(){
  const b=SITE().branding,ann=b.announcement||{},src=safeLogoSrc(b.logo);
  return `<div class="panel editor-form"><div class="sec-head"><h2>الهوية واللوجو والألوان</h2><button class="btn ghost sm" onclick="go('home')">👁 معاينة</button></div>
  <div class="logo-preview-box">
    <div class="logo-prev-wrap">${src?`<span class="logo-mark header-logo-mark ${b.logoShape==="rounded"?"shape-rounded":""}" style="width:68px;height:68px"><img src="${esc(src)}" alt="${esc(b.name)}"></span>`:`<span class="logo-mark" style="width:68px;height:68px">${esc(b.footerEmoji||"📚")}</span>`}</div>
    <div style="flex:1">
      <label>رفع صورة لوجو من جهازك (PNG/JPG/WebP حتى 1MB)</label>
      <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onchange="uploadLogo(this)">
      <label>أو رابط صورة اللوجو / مسار محلي</label>
      <input id="b_logo" value="${esc(b.logo||"")}" placeholder="/assets/aistudio/logo_fc0d49a7.png">
    </div>
  </div>
  <div class="form-grid">
    <div><label>اسم المنصة</label><input id="b_name" value="${esc(b.name)}"></div>
    <div><label>الوصف المختصر تحت الاسم</label><input id="b_tagline" value="${esc(b.tagline)}"></div>
    <div><label>شكل اللوجو</label><select id="b_shape"><option value="circle" ${b.logoShape==="circle"?"selected":""}>دائري</option><option value="rounded" ${b.logoShape==="rounded"?"selected":""}>مربع بحواف ناعمة</option></select></div>
    <div><label>إيموجي الفوتر البديل</label><input id="b_femo" value="${esc(b.footerEmoji||"📚")}"></div>
    <div><label>بريد الدعم</label><input id="b_sup" value="${esc(b.support)}"></div>
    <div><label>نص زر الدعم العائم</label><input id="b_sbt" value="${esc(b.supportBtnText||"")}"></div>
  </div>
  <label>وصف الموقع (لمحركات البحث والمشاركة SEO)</label><textarea id="b_meta" rows="2">${esc(b.metaDesc||"")}</textarea>
  <h3>الألوان الرئيسية للمنصة</h3>
  <div class="form-grid3">
    <div><label>اللون الأساسي</label><input id="b_pc" type="color" value="${safeHex(b.primaryColor,"#0659c9")}"></div>
    <div><label>اللون المساند</label><input id="b_ac" type="color" value="${safeHex(b.accentColor,"#0a86ec")}"></div>
    <div><label>لون الأزرار الخضراء/النجاح</label><input id="b_gc" type="color" value="${safeHex(b.greenColor,"#22c55e")}"></div>
  </div>
  <h3>عناصر الهيدر والواجهة</h3>
  <div class="form-grid">
    <div><label>نص زر البحث</label><input id="b_srht" value="${esc(b.searchBtnText||"ابحث في الموقع")}"></div>
    <div><label>نص زر تسجيل الدخول</label><input id="b_lbt" value="${esc(b.loginBtnText||"تسجيل الدخول")}"></div>
    <div><label>نص زر حساب جديد</label><input id="b_rbt" value="${esc(b.registerBtnText||"حساب جديد")}"></div>
  </div>
  <div class="checks">
    <label><input type="checkbox" id="b_ful" ${b.footerUseLogo?"checked":""}> استخدام صورة اللوجو في الفوتر أيضاً</label>
    <label><input type="checkbox" id="b_ssb" ${b.showSupportBtn!==false?"checked":""}> إظهار زر الدعم العائم</label>
    <label><input type="checkbox" id="b_sdt" ${b.showDarkToggle!==false?"checked":""}> إظهار زر الوضع الليلي</label>
    <label><input type="checkbox" id="b_ssrh" ${b.showSearchBtn!==false?"checked":""}> إظهار زر البحث</label>
    <label><input type="checkbox" id="b_sdb" ${b.showDemoButtons!==false?"checked":""}> إظهار أزرار الدخول التجريبي</label>
  </div>
  <h3>الشريط الإعلاني أعلى الهيدر</h3>
  <div class="checks"><label><input type="checkbox" id="b_anne" ${ann.enabled?"checked":""}> تفعيل الشريط الإعلاني العلوي</label></div>
  <label>نص الإعلان</label><input id="b_annt" value="${esc(ann.text||"")}">
  <div class="form-grid">
    <div><label>لون الخلفية</label><input id="b_annbg" type="color" value="${safeHex(ann.bg,"#0b2547")}"></div>
    <div><label>لون النص</label><input id="b_annc" type="color" value="${safeHex(ann.color,"#ffffff")}"></div>
    <div><label>الوجهة عند الضغط</label><select id="b_anntar"><option value="none" ${ann.target==="none"?"selected":""}>بدون رابط</option>${NAV_TARGETS.map(t=>`<option value="${t[0]}" ${ann.target===t[0]?"selected":""}>${t[1]}</option>`).join("")}</select></div>
    <div><label>رابط خارجي (لو اخترت رابط خارجي)</label><input id="b_annu" value="${esc(ann.url||"")}" placeholder="https://..."></div>
  </div>
  <br><button class="btn green" onclick="saveBranding()">حفظ الهوية واللوجو والألوان</button></div>`;
}
function renderMenusEditor(){
  const m=SITE().menus;
  const targetOpts=sel=>NAV_TARGETS.map(t=>`<option value="${t[0]}" ${sel===t[0]?"selected":""}>${t[1]}</option>`).join("");
  const menuList=(title,key,isSocial)=>`<div class="panel"><div class="sec-head"><h3>${title}</h3><button class="btn green sm" onclick="addMenuItem('${key}')">+ إضافة رابط</button></div>
  ${(m[key]||[]).map((it,i)=>`<div class="builder-row ${it.enabled===false?"is-off":""}">
    <input id="m_${key}_l_${i}" value="${esc(it.label)}" placeholder="النص" style="min-width:120px">
    ${isSocial?"":`<select id="m_${key}_t_${i}">${targetOpts(it.target)}</select>`}
    <input id="m_${key}_u_${i}" value="${esc(it.url||"")}" placeholder="https://..." style="flex:1;min-width:140px">
    <div class="row-actions">
      <button class="btn ghost sm" onclick="moveMenuItem('${key}',${i},-1)" ${i===0?"disabled":""}>↑</button>
      <button class="btn ghost sm" onclick="moveMenuItem('${key}',${i},1)" ${i===m[key].length-1?"disabled":""}>↓</button>
      ${key==="header"?`<button class="btn ghost sm" onclick="toggleHeaderLink(${i})">${it.enabled===false?"إظهار":"إخفاء"}</button>`:""}
      <button class="btn green sm" onclick="saveMenuItem('${key}',${i})">حفظ</button>
      <button class="btn red sm" onclick="delMenuItem('${key}',${i})">حذف</button>
    </div>
  </div>`).join("")||`<p class="muted">لا توجد روابط مضافة بعد.</p>`}</div>`;
  return `<div class="sec-head"><h2>إدارة القوائم والهيدر والفوتر</h2><button class="btn ghost sm" onclick="go('home')">👁 معاينة</button></div>
  ${menuList("روابط القائمة العلوية في الهيدر","header",false)}
  ${menuList("قائمة روابط الصفحات في الفوتر","footerPages",false)}
  ${menuList("روابط السوشيال ميديا في الفوتر","footerSocial",true)}
  <div class="panel editor-form"><h3>نصوص الفوتر</h3>
    <div class="form-grid">
      <div><label>عنوان عمود الصفحات</label><input id="f_pt" value="${esc(m.footerPagesTitle||"الصفحات")}"></div>
      <div><label>عنوان عمود السوشيال</label><input id="f_st" value="${esc(m.footerSocialTitle||"تابعنا")}"></div>
    </div>
    <label>وصف المنصة في الفوتر</label><textarea id="f_desc" rows="2">${esc(m.footerDesc||"")}</textarea>
    <label>نص حقوق الملكية</label><input id="f_copy" value="${esc(m.footerCopyright||"")}">
    <br><br><button class="btn green" onclick="saveFooterSettings()">حفظ نصوص الفوتر</button>
  </div>`;
}
function adminPage(){if(!guard("admin"))return `<div class="wrap"><div class="panel"><h1>لوحة تحكم الأدمن</h1><p>الصفحة دي للأدمن بس.</p><button class="btn" onclick="demoLogin('admin')">دخول أدمن تجريبي</button></div></div>`;
const secs=[["overview","نظرة عامة"],["homeBuilder","الصفحة الرئيسية والودجات"],["branding","الهوية واللوجو والألوان"],["menus","القوائم والهيدر والفوتر"],["students","الطلاب وطلبات التسجيل"],["teachers","المدرسين"],["subjects","المواد والصفوف"],["courses","الكورسات والباقات"],["lessons","الدروس"],["enrollments","الاشتراكات"],["results","الواجبات والامتحانات"],["points","النقاط والصدارة"],["forum","المنتدى"],["sessions","الجلسات المباشرة"],["join","طلبات الانضمام"],["support","تذاكر الدعم"],["settings","إعدادات ونسخ احتياطي"]];
let body="";
if(adminSec==="overview")body=overviewCards([["طالب",DB.students.length],["مدرس",DB.teachers.length],["كورس",DB.courses.length],["اشتراك",DB.enrollments.length],["ودجت رئيسية",(SITE().widgets||[]).length],["تذكرة دعم",DB.support.filter(s=>s.status==="مفتوحة").length]])
+`<div class="panel"><h3>حالة قاعدة البيانات (Firestore)</h3><p class="muted">${isCloudAdmin()?(cloudState.hasCloudData?"متصل بحساب جوجل (أدمن) — جميع التعديلات تُحفظ مباشرة في قاعدة البيانات.":"متصل بحساب جوجل (أدمن) — قاعدة البيانات فارغة حالياً، اضغط الزر لرفع البيانات الأولية."):"أنت تتصفح الوضع المحلي التجريبي. سجّل دخولك بحساب جوجل لحفظ التغييرات في قاعدة البيانات السحابية."}</p><div class="card-actions">${isCloudAdmin()?`<button class="btn green sm" onclick="seedCloudNow()">☁ رفع البيانات الأولية لقاعدة البيانات</button>`:`<button class="btn google-btn sm" onclick="googleSignIn()">دخول بجوجل كأدمن</button>`}<button class="btn sm" onclick="adminSec='homeBuilder';render()">تحرير الصفحة الرئيسية</button><button class="btn sm" onclick="adminSec='branding';render()">اللوجو والألوان</button><button class="btn sm" onclick="adminSec='menus';render()">القوائم والفوتر</button><button class="btn ghost sm" onclick="switchRole('teacher')">ادخل كمدرس</button></div></div>`;
if(adminSec==="homeBuilder")body=renderHomeBuilder();
if(adminSec==="branding")body=renderBrandingEditor();
if(adminSec==="menus")body=renderMenusEditor();
if(adminSec==="students")body=crudTable("الطلاب وطلبات التسجيل",DB.students,[["الاسم",r=>r.name],["الصف",r=>r.grade],["الحالة",r=>r.status],["النقاط",r=>r.points||0]],null,"students")
+DB.students.filter(s=>s.status!=="مفعّل").map(s=>`<div class="panel">${esc(s.name)} — ${esc(s.status)} <button class="btn green sm" onclick="setStatus('students','${esc(s.id)}','مفعّل')">قبول وتفعيل</button> <button class="btn red sm" onclick="setStatus('students','${esc(s.id)}','مرفوض')">رفض</button></div>`).join("");
if(adminSec==="teachers")body=crudTable("المدرسين",DB.teachers,[["الاسم",r=>r.name],["المادة",r=>r.subject],["الصفوف",r=>(r.grades||[]).join("، ")]],"addTeacher()","teachers");
if(adminSec==="subjects")body=crudTable("المواد",DB.subjects,[["المادة",r=>r.name],["الصف",r=>r.grade]],"addSubject()","subjects");
if(adminSec==="courses")body=crudTable("الكورسات",DB.courses,[["العنوان",r=>r.title],["المدرس",r=>(teacher(r.teacherId)||{}).name],["الصف",r=>r.grade],["السعر",r=>r.price+" جنيه"],["الباقة",r=>r.pkg],["النوع",r=>r.mandatory?"إلزامي":"مرن"]],"addCourse()","courses");
if(adminSec==="lessons")body=DB.courses.map(c=>`<div class="panel"><b>${esc(c.title)}</b> <button class="btn green sm" onclick="addLesson('${esc(c.id)}')">+ درس</button>${(c.lessons||[]).map(l=>`<p>${esc(l.title)} — ${(l.parts||[]).join(" / ")}</p>`).join("")}</div>`).join("");
if(adminSec==="enrollments")body=crudTable("الاشتراكات",DB.enrollments,[["الطالب",r=>r.studentName||(student(r.studentId)||{}).name],["الكورس",r=>(course(r.courseId)||{}).title]],null,"enrollments");
if(adminSec==="results")body=crudTable("الواجبات والامتحانات والنتائج",DB.results,[["الطالب",r=>r.studentName||(student(r.studentId)||{}).name],["النوع",r=>r.type],["العنوان",r=>r.title],["النتيجة",r=>r.score==null?"قيد التصحيح":r.score+" / "+r.total]],null,null)
+DB.results.filter(r=>r.score==null).map(r=>`<div class="panel">${esc(r.studentName||(student(r.studentId)||{}).name)} — ${esc(r.title)} <button class="btn sm" onclick="gradeResult('${esc(r.id)}')">تصحيح</button></div>`).join("");
if(adminSec==="points")body=crudTable("النقاط والصدارة",(Array.isArray(DB.leaderboard)&&DB.leaderboard.length?DB.leaderboard:[...DB.students]).slice().sort((a,b)=>(b.points||0)-(a.points||0)),[["الطالب",r=>r.name],["الصف",r=>r.grade],["النقاط",r=>r.points||0]],null,null);
if(adminSec==="forum")body=crudTable("المنتدى",DB.forum,[["الكورس",r=>(course(r.courseId)||{}).title],["الكاتب",r=>r.author],["النص",r=>r.text],["الرد",r=>r.reply||"—"]],null,"forum")
+DB.forum.map(f=>`<div class="panel"><b>${esc(f.author)}</b>: ${esc(f.text)} <button class="btn sm" onclick="replyForumModal('${esc(f.id)}')">${f.reply?"تعديل الرد":"رد"}</button></div>`).join("");
if(adminSec==="sessions")body=crudTable("الجلسات المباشرة",DB.sessions,[["العنوان",r=>r.title],["الكورس",r=>(course(r.courseId)||{}).title],["الموعد",r=>r.when]],`addSession(${esc(JSON.stringify(DB.courses.map(c=>String(c.id))))})`,"sessions");
if(adminSec==="join")body=crudTable("طلبات الانضمام",DB.join,[["الاسم",r=>r.name],["الوظيفة",r=>r.job],["الحالة",r=>r.status]],null,"join");
if(adminSec==="support")body=crudTable("تذاكر الدعم",DB.support,[["الاسم",r=>r.name],["التواصل",r=>r.contact],["النوع",r=>r.category],["الرسالة",r=>r.text],["الحالة",r=>r.status]],null,"support")
+DB.support.filter(s=>s.status==="مفتوحة").map(s=>`<div class="panel">${esc(s.name)} <button class="btn green sm" onclick="setStatus('support','${esc(s.id)}','مغلقة')">إغلاق التذكرة</button></div>`).join("");
if(adminSec==="settings")body=`<div class="panel editor-form"><h2>الإعدادات العامة والنسخ الاحتياطي</h2>
<p class="muted">لتغيير اللوجو والألوان والنصوص الكاملة والوصف استخدم قسم <b>الهوية واللوجو والألوان</b>.</p>
<div class="card-actions">${isCloudAdmin()?`<button class="btn" onclick="seedCloudNow()">☁ رفع/تحديث البيانات الأولية في Firestore</button>`:""}<button class="btn green" onclick="exportBackup()">⬇ تصدير نسخة احتياطية (JSON)</button>
<label class="btn ghost" style="margin:0;cursor:pointer">⬆ استيراد نسخة احتياطية<input type="file" accept="application/json" style="display:none" onchange="importBackup(this)"></label>
<button class="btn red" onclick="localStorage.removeItem('frame_v1');localStorage.removeItem('noor_v1');location.reload()">إعادة ضبط المصنع (محلي)</button></div></div>`;
return `<div class="wrap"><h1>لوحة تحكم الأدمن</h1><div class="admin"><aside class="side">${secs.map(s=>`<button class="${adminSec===s[0]?"on":""}" onclick="adminSec='${s[0]}';render()">${s[1]}</button>`).join("")}</aside><div>${body}</div></div></div>`}
function teacherPanel(){if(!guard("teacher"))return `<div class="wrap"><div class="panel"><h1>لوحة تحكم المدرس</h1><p>الصفحة دي للمدرسين بس، وكل مدرس يشوف محتواه فقط.</p><button class="btn" onclick="demoLogin('teacher')">دخول مدرس تجريبي</button></div></div>`;
const me=teacher(session.id),myCourses=DB.courses.filter(c=>c.teacherId==me.id),myIds=myCourses.map(c=>c.id);
const myEnroll=DB.enrollments.filter(e=>myIds.includes(e.courseId));
const myStudents=[...new Set(myEnroll.map(e=>e.studentId))].map(student).filter(Boolean);
const myResults=DB.results.filter(r=>myIds.includes(r.courseId));
const secs=[["overview","نظرة عامة"],["courses","كورساتي"],["lessons","دروسي"],["students","طلابي"],["results","واجباتي وامتحاناتي"],["points","نقاط طلابي"],["forum","منتدى كورساتي"],["sessions","جلساتي المباشرة"],["profile","ملفي"]];
let body="";
if(teacherSec==="overview")body=overviewCards([["كورساتي",myCourses.length],["طلابي",myStudents.length],["اشتراكات",myEnroll.length],["نتائج",myResults.length]])+`<div class="panel"><h3>تبديل الأدوار للتجربة</h3><button class="btn sm" onclick="switchRole('admin')">ادخل كأدمن</button></div>`;
if(teacherSec==="courses")body=crudTable("كورساتي",myCourses,[["العنوان",r=>r.title],["الصف",r=>r.grade],["السعر",r=>r.price+" جنيه"],["الباقة",r=>r.pkg],["النوع",r=>r.mandatory?"إلزامي":"مرن"]],`addCourse('${esc(me.id)}')`,"courses");
if(teacherSec==="lessons")body=myCourses.map(c=>`<div class="panel"><b>${esc(c.title)}</b> <button class="btn green sm" onclick="addLesson('${esc(c.id)}')">+ درس</button>${(c.lessons||[]).map(l=>`<p>${esc(l.title)} — ${(l.parts||[]).join(" / ")}</p>`).join("")}</div>`).join("")||"<p>لا كورسات بعد.</p>";
if(teacherSec==="students")body=crudTable("طلابي المشتركين في كورساتي",myStudents,[["الاسم",r=>r.name],["الصف",r=>r.grade],["النقاط",r=>r.points||0]],null,null);
if(teacherSec==="results")body=crudTable("واجباتي وامتحاناتي ونتائجها",myResults,[["الطالب",r=>r.studentName||(student(r.studentId)||{}).name],["النوع",r=>r.type],["العنوان",r=>r.title],["النتيجة",r=>r.score==null?"قيد التصحيح":r.score+" / "+r.total]],null,null)
+myResults.filter(r=>r.score==null).map(r=>`<div class="panel">${esc(r.studentName||(student(r.studentId)||{}).name)} — ${esc(r.title)} <button class="btn sm" onclick="gradeResult('${esc(r.id)}')">تصحيح</button></div>`).join("");
if(teacherSec==="points")body=crudTable("نقاط طلابي",[...myStudents].sort((a,b)=>(b.points||0)-(a.points||0)),[["الطالب",r=>r.name],["النقاط",r=>r.points||0]],null,null);
if(teacherSec==="forum")body=crudTable("منتدى كورساتي",DB.forum.filter(f=>myIds.includes(f.courseId)),[["الكورس",r=>(course(r.courseId)||{}).title],["الكاتب",r=>r.author],["النص",r=>r.text],["الرد",r=>r.reply||"—"]],null,"forum");
if(teacherSec==="sessions")body=crudTable("جلساتي المباشرة",DB.sessions.filter(s=>myIds.includes(s.courseId)),[["العنوان",r=>r.title],["الكورس",r=>(course(r.courseId)||{}).title],["الموعد",r=>r.when]],`addSession(${esc(JSON.stringify(myIds.map(String)))})`,"sessions");
if(teacherSec==="profile")body=`<div class="panel modal-box"><h2>ملفي</h2><label>الاسم</label><input id="tpName" value="${esc(me.name)}"><label>المادة</label><input id="tpSub" value="${esc(me.subject)}"><label>نبذة</label><textarea id="tpBio">${esc(me.bio)}</textarea><br>
<button class="btn green" onclick="let t=teacher('${esc(me.id)}');t.name=document.getElementById('tpName').value;t.subject=document.getElementById('tpSub').value;t.bio=document.getElementById('tpBio').value;save();toast('تم حفظ الملف');render()">حفظ</button></div>`;
return `<div class="wrap"><h1>لوحة تحكم المدرس — ${esc(me.name)}</h1><p class="sub">صلاحياتك مقيدة بكورساتك وطلابك فقط.</p><div class="admin"><aside class="side">${secs.map(s=>`<button class="${teacherSec===s[0]?"on":""}" onclick="teacherSec='${s[0]}';render()">${s[1]}</button>`).join("")}</aside><div>${body}</div></div></div>`}
function footer(){const b=SITE().branding,m=SITE().menus;
return `<footer><div class="wrap foot-grid"><div><a class="logo" href="#" onclick="go('home');return false">${renderLogoMark(true)}<span class="logo-text">${esc(b.name)}<small>${esc(b.tagline)}</small></span></a><p>${esc(m.footerDesc||"")}</p><p>${esc(m.footerCopyright||"")}</p></div>
<div><h4>${esc(m.footerPagesTitle||"الصفحات")}</h4>${(m.footerPages||[]).map(l=>`<p>${navLinkHtml(l.label,l.target,l.url)}</p>`).join("")}</div>
<div><h4>${esc(m.footerSocialTitle||"تابعنا")}</h4>${(m.footerSocial||[]).map(s=>{const u=safeUrl(s.url);return `<p>${u?`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a>`:`<a href="#" onclick="toast('روابط السوشيال تجريبية');return false">${esc(s.label)}</a>`}</p>`}).join("")}</div></div></footer>`}
function render(){document.body.classList.toggle("dark",dark);applySiteTheme();
const pages={home:()=>home(),courses:()=>coursesPage(),teacher:()=>teacherPage(view.id),subject:()=>subjectPage(view.id),course:()=>coursePage(view.id),login:loginPage,register:registerPage,join:joinPage,student:studentPage,admin:adminPage,teacherPanel:teacherPanel};
$("#app").innerHTML=header()+(pages[view.name]||home)()+footer()}
$("#supportBtn").onclick=supportModal;
window.addEventListener("frame-fb-ready",()=>{syncPublicFromCloud()});
window.addEventListener("frame-auth-changed",async e=>{
  const d=e.detail||{};
  if(d.user&&d.profile){
    session={auth:"google",role:d.isAdmin?"admin":"student",id:d.user.uid,name:d.profile.name||d.user.displayName||"مستخدم",grade:d.profile.grade||"الثالث الثانوي",points:d.profile.points||0,email:d.user.email||""};
    await syncPublicFromCloud();
    await syncRoleFromCloud();
    if(view.name==="login"||view.name==="register")go(d.isAdmin?"admin":"student");
    else render();
  }else if(session&&session.auth==="google"){
    session=null;render();
  }
});
if(window.FRAME_FB&&window.FRAME_FB.ready)syncPublicFromCloud();
render();
