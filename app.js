const GRADES=["الأول الإعدادي","الثاني الإعدادي","الثالث الإعدادي","الأول الثانوي","الثاني الثانوي","الثالث الثانوي"];
const TRACKS={"الأول الإعدادي":["عام"],"الثاني الإعدادي":["عام"],"الثالث الإعدادي":["عام"],"الأول الثانوي":["عام"],"الثاني الثانوي":["علمي","أدبي"],"الثالث الثانوي":["علمي علوم","علمي رياضة","أدبي"]};
function seed(){return {
settings:{name:"فريم",tagline:"منصة متكاملة لنجاح الطالب",support:"support@example.com"},
teachers:[
{id:1,name:"أحمد الشاذلي",subject:"اللغة العربية",grades:["الثالث الثانوي","الثاني الثانوي"],tracks:["علمي علوم","أدبي","علمي","أدبي"],bio:"مدرس لغة عربية بخبرة 15 سنة في الثانوية العامة.",phone:"01000000002"},
{id:2,name:"سارة محمود",subject:"اللغة الإنجليزية",grades:["الثالث الثانوي","الأول الثانوي"],tracks:["علمي علوم","عام"],bio:"متخصصة في تأسيس الإنجليزي والترجمة.",phone:"01000000003"},
{id:3,name:"محمد سامي",subject:"الفيزياء",grades:["الثالث الثانوي","الثاني الثانوي"],tracks:["علمي علوم","علمي رياضة","علمي"],bio:"تبسيط الفيزياء بالتجارب والأمثلة.",phone:"01000000004"},
{id:4,name:"منى خالد",subject:"الكيمياء",grades:["الثالث الثانوي"],tracks:["علمي علوم"],bio:"كيمياء عضوية وغير عضوية بأسلوب عملي.",phone:"01000000005"},
{id:5,name:"كريم عادل",subject:"الرياضيات",grades:["الثالث الإعدادي","الثالث الثانوي"],tracks:["عام","علمي رياضة"],bio:"رياضيات من الأساس حتى التفوق.",phone:"01000000006"},
{id:6,name:"هبة حسن",subject:"الأحياء",grades:["الثالث الثانوي","الثاني الثانوي"],tracks:["علمي علوم","علمي"],bio:"أحياء بالخرائط الذهنية والرسومات.",phone:"01000000007"},
{id:7,name:"عمر فاروق",subject:"التاريخ",grades:["الثالث الثانوي"],tracks:["أدبي"],bio:"تاريخ مصر والعالم بربط الأحداث.",phone:"01000000008"},
{id:8,name:"نور الدين",subject:"البرمجة",grades:["الأول الثانوي","الثاني الثانوي"],tracks:["عام","علمي"],bio:"برمجة وذكاء اصطناعي للمبتدئين.",phone:"01000000009"}],
subjects:["اللغة العربية","اللغة الإنجليزية","الفيزياء","الكيمياء","الأحياء","الرياضيات","التاريخ","الجغرافيا","الفلسفة","الألماني","الفرنسي","البرمجة"].map((n,i)=>({id:i+1,name:n,grade:GRADES[i%6]})),
courses:[],students:[
{id:1,name:"طالب تجريبي",phone:"01000000001",grade:"الثالث الثانوي",status:"مفعّل",points:320},
{id:2,name:"ليلى أحمد",phone:"01011111111",grade:"الثالث الثانوي",status:"مفعّل",points:410},
{id:3,name:"يوسف محمد",phone:"01022222222",grade:"الثاني الثانوي",status:"قيد المراجعة",points:90}],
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
    showDarkToggle:false,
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
    footerCopyright:"© 2026 فريم",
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
const preview=["localhost","127.0.0.1"].includes(location.hostname)&&new URLSearchParams(location.search).get("preview")==="interactive";
let DB;
const PUB_CACHE_KEY="frame_pub_cache_v1";
const PUB_CACHE_TTL=24*60*60*1000;
function readPublicCache(){
  if(preview)return null;
  try{
    const raw=localStorage.getItem(PUB_CACHE_KEY);if(!raw)return null;
    const obj=JSON.parse(raw);
    if(!obj||typeof obj!=="object"||Date.now()-(Number(obj.ts)||0)>PUB_CACHE_TTL)return null;
    return obj;
  }catch{return null}
}
function writePublicCache(){
  if(preview)return;
  try{
    const payload=JSON.stringify({ts:Date.now(),site:DB.site,teachers:DB.teachers,subjects:DB.subjects,courses:DB.courses});
    if(payload.length<=450000)localStorage.setItem(PUB_CACHE_KEY,payload);
  }catch{}
}
let cachedBootHasData=false;
if(preview){
try{DB=JSON.parse(localStorage.getItem("frame_v1")||localStorage.getItem("noor_v1"))||null}catch(e){DB=null}
if(DB&&DB.settings&&!DB.site)DB.settings.name="فريم";
if(!DB||!DB.courses||!DB.courses.length){DB=mkCourses(seed());ensureSite(DB);save()}else{ensureSite(DB);save()}
}else{
  const cached=readPublicCache();
  DB=ensureSite({
    site:cached?.site||undefined,
    teachers:Array.isArray(cached?.teachers)?cached.teachers:[],
    students:[],
    subjects:Array.isArray(cached?.subjects)?cached.subjects:[],
    courses:Array.isArray(cached?.courses)?cached.courses:[],
    results:[],forum:[],sessions:[],assessments:[],support:[],join:[],enrollments:[],leaderboard:[],requests:[],teacherChanges:[]
  });
  cachedBootHasData=Boolean(cached&&(DB.teachers.length||DB.courses.length||DB.subjects.length));
}
function isCloudReady(){return Boolean(window.FRAME_FB&&window.FRAME_FB.ready)}
function isCloudUser(){return Boolean(session&&session.auth==="google"&&window.FRAME_FB&&window.FRAME_FB.user)}
function isCloudAdmin(){return Boolean(session&&session.auth==="google"&&window.FRAME_FB&&window.FRAME_FB.isAdmin)}
function hasPermission(permission){return isCloudAdmin()||Boolean(session&&session.auth==="google"&&window.FRAME_FB?.hasPermission?.(permission))}
let fbImportPromise=null;
const AUTH_HINT_KEY="frame_auth_hint";
function ensureCloudReady(){
  if(preview)return Promise.resolve(false);
  if(isCloudReady())return Promise.resolve(true);
  if(!fbImportPromise){
    if(!window.__FRAME_CFG_PROMISE){
      window.__FRAME_CFG_PROMISE=fetch("/firebase-applet-config.json").then(r=>{
        if(!r.ok)throw new Error("Missing firebase-applet-config.json");
        return r.json();
      }).catch(()=>{window.__FRAME_CFG_PROMISE=null;return null});
    }
    fbImportPromise=new Promise((resolve)=>{
      const done=()=>resolve(isCloudReady());
      window.addEventListener("frame-fb-ready",done,{once:true});
      import("./firebase-client.js?v=20270102a").catch(()=>{
        fbImportPromise=null;
        if(!cloudState.loaded){cloudState.failed=true;render()}
        resolve(false);
      });
    });
  }
  return fbImportPromise;
}
function hasSavedFirebaseAuth(){
  try{
    if(localStorage.getItem(AUTH_HINT_KEY)==="1")return true;
    for(let i=0;i<localStorage.length;i++){
      if(String(localStorage.key(i)||"").startsWith("firebase:authUser:"))return true;
    }
  }catch{}
  return false;
}
function coverTone(id){const s=String(id??"");let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;const m=Math.abs(h)%4;return m==1?"":m==2?"g":m==3?"p":"o"}
function save(){if(!preview)return false;try{localStorage.setItem("frame_v1",JSON.stringify(DB));return true}catch(e){toast("المساحة التخزينية في المتصفح ممتلئة — جرّب صورة أصغر");return false}}
function saveSite(silent){
  const ok=preview?save():isCloudAdmin();
  if(isCloudAdmin()){
    window.FRAME_FB.saveSiteConfig(DB.site).then(()=>{if(!silent)toast("تم الحفظ في قاعدة البيانات")}).catch(()=>toast("تعذّر الحفظ في قاعدة البيانات"));
  }
  return ok;
}
let session=preview&&JSON.parse(localStorage.getItem("frame_session")||localStorage.getItem("noor_session")||"null");
if(session&&session.auth==="google")session=null;
let view={name:"home"},filters={grade:"",track:"",sgrade:"الثالث الثانوي",cgrade:"",cq:""},adminSec="overview",adminTeacherFilter="",selectedAdminTeacherId="",teacherSec="overview",teacherCourseFilter="",teacherStudentSearch="",tcReviewFilter="pending",tcReviewSearch="",courseTab="about",builderSub="widgets",authTab="login",payFilter="pending_verification",paySearch="",dark=false,cloudState={loaded:cachedBootHasData,hasCloudData:cachedBootHasData};
let paymentSettingsState=null,paymentSettingsLoaded=false,checkoutState={courseId:null,method:null,file:null,previewUrl:"",submitting:false};
const DEFAULT_PAY_SETTINGS={instapayEnabled:false,instapayIpa:"",instapayPhone:"",walletEnabled:false,walletNumbers:[],fawryEnabled:false,fawryCodeOrPhone:"",fawryInstructions:""};
const PAY_WALLET_PRESETS=["فودافون كاش","اتصالات كاش","أورنج كاش","وي باي","محفظة بنكية"];
const PAY_METHOD_META={instapay:{label:"InstaPay",cls:"pm-instapay"},wallet:{label:"محفظة إلكترونية",cls:"pm-wallet"},fawry:{label:"فوري",cls:"pm-fawry"}};
const PAY_STATUS_META={pending_verification:{label:"قيد المراجعة",cls:"ps-pending"},paid:{label:"تم الاشتراك",cls:"ps-paid"},rejected:{label:"مرفوض",cls:"ps-rejected"}};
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
function toast(m){const t=$("#toast");if(!t)return;t.textContent=m;t.style.display="block";clearTimeout(t._timer);t._timer=setTimeout(()=>t.style.display="none",3200)}
function go(name,id){
  if(!preview&&["login","register","admin","teacherPanel","student","join"].includes(name))ensureCloudReady();
  if(name==="home")resetCatalog();
  if(name==="course")courseTab="about";
  view={name,id};window.scrollTo(0,0);render()
}
function setSession(s){if(!preview)return;session=s;localStorage.setItem("frame_session",JSON.stringify(s));render()}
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
  if(sb){const lbl=b.supportBtnText||"تواصل مع الدعم";sb.setAttribute("aria-label",lbl);sb.setAttribute("title",lbl);sb.innerHTML=`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`;sb.style.display=b.showSupportBtn===false?"none":""}
}
function renderLogoMark(forFooter){
  const b=SITE().branding,src=safeLogoSrc(b.logo);
  if(forFooter&&!b.footerUseLogo)return `<span class="logo-mark">${esc(b.footerEmoji||"📚")}</span>`;
  if(src)return `<span class="logo-mark header-logo-mark ${b.logoShape==="rounded"?"shape-rounded":""}"><img src="${esc(src)}" alt="${esc(b.name)}" decoding="async" fetchpriority="high"></span>`;
  return `<span class="logo-mark">${esc(b.footerEmoji||"📚")}</span>`;
}
function header(){const u=session,b=SITE().branding,ann=b.announcement||{},hLinks=(SITE().menus.header||[]).filter(l=>l.enabled!==false);
const annBar=ann.enabled&&ann.text?`<div class="ann-bar" style="background:${safeHex(ann.bg,"#0b2547")};color:${safeHex(ann.color,"#ffffff")}"><span>${esc(ann.text)}</span>${ann.target==="url"&&safeUrl(ann.url)?` <a href="${esc(safeUrl(ann.url))}" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline">اعرف المزيد</a>`:ann.target&&ann.target!=="none"?` <a href="#" onclick="${ann.target==="support"?"supportModal()":`go('${esc(ann.target)}')`};return false" style="color:inherit;text-decoration:underline">اعرف المزيد</a>`:""}</div>`:"";
return `${annBar}<header><div class="hbar"><a class="logo" href="#" onclick="go('home');return false">${renderLogoMark(false)}<span class="logo-text">${esc(b.name)}<small>${esc(b.tagline)}</small></span></a><button class="menu-toggle" aria-label="القائمة" aria-expanded="false" onclick="toggleMenu()"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
${b.showSearchBtn!==false?`<button class="search-pill" type="button" aria-label="${esc(b.searchBtnText||"بحث")}" title="${esc(b.searchBtnText||"ابحث في الموقع")}" onclick="searchModal()"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button>`:""}
${hLinks.length?`<nav class="hnav">${hLinks.map(l=>navLinkHtml(l.label,l.target,l.url,"hnav-link")).join("")}<button onclick="openCatalog(true)">المفضلة</button></nav>`:`<nav class="hnav"><button onclick="go('home')">الرئيسية</button><button onclick="openCatalog()">الكورسات</button><button onclick="go('join')">انضم كمدرس</button><button onclick="openCatalog(true)">المفضلة</button></nav>`}
<div class="sp"></div>
${renderPwaInstallBtn("header")}
${u?`<span class="hello">أهلًا، ${esc(u.name)} (${u.role==="admin"?"أدمن":u.role==="teacher"?"مدرس":"طالب"})</span>
${u.role==="admin"?`<button class="btn green sm admin-hdr-btn" aria-label="لوحة تحكم الأدمن" title="لوحة تحكم الأدمن" onclick="go('admin')"><svg class="admin-gear-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 .99-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51.99H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg><span class="admin-btn-label">لوحة تحكم الأدمن</span></button>`:""}
${u.role==="teacher"?`<button class="btn green sm" onclick="go('teacherPanel')">لوحة تحكم المدرس</button>`:""}
${u.role==="student"?`${renderStudentNotifBell()}<button class="btn green sm" onclick="go('student')">حسابي</button>`:""}
<button class="btn darkb sm" onclick="logout()">خروج</button>`
:`<button class="btn darkb sm signin" onclick="go('login')">${esc(b.loginBtnText||"تسجيل الدخول")}</button><button class="btn green sm" onclick="go('register')">${esc(b.registerBtnText||"حساب جديد")}</button>
`}
</div></header>`}
function authErrorMessage(e){
  const code=String((e&&e.code)||"");
  const msg=String((e&&e.message)||"");
  if(code==="auth/email-already-in-use"||msg.includes("email-already-in-use"))return "هذا البريد الإلكتروني مسجّل بالفعل — جرّب تسجيل الدخول";
  if(code==="auth/invalid-credential"||code==="auth/wrong-password"||code==="auth/user-not-found"||msg.includes("invalid-credential"))return "البريد الإلكتروني أو كلمة المرور غير صحيحة";
  if(code==="auth/weak-password"||msg.includes("weak-password"))return "كلمة المرور ضعيفة — استخدم 6 أحرف على الأقل";
  if(code==="auth/invalid-email"||msg.includes("invalid-email"))return "صيغة البريد الإلكتروني غير صحيحة";
  if(code==="auth/too-many-requests"||msg.includes("too-many-requests"))return "محاولات كثيرة متتالية — انتظر قليلًا ثم أعد المحاولة";
  if(code==="auth/popup-blocked"||msg.includes("popup-blocked"))return "المتصفح منع نافذة جوجل. اسمح بالنوافذ المنبثقة لهذا الموقع ثم أعد المحاولة";
  if(code==="auth/unauthorized-domain"||msg.includes("unauthorized-domain"))return "هذا النطاق غير مضاف في Authorized domains داخل Firebase Authentication";
  if(code==="auth/operation-not-allowed"||msg.includes("operation-not-allowed"))return "فعّل طريقة تسجيل الدخول (Email/Password أو Google) من Firebase Console ← Authentication ← Sign-in method";
  if(code==="auth/network-request-failed"||msg.includes("network-request-failed"))return "تعذّر الاتصال بخدمة الحسابات. تحقق من الإنترنت وأعد المحاولة";
  return "";
}
async function googleSignIn(){
  if(!isCloudReady()){
    toast("جاري تجهيز خدمة الحسابات…");
    const ok=await ensureCloudReady();
    if(!ok){toast("تعذّر تحميل خدمة الحسابات، حاول مرة أخرى");return}
  }
  try{
    await window.FRAME_FB.signInWithGoogle();
    toast("تم تسجيل الدخول بحساب جوجل");
  }catch(e){
    const code=String((e&&e.code)||"");
    const msg=String((e&&e.message)||"");
    if(code==="auth/popup-closed-by-user"||code==="auth/cancelled-popup-request"||msg.includes("popup-closed-by-user")||msg.includes("cancelled-popup-request"))return;
    const friendly=authErrorMessage(e);
    if(friendly){toast(friendly);return}
    console.error("Google Sign-In failed:",code,msg);
    toast("تعذّر تسجيل الدخول بجوجل"+(code?" ("+code+")":""));
  }
}
async function submitEmailLogin(form){
  const email=form.elements.email.value.trim();
  const password=form.elements.password.value;
  const st=form.querySelector(".auth-status");
  if(!email||!password){if(st){st.className="auth-status";st.textContent="أدخل البريد الإلكتروني وكلمة المرور"}return}
  const btn=form.querySelector("button[type=submit]");if(btn)btn.disabled=true;
  if(st){st.className="auth-status ok";st.textContent="جاري تسجيل الدخول…"}
  try{
    if(!isCloudReady()){const ok=await ensureCloudReady();if(!ok)throw new Error("تعذّر الاتصال بالخدمة")}
    await window.FRAME_FB.signInWithEmail(email,password);
    toast("تم تسجيل الدخول بنجاح");
  }catch(e){
    const msg=authErrorMessage(e)||"تعذّر تسجيل الدخول. تحقق من البيانات وحاول مرة أخرى.";
    if(st){st.className="auth-status";st.textContent=msg}else toast(msg);
  }finally{if(btn)btn.disabled=false}
}
async function submitEmailRegister(form){
  const name=form.elements.name.value.trim();
  const email=form.elements.email.value.trim();
  const phone=form.elements.phone.value.trim();
  const grade=form.elements.grade.value;
  const password=form.elements.password.value;
  const st=form.querySelector(".auth-status");
  if(name.length<3){if(st){st.className="auth-status";st.textContent="اكتب الاسم بالكامل (3 أحرف على الأقل)"}return}
  if(!email||!email.includes("@")){if(st){st.className="auth-status";st.textContent="أدخل بريدًا إلكترونيًا صحيحًا"}return}
  if(!phone||phone.length<8){if(st){st.className="auth-status";st.textContent="أدخل رقم موبايل صحيح"}return}
  if(password.length<6){if(st){st.className="auth-status";st.textContent="كلمة المرور يجب أن تكون 6 أحرف على الأقل"}return}
  const btn=form.querySelector("button[type=submit]");if(btn)btn.disabled=true;
  if(st){st.className="auth-status ok";st.textContent="جاري إنشاء الحساب…"}
  try{
    if(!isCloudReady()){const ok=await ensureCloudReady();if(!ok)throw new Error("تعذّر الاتصال بالخدمة")}
    await window.FRAME_FB.registerWithEmail({email,password,name,phone,grade});
    toast("تم إنشاء حسابك! تحقق من بريدك الإلكتروني لتفعيل الحساب");
  }catch(e){
    const msg=authErrorMessage(e)||"تعذّر إنشاء الحساب. تأكد من تفعيل Email/Password في Firebase.";
    if(st){st.className="auth-status";st.textContent=msg}else toast(msg);
  }finally{if(btn)btn.disabled=false}
}
async function forgotPasswordAction(form){
  const email=form.elements.email.value.trim();
  const st=form.querySelector(".auth-status");
  if(!email||!email.includes("@")){if(st){st.className="auth-status";st.textContent="اكتب بريدك الإلكتروني أولاً ثم اضغط نسيت كلمة المرور"}return}
  try{
    if(!isCloudReady()){const ok=await ensureCloudReady();if(!ok)throw new Error("تعذّر الاتصال بالخدمة")}
    await window.FRAME_FB.resetPasswordByEmail(email);
    if(st){st.className="auth-status ok";st.textContent="تم إرسال رابط استرجاع كلمة المرور إلى بريدك الإلكتروني"}
  }catch(e){
    const msg=authErrorMessage(e)||"تعذّر إرسال رابط الاسترجاع";
    if(st){st.className="auth-status";st.textContent=msg}else toast(msg);
  }
}
async function resendVerifyAction(){
  try{await window.FRAME_FB.resendVerificationEmail();toast("تم إرسال رابط التفعيل إلى بريدك الإلكتروني")}
  catch(e){toast(authErrorMessage(e)||"انتظر دقيقة قبل إعادة الإرسال")}
}
async function checkVerifiedAction(){
  try{
    const ok=await window.FRAME_FB.refreshAuthUser();
    if(ok)toast("تم تفعيل حسابك بنجاح!");
    else toast("لم يتم التفعيل بعد — افتح الرابط المرسل في بريدك الإلكتروني أولاً");
  }catch{toast("تعذّر تحديث حالة الحساب")}
}
async function logout(){
  try{localStorage.removeItem(AUTH_HINT_KEY)}catch{}
  paymentSettingsLoaded=false;paymentSettingsState=null;
  if(session&&session.auth==="google"&&window.FRAME_FB){
    try{await window.FRAME_FB.signOutGoogle()}catch(e){}
  }
  session=null;if(!preview)clearPrivateData();localStorage.removeItem("frame_session");go("home");
}
function demoLogin(role){if(!preview)return;if(role==="admin")setSession({role:"admin",name:"الأدمن"});else{const t=DB.teachers[0];setSession({role:"teacher",id:t.id,name:t.name})}toast("تم الدخول التجريبي");go(role==="admin"?"admin":"teacherPanel")}
function switchRole(role){demoLogin(role)}
let secondaryLoaded=false;
async function loadSecondaryPublicIfNeeded(force=false){
  if(!isCloudReady()||!window.FRAME_FB.loadSecondaryPublicData)return;
  if(secondaryLoaded&&!force)return;
  secondaryLoaded=true;
  try{
    const sec=await window.FRAME_FB.loadSecondaryPublicData();
    if(!sec)return;
    if(Array.isArray(sec.sessions))DB.sessions=sec.sessions;
    if(Array.isArray(sec.forum))DB.forum=sec.forum;
    if(Array.isArray(sec.assessments))DB.assessments=sec.assessments;
    if(Array.isArray(sec.leaderboard))DB.leaderboard=sec.leaderboard;
    if(["course","student","admin","teacherPanel"].includes(view.name))render();
  }catch{}
}
async function syncPublicFromCloud(includeSecondary=false){
  if(!isCloudReady())return;
  try{
    const data=await window.FRAME_FB.loadPublicData();
    if(!data)return;
    cloudState.loaded=true;cloudState.failed=false;
    if(data.site){
      DB.site=data.site;
      ensureSite(DB);
      cloudState.hasCloudData=true;
      cloudState.hasSiteConfig=true;
    }
    if(!preview||data.teachers.length||data.courses.length||data.subjects.length){
      DB.teachers=data.teachers;
      DB.subjects=data.subjects;
      DB.courses=data.courses;
      if(Array.isArray(data.sessions))DB.sessions=data.sessions;
      if(Array.isArray(data.forum))DB.forum=data.forum;
      cloudState.hasCloudData=true;
    }
    if(Array.isArray(data.leaderboard))DB.leaderboard=data.leaderboard;
    writePublicCache();
    render();
    if(session?.role==="teacher"&&isCloudUser()){
      const info=getLoggedInTeacherProfile();
      const tIds=info.profile?DB.courses.filter(c=>String(c.teacherId)===String(info.profile.id)).map(c=>String(c.id)):[];
      if(tIds.length&&lastTeacherEnrollSync!==tIds.join(","))syncRoleFromCloud();
    }
    if(includeSecondary)loadSecondaryPublicIfNeeded(true);
    else setTimeout(()=>loadSecondaryPublicIfNeeded(false),300);
  }catch(e){
    cloudState.failed=true;
    cloudState.errorCode=(e&&e.code)||"";
    cloudState.offline=cloudState.errorCode==="unavailable";
    render();
    console.warn("Cloud public load failed:",e&&e.message?e.message:e);
  }
}
let lastTeacherEnrollSync="";
function getLoggedInTeacherProfile(){
  if(!session)return {profile:null,isLinked:false};
  const sid=String(session.id||"");
  const sname=String(session.name||"").trim();
  let matched=(DB.teachers||[]).find(t=>t.userId&&String(t.userId)===sid);
  if(!matched)matched=teacher(sid);
  if(!matched&&sname)matched=(DB.teachers||[]).find(t=>String(t.name||"").trim()===sname);
  return {profile:matched||null,isLinked:Boolean(matched)};
}
async function syncRoleFromCloud(){
  if(!isCloudUser())return;
  try{
    let teacherCourseIds=[];
    if(session?.role==="teacher"){
      const info=getLoggedInTeacherProfile();
      if(info.profile){
        teacherCourseIds=(DB.courses||[]).filter(c=>String(c.teacherId)===String(info.profile.id)).map(c=>String(c.id));
        lastTeacherEnrollSync=teacherCourseIds.join(",");
      }
    }
    const r=await window.FRAME_FB.loadRoleData({teacherCourseIds});
    const prevNotifs=session?.role==="student"?new Set(getUnreadStudentNotifications().map(n=>n.id)):new Set();
    DB.requests=r.requests||[];
    if(r.requestsUnavailable)toast("تعذّر تحميل طلبات التفعيل. راجع قواعد Firebase");
    if(Array.isArray(r.enrollments))DB.enrollments=r.enrollments;
    if(Array.isArray(r.results))DB.results=r.results;
    if(Array.isArray(r.teacherChanges))DB.teacherChanges=r.teacherChanges;
    if(isCloudAdmin()){
      DB.members=r.users.map(u=>({...u,phone:u.phone||"—",permissions:Array.isArray(u.permissions)?u.permissions:[]}));
      DB.students=DB.members;
      DB.support=r.support;
      DB.join=r.join;
    }else{
      DB.support=r.support;
      DB.join=r.join;
    }
    render();
    if(session?.role==="student")notifyNewStudentEnrollments(prevNotifs);
  }catch(e){
    toast("تعذّر تحميل بيانات الحساب. حاول مرة أخرى");
    console.error("Cloud role load failed:",e);
  }
}
function isStudentEnrolled(studentId,courseId){
  const sid=String(studentId||""),cid=String(courseId||"");
  if(!sid||!cid)return false;
  return (DB.enrollments||[]).some(e=>String(e.studentId)===sid&&String(e.courseId)===cid);
}
function notifSeenKey(uid){return "frame_seen_notifs_"+String(uid||"anon")}
function getSeenNotifSet(){
  if(!session?.id)return new Set();
  try{const arr=JSON.parse(localStorage.getItem(notifSeenKey(session.id))||"[]");return new Set(Array.isArray(arr)?arr:[])}catch{return new Set()}
}
function saveSeenNotifSet(set){
  if(!session?.id)return;
  try{localStorage.setItem(notifSeenKey(session.id),JSON.stringify([...set].slice(-200)))}catch{}
}
function buildStudentNotifications(){
  if(!session||session.role!=="student")return [];
  const sid=String(session.id);
  const seen=getSeenNotifSet();
  const list=[];
  const enrolledCourseIds=new Set();
  (DB.enrollments||[]).forEach(e=>{
    if(String(e.studentId)!==sid)return;
    const cid=String(e.courseId||"");
    if(!cid||enrolledCourseIds.has(cid))return;
    enrolledCourseIds.add(cid);
    const cObj=course(cid);
    const title=cObj?.title||"الكورس";
    const req=(DB.requests||[]).find(r=>String(r.studentId)===sid&&String(r.courseId)===cid&&(r.paymentStatus==="paid"||r.paymentStatus==="approved"));
    const id="enroll_"+cid;
    const ts=e.createdAt||req?.reviewedAt||req?.createdAt||null;
    list.push({
      id,
      kind:"enrolled",
      courseId:cid,
      title:`تم الاشتراك في كورس «${title}»`,
      text:req?"تم تأكيد الدفع وتفعيل الكورس في حسابك. يمكنك البدء في المشاهدة الآن.":"تم تفعيل الكورس في حسابك بنجاح. يمكنك الدخول إلى الدروس الآن.",
      dateStr:formatPayDate(ts),
      unread:!seen.has(id)
    });
  });
  (DB.requests||[]).forEach(r=>{
    if(String(r.studentId)!==sid)return;
    const cid=String(r.courseId||"");
    const cObj=course(cid);
    const title=cObj?.title||"الكورس";
    const st=r.paymentStatus||"pending_verification";
    if((st==="paid"||st==="approved")&&!enrolledCourseIds.has(cid)){
      const id="paid_"+cid;
      list.push({
        id,
        kind:"enrolled",
        courseId:cid,
        title:`تم تأكيد دفع كورس «${title}»`,
        text:"تم قبول طلب الدفع الخاص بك وتفعيل الاشتراك في الكورس.",
        dateStr:formatPayDate(r.reviewedAt||r.createdAt),
        unread:!seen.has(id)
      });
    }else if(st==="rejected"){
      const id="rej_"+String(r.id)+"_"+String(r.reviewedAt?.seconds||r.reviewedAt||"");
      list.push({
        id,
        kind:"rejected",
        courseId:cid,
        title:`تم رفض طلب الاشتراك في كورس «${title}»`,
        text:r.reviewNote?`السبب: ${r.reviewNote}`:"يرجى مراجعة بيانات التحويل وإعادة إرسال إثبات الدفع.",
        dateStr:formatPayDate(r.reviewedAt||r.updatedAt||r.createdAt),
        unread:!seen.has(id)
      });
    }
  });
  return list;
}
function getUnreadStudentNotifications(){
  return buildStudentNotifications().filter(n=>n.unread);
}
function notifyNewStudentEnrollments(prevUnreadIds){
  const unread=getUnreadStudentNotifications();
  const fresh=unread.filter(n=>!prevUnreadIds||!prevUnreadIds.has(n.id));
  if(!fresh.length)return;
  const first=fresh[0];
  if(first.kind==="enrolled")toast(`🎉 ${first.title}`);
  else toast(`⚠ ${first.title}`);
}
function markNotificationRead(id,openCourseId=""){
  const seen=getSeenNotifSet();
  if(id)seen.add(String(id));
  saveSeenNotifSet(seen);
  if(openCourseId){closeModal();go("course",openCourseId);return}
  render();
}
function markAllNotificationsRead(){
  const seen=getSeenNotifSet();
  buildStudentNotifications().forEach(n=>seen.add(n.id));
  saveSeenNotifSet(seen);
  render();
}
function renderStudentNotifBell(){
  if(!session||session.role!=="student")return "";
  const unreadCnt=getUnreadStudentNotifications().length;
  return `<button type="button" class="btn ghost sm notif-bell-btn" aria-label="الإشعارات" title="الإشعارات" onclick="openNotificationsModal()">
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
    ${unreadCnt?`<span class="notif-dot">${unreadCnt>9?"9+":unreadCnt}</span>`:""}
  </button>`;
}
function openNotificationsModal(){
  const list=buildStudentNotifications();
  const unreadCnt=list.filter(n=>n.unread).length;
  modal(`<div class="pay-card">
    <div class="sec-head" style="margin-bottom:8px">
      <h3>الإشعارات ${unreadCnt?`<span class="badge red">${unreadCnt} جديد</span>`:""}</h3>
      ${unreadCnt?`<button type="button" class="btn ghost sm" onclick="markAllNotificationsRead();openNotificationsModal()">تحديد الكل كمقروء</button>`:""}
    </div>
    ${list.length?list.map(n=>`<div class="lesson ${n.unread?"notif-item-unread":""}" style="margin-bottom:8px">
      <div style="width:100%">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px">
          <b>${n.kind==="enrolled"?"🎉 ":"⚠ "}${esc(n.title)}</b>
          ${n.dateStr?`<small class="muted">${esc(n.dateStr)}</small>`:""}
        </div>
        <p style="margin:4px 0 8px;font-size:13px">${esc(n.text)}</p>
        <div class="card-actions" style="gap:6px">
          ${n.kind==="enrolled"&&n.courseId?`<button type="button" class="btn green sm" onclick="markNotificationRead('${esc(n.id)}','${esc(n.courseId)}')">افتح الكورس ←</button>`:""}
          ${n.kind==="rejected"&&n.courseId&&course(n.courseId)?`<button type="button" class="btn sm" onclick="markNotificationRead('${esc(n.id)}');requestAccess(course('${esc(n.courseId)}'))">إعادة إرسال الإثبات</button>`:""}
          ${n.unread?`<button type="button" class="btn ghost sm" onclick="markNotificationRead('${esc(n.id)}');openNotificationsModal()">تمت القراءة</button>`:""}
        </div>
      </div>
    </div>`).join(""):`<p class="muted" style="text-align:center;padding:16px">لا توجد إشعارات حالياً.</p>`}
    <div class="card-actions" style="margin-top:10px">
      <button type="button" class="btn ghost" onclick="closeModal()">إغلاق</button>
    </div>
  </div>`);
}
let studentLiveActiveFor="";
function startStudentLiveSync(){
  if(preview||!isCloudUser()||!window.FRAME_FB?.subscribeStudentUpdates)return;
  if(session?.role!=="student")return;
  if(studentLiveActiveFor===session.id)return;
  studentLiveActiveFor=session.id;
  window.FRAME_FB.subscribeStudentUpdates(({enrollments,requests})=>{
    const prevUnread=new Set(getUnreadStudentNotifications().map(n=>n.id));
    if(Array.isArray(enrollments))DB.enrollments=enrollments;
    if(Array.isArray(requests))DB.requests=requests;
    render();
    notifyNewStudentEnrollments(prevUnread);
  });
}
async function seedCloudNow(){
  if(!isCloudAdmin()){toast("سجّل دخولك بحساب الأدمن أولاً");return}
  const btn=$("#seedBtn");if(btn){btn.disabled=true;btn.textContent="جاري تعبئة المحتوى…"}
  try{
    const sample=mkCourses(seed());
    sample.site=DB.site||defaultSite();
    sample.sessions.push(
      {id:2,courseId:3,title:"مراجعة مباشرة: قانون أوم والدوائر",when:"السبت 8 مساءً"},
      {id:3,courseId:12,title:"حل مسائل التفاضل والتكامل",when:"الإثنين 6 مساءً"}
    );
    sample.forum.push(
      {id:2,courseId:3,author:"يوسف محمد",text:"ما الفرق بين التوالي والتوازي في المقاومات؟",reply:"محمد سامي: في التوالي التيار ثابت وفي التوازي فرق الجهد ثابت."},
      {id:3,courseId:4,author:"سارة علي",text:"هل التسمية بنظام IUPAC مطلوبة كاملة؟",reply:"منى خالد: نعم، وهي من أهم أسئلة الامتحان."}
    );
    const added=await window.FRAME_FB.seedInitialData(sample,{
      hasSite:Boolean(cloudState.hasSiteConfig),
      teachers:DB.teachers.map(x=>x.id),
      subjects:DB.subjects.map(x=>x.id),
      courses:DB.courses.map(x=>x.id),
      sessions:DB.sessions.map(x=>x.id),
      forum:DB.forum.map(x=>x.id),
    });
    await syncPublicFromCloud(true);
    toast(added>0?"تم إضافة المحتوى التجريبي للموقع بنجاح":"المحتوى التجريبي مضاف بالفعل");
  }catch(e){
    console.error("Seed failed:",e);
    toast("تعذّر تعبئة المحتوى التجريبي");
  }finally{
    const b=$("#seedBtn");if(b){b.disabled=false;b.textContent="تعبئة محتوى تجريبي"}
  }
}
const subjectSymbols = new Map([
  ["اللغة العربية", '<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/><path stroke="var(--detail)" d="M5 9l4 1m6 0 4-1m-14 4 4 1m6 0 4-1"/>'],
  ["اللغة الإنجليزية", '<path d="M2 19 7 5l5 14M4 14h6"/><path stroke="var(--detail)" d="M21 19v-9m0 4.5a3.5 4.5 0 1 0-7 0 3.5 4.5 0 1 0 7 0"/>'],
  ["الفيزياء", '<ellipse cx="12" cy="12" rx="11" ry="4"/><ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(-60 12 12)"/><circle cx="12" cy="12" r="1.6" fill="var(--detail)" stroke="none"/>'],
  ["الكيمياء", '<path d="M8 2h8M9 2v8L3 19q-1 3 2 3h14q3 0 2-3l-6-9V2"/><path stroke="var(--detail)" d="M7 15q3-2 5 0t5 0M10 18h.1m3 1h.1"/>'],
  ["الأحياء", '<path d="M5 2c0 12 14 8 14 20M19 2C19 14 5 10 5 22"/><path stroke="var(--detail)" d="M6 4h12M8 8h8M8 16h8M6 20h12"/>'],
  ["الرياضيات", '<path d="M3 6h7M6.5 2.5v7M14 6h7M3 14l7 7m0-7-7 7"/><path stroke="var(--detail)" d="M14 16h7m-7 4h7"/>'],
  ["التاريخ", '<path d="M2 9l10-6 10 6H2Zm1 12h18M5 12v6m5-6v6m4-6v6m5-6v6"/><circle cx="12" cy="6.5" r=".6" stroke="var(--detail)"/>'],
  ["الجغرافيا", '<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path stroke="var(--detail)" d="M3 8h18M3 16h18"/>'],
  ["الفلسفة", '<path d="M9 18c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 22h4"/><path stroke="var(--detail)" d="M10 8a2 2 0 1 1 3 2l-1 1m0 3h.01"/>'],
  ["الألماني", '<path d="M3 5h3q5 0 5 7t-5 7H3ZM21 5h-6v14h6"/><path stroke="var(--detail)" d="M15 12h5"/>'],
  ["الفرنسي", '<path d="M3 19V5h7M14 19V5h4a3.5 3.5 0 0 1 0 7h-4l7 7"/><path stroke="var(--detail)" d="M3 12h6"/>'],
  ["البرمجة", '<path d="m7 6-5 6 5 6m10-12 5 6-5 6"/><path stroke="var(--detail)" d="M14 3 10 21"/>']
]);
function subjectIcon(name){
  const symbol=subjectSymbols.get(String(name).trim()) || '<path d="M2 9l10-5 10 5-10 5ZM6 12v5q6 5 12 0v-5m4-3v8"/>';
  return `<svg class="subject-symbol" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${symbol}</svg>`;
}
const defaultStorageBucket="frame-edu-42b9d.firebasestorage.app";
function storageBaseUrl(){const b=(window.FRAME_FB&&window.FRAME_FB.storageBucket)||defaultStorageBucket;return `https://firebasestorage.googleapis.com/v0/b/${b}/o/`; }
function isYoutubeThumbUrl(src){
  return typeof src==="string" && /^https:\/\/(i\.ytimg\.com|img\.youtube\.com)\/vi\/[\w-]{11}\/(maxresdefault|sddefault|hqdefault|mqdefault)\.jpg$/.test(src);
}
function mediaImage(src){
  return typeof src==="string" && ((src.startsWith(storageBaseUrl()+"images%2F") || src.startsWith("https://res.cloudinary.com/p62r4twp/image/upload/")) || isYoutubeThumbUrl(src) || src.startsWith("data:image/jpeg;base64,"));
}
function coverArt(c){
  return mediaImage(c.coverImage)?`<img class="course-art" alt="" src="${esc(c.coverImage)}" loading="lazy" decoding="async">`:subjectIcon(c.subject);
}
function youtubeId(input){
  try{
    const u=new URL(input.trim());
    if(!["http:","https:"].includes(u.protocol))return "";
    const host=u.hostname.replace(/^(www\.|m\.|music\.)/,"");
    const [,type,id]=u.pathname.split("/");
    const key=host==="youtu.be"?type:["youtube.com","youtube-nocookie.com"].includes(host)?
      (type==="watch"?u.searchParams.get("v"):["embed","shorts","live"].includes(type)?id:""):"";
    return /^[\w-]{11}$/.test(key||"")?key:"";
  }catch{return ""}
}
function youtubeThumbnailUrl(key,quality="hqdefault"){
  return /^[\w-]{11}$/.test(key||"")?`https://i.ytimg.com/vi/${key}/${quality}.jpg`:"";
}
const THUMB_PALETTES=[
  {bg1:"#0b2547",bg2:"#0659c9",accent:"#d7ff5b",ink:"#ffffff",chipInk:"#111111"},
  {bg1:"#111827",bg2:"#1d4ed8",accent:"#38bdf8",ink:"#ffffff",chipInk:"#0f172a"},
  {bg1:"#064e3b",bg2:"#059669",accent:"#d7ff5b",ink:"#ffffff",chipInk:"#064e3b"},
  {bg1:"#312e81",bg2:"#7c3aed",accent:"#fde047",ink:"#ffffff",chipInk:"#1e1b4b"},
  {bg1:"#7c2d12",bg2:"#ea580c",accent:"#fef08a",ink:"#ffffff",chipInk:"#431407"},
];
function wrapCanvasText(ctx,text,maxWidth,maxLines){
  const words=String(text||"").trim().split(/\s+/).filter(Boolean);
  if(!words.length)return [];
  const lines=[];let line="";
  for(const word of words){
    const test=line?line+" "+word:word;
    if(ctx.measureText(test).width>maxWidth&&line){
      lines.push(line);line=word;
      if(lines.length===maxLines-1)break;
    }else{line=test}
  }
  const used=lines.join(" ").split(/\s+/).filter(Boolean).length;
  const rest=words.slice(used).join(" ");
  if(rest)lines.push(ctx.measureText(rest).width>maxWidth?rest.slice(0,26)+"…":rest);
  return lines.slice(0,maxLines);
}
function canvasToCompactJpeg(canvas,maxLen=140000){
  let q=0.82,dataUrl=canvas.toDataURL("image/jpeg",q);
  while(dataUrl.length>maxLen&&q>0.35){q-=0.1;dataUrl=canvas.toDataURL("image/jpeg",q)}
  return new Promise(resolve=>canvas.toBlob(blob=>resolve({dataUrl,blob}),"image/jpeg",q));
}
async function generateCourseThumbnail({title,subject,grade,pkg,teacherName,paletteIndex=0}){
  const pal=THUMB_PALETTES[((Number(paletteIndex)||0)%THUMB_PALETTES.length+THUMB_PALETTES.length)%THUMB_PALETTES.length];
  const W=960,H=540;
  const canvas=document.createElement("canvas");
  canvas.width=W;canvas.height=H;
  const ctx=canvas.getContext("2d");
  const grad=ctx.createLinearGradient(0,0,W,H);
  grad.addColorStop(0,pal.bg1);grad.addColorStop(1,pal.bg2);
  ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
  // Subtle geometric accents
  ctx.save();
  ctx.globalAlpha=0.14;ctx.fillStyle=pal.accent;
  ctx.beginPath();ctx.arc(130,110,170,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(860,490,220,0,Math.PI*2);ctx.fill();
  ctx.globalAlpha=0.08;ctx.strokeStyle="#ffffff";ctx.lineWidth=3;
  ctx.strokeRect(32,32,W-64,H-64);
  ctx.restore();
  // Accent bar
  ctx.fillStyle=pal.accent;
  ctx.fillRect(W-64-120,68,120,10);
  // Subject pill
  const subLabel=String(subject||"مادة دراسية").trim().slice(0,28);
  ctx.font="bold 28px Cairo, Arial, sans-serif";
  ctx.textAlign="right";ctx.textBaseline="middle";
  const pillW=Math.min(420,Math.max(150,ctx.measureText(subLabel).width+48));
  const pillX=W-64-pillW,pillY=104,pillH=50;
  ctx.fillStyle=pal.accent;
  ctx.beginPath();
  if(ctx.roundRect)ctx.roundRect(pillX,pillY,pillW,pillH,25);else ctx.rect(pillX,pillY,pillW,pillH);
  ctx.fill();
  ctx.fillStyle=pal.chipInk;
  ctx.fillText(subLabel,W-64-24,pillY+pillH/2);
  // Grade badge next to subject
  const gradeLabel=String(grade||"").trim().slice(0,26);
  if(gradeLabel){
    ctx.font="bold 24px Cairo, Arial, sans-serif";
    const gw=Math.min(340,ctx.measureText(gradeLabel).width+40);
    const gx=pillX-18-gw;
    ctx.fillStyle="rgba(255,255,255,0.18)";
    ctx.beginPath();
    if(ctx.roundRect)ctx.roundRect(gx,pillY+2,gw,pillH-4,23);else ctx.rect(gx,pillY+2,gw,pillH-4);
    ctx.fill();
    ctx.fillStyle=pal.ink;
    ctx.fillText(gradeLabel,gx+gw-20,pillY+pillH/2);
  }
  // Course title
  ctx.fillStyle=pal.ink;
  ctx.font="900 60px Cairo, Arial, sans-serif";
  ctx.direction="rtl";
  const lines=wrapCanvasText(ctx,title||"عنوان الكورس",W-160,2);
  let ty=248;
  for(const line of lines){
    ctx.fillText(line,W-64,ty);
    ty+=78;
  }
  // Bottom meta row
  ctx.font="bold 28px Cairo, Arial, sans-serif";
  ctx.fillStyle="rgba(255,255,255,0.9)";
  const footerMeta=[teacherName?`أ. ${teacherName}`:"",pkg||""].filter(Boolean).join("  •  ");
  if(footerMeta)ctx.fillText(footerMeta,W-64,H-82);
  // Brand watermark
  ctx.textAlign="left";
  ctx.font="900 30px Cairo, Arial, sans-serif";
  ctx.fillStyle=pal.accent;
  ctx.fillText(SITE()?.branding?.name||"فريم",64,H-82);
  return canvasToCompactJpeg(canvas,140000);
}
async function resizeImageToCover(file){
  const url=URL.createObjectURL(file);
  try{
    const img=await new Promise((resolve,reject)=>{
      const i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=url;
    });
    const W=960,H=540;
    const canvas=document.createElement("canvas");
    canvas.width=W;canvas.height=H;
    const ctx=canvas.getContext("2d");
    const scale=Math.max(W/img.width,H/img.height);
    const sw=W/scale,sh=H/scale;
    const sx=(img.width-sw)/2,sy=(img.height-sh)/2;
    ctx.drawImage(img,sx,sy,sw,sh,0,0,W,H);
    return canvasToCompactJpeg(canvas,140000);
  }finally{URL.revokeObjectURL(url)}
}
async function uploadCoverWithFallback(fileOrBlob,fallbackDataUrl,statusEl){
  if(isCloudUser()&&window.FRAME_FB?.uploadMedia){
    try{
      const url=await window.FRAME_FB.uploadMedia(fileOrBlob,"images",n=>{if(statusEl)statusEl.textContent=`جاري رفع الصورة المصغرة… ${n}%`});
      return {url,usedFallback:false};
    }catch(err){
      console.warn("Storage upload unavailable, falling back to compressed JPEG:",err);
      if(fallbackDataUrl&&fallbackDataUrl.length<=149000)return {url:fallbackDataUrl,usedFallback:true};
      throw err;
    }
  }
  return {url:fallbackDataUrl||"",usedFallback:true};
}
function safePdfUrl(input){
  try{
    const u=new URL(String(input||"").trim());
    return u.protocol==="https:"?u.href:"";
  }catch{return ""}
}
function pdfEmbedUrl(url){
  const safe=safePdfUrl(url);
  if(!safe)return "";
  const gd=safe.match(/^https:\/\/drive\.google\.com\/file\/d\/([\w-]+)/);
  if(gd)return `https://drive.google.com/file/d/${gd[1]}/preview`;
  return safe;
}
function mediaPlayer(source){
  if(source?.kind==="youtube" && /^[\w-]{11}$/.test(source.value)){
    return `<iframe title="فيديو الشرح" class="video-frame" src="https://www.youtube-nocookie.com/embed/${source.value}" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  }
  if(source?.kind==="storage" && (source.value.startsWith(storageBaseUrl()+"videos%2F") || source.value.startsWith("https://res.cloudinary.com/p62r4twp/video/upload/"))){
    return `<video class="video-frame" controls playsinline preload="metadata" src="${esc(source.value)}"></video>`;
  }
  if(source?.kind==="pdf"){
    const openUrl=safePdfUrl(source.value);
    const embedUrl=pdfEmbedUrl(openUrl);
    if(!openUrl)return "";
    return `<iframe title="ملف PDF" class="pdf-frame" src="${esc(embedUrl)}"></iframe><div class="card-actions" style="margin:8px 0 12px"><a class="btn green sm" href="${esc(openUrl)}" target="_blank" rel="noopener noreferrer">فتح / تحميل ملف PDF ↗</a></div>`;
  }
  return "";
}
async function playLesson(courseId,index){
  const lesson=course(courseId)?.lessons[index];
  if(!lesson)return;
  if(!isCloudAdmin()&&!isStudentEnrolled(session?.id,courseId)){
    toast("اشترك في الكورس أولاً لفتح الدرس");return;
  }
  modal(`<p id="loadingVideo">${lesson.pdf?"جاري تحميل ملف PDF…":"جاري تحميل الفيديو…"}</p>`);
  const status=$("#loadingVideo");
  try{
    const player=mediaPlayer(await window.FRAME_FB.readLesson(courseId,lesson.id));
    if(!player)throw Error();
    if(status.isConnected)modal(`<h3>${esc(lesson.title)}</h3>${player}<button class="btn ghost" onclick="closeModal()">إغلاق</button>`);
  }catch{status.textContent="تعذّر فتح المحتوى. تحقق من الاتصال والاشتراك."}
}
function mediaForm(cid,index=-1,cover=false){
  if(!hasPermission(cover?"manageCourses":"manageLessons")){toast("لا تملك صلاحية نشر هذا المحتوى");return}
  const c=course(cid);if(!c)return;
  const l=c.lessons[index];
  const initKind=l?(l.pdf||l.mediaType==="pdf"?"pdf_url":l.mediaType==="storage"?"storage_url":"youtube"):"youtube";
  const localYt=l&&typeof (l.youtube||l.videoUrl||l.url)==="string"&&youtubeId(l.youtube||l.videoUrl||l.url)?(l.youtube||l.videoUrl||l.url):"";
  const localVid=l&&typeof (l.videoUrl||l.mediaUrl||l.url)==="string"&&/^https:\/\/(firebasestorage\.googleapis\.com|res\.cloudinary\.com)/.test(l.videoUrl||l.mediaUrl||l.url)?(l.videoUrl||l.mediaUrl||l.url):"";
  const localPdf=l&&typeof (l.pdfUrl||l.url)==="string"&&safePdfUrl(l.pdfUrl||l.url)?(l.pdfUrl||l.url):"";
  modal(`<form data-id="${esc(cid)}" data-index="${index}" data-palette="0" onsubmit="event.preventDefault();publishMedia(this)">
    <h3>${cover?"تحديث غلاف الكورس":l?"تعديل الدرس والرابط":"إضافة درس"} · ${esc(c.title)}</h3>
    <fieldset>
    ${cover?`<label>مصدر الصورة المصغرة<select name="kind" onchange="previewMedia(this.form)">
      <option value="cover">رفع صورة يدويًا (JPEG / PNG / WebP)</option>
      <option value="cover_yt">تلقائي من رابط يوتيوب</option>
      <option value="cover_auto">توليد تصميم تلقائي للكورس</option>
    </select></label>
    <label>اختر صورة أفقية حتى 10 ميجابايت<input name="mediaFile" type="file" accept="image/jpeg,image/png,image/webp" onchange="previewMedia(this.form)"></label>
    <label hidden>رابط الفيديو (YouTube)<input name="youtube" type="url" dir="ltr" placeholder="https://youtu.be/…" oninput="previewMedia(this.form)"></label>
    <div hidden class="thumb-actions"><button type="button" class="btn ghost sm" onclick="cycleCoverPalette(this.form)">تغيير لون التصميم</button></div>`:
    `<label>عنوان الدرس<input name="lessonTitle" maxlength="160" required value="${esc(l?.title||"")}"></label>
    <label>نوع المحتوى<select name="kind" onchange="this.form._userPickedKind=true;previewMedia(this.form)">
      <option value="youtube" ${initKind==="youtube"?"selected":""}>رابط يوتيوب (YouTube)</option>
      <option value="storage_url" ${initKind==="storage_url"?"selected":""}>رابط فيديو مباشر (Cloudinary / Firebase)</option>
      <option value="storage">رفع ملف فيديو (MP4 / WebM)</option>
      <option value="pdf">رفع ملف PDF</option>
      <option value="pdf_url" ${initKind==="pdf_url"?"selected":""}>رابط ملف PDF خارجي (HTTPS / Google Drive)</option>
      ${l?`<option value="keep">الاحتفاظ بالمحتوى الحالي (تعديل العنوان فقط)</option>`:""}
    </select></label>
    <label ${initKind==="youtube"?"":"hidden"}>رابط الفيديو (YouTube)<input name="youtube" type="url" dir="ltr" value="${esc(localYt)}" placeholder="https://youtu.be/…" oninput="previewMedia(this.form)"></label>
    <label ${initKind==="storage_url"?"":"hidden"}>رابط الفيديو المباشر<input name="videoUrl" type="url" dir="ltr" value="${esc(localVid)}" placeholder="https://res.cloudinary.com/p62r4twp/video/upload/…" oninput="previewMedia(this.form)"></label>
    <label ${initKind==="pdf_url"?"":"hidden"}>رابط ملف PDF<input name="pdfUrl" type="url" dir="ltr" value="${esc(localPdf)}" placeholder="https://…/file.pdf أو رابط Google Drive" oninput="previewMedia(this.form)"></label>
    <label hidden><span class="file-hint">فيديو MP4 أو WebM حتى 1 جيجابايت</span><input name="mediaFile" type="file" accept="video/mp4,video/webm" onchange="previewMedia(this.form)"></label>`}
    <div class="media-preview"></div>
    <button class="btn green">${l?"حفظ التعديلات":"حفظ ونشر"}</button> <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
    </fieldset><p role="status"></p></form>`);
  const f=document.querySelector("#modal form");
  previewMedia(f);
  if(!cover&&l&&isCloudUser()&&window.FRAME_FB?.readLesson){
    const st=f.querySelector("[role=status]");
    if(st)st.textContent="جاري جلب الرابط الحالي للدرس…";
    window.FRAME_FB.readLesson(cid,l.id).then(src=>{
      if(!f.isConnected)return;
      if(!src||!src.value){
        if(st)st.textContent="لا يوجد رابط محفوظ لهذا الدرس بعد — أدخل الرابط الجديد واضغط حفظ التعديلات.";
        return;
      }
      if(st)st.textContent="تم تحميل الرابط الحالي — يمكنك تعديله مباشرة ثم الضغط على حفظ التعديلات.";
      f._existingSource=src;
      if(src.kind==="youtube"&&f.elements.youtube){
        f.elements.youtube.value=`https://youtu.be/${src.value}`;
        if(!f._userPickedKind)f.elements.kind.value="youtube";
      }else if(src.kind==="storage"&&f.elements.videoUrl){
        f.elements.videoUrl.value=src.value;
        if(!f._userPickedKind)f.elements.kind.value="storage_url";
      }else if(src.kind==="pdf"&&f.elements.pdfUrl){
        f.elements.pdfUrl.value=src.value;
        if(!f._userPickedKind)f.elements.kind.value="pdf_url";
      }
      previewMedia(f);
    }).catch((err)=>{
      console.warn("readLesson in mediaForm failed:",err);
      if(f.isConnected&&st)st.textContent="تعذّر جلب الرابط الحالي — يمكنك إدخال الرابط الجديد مباشرة وحفظ التعديلات.";
    });
  }
}
function cycleCoverPalette(form){
  if(!form)return;
  form.dataset.palette=String(((Number(form.dataset.palette)||0)+1)%THUMB_PALETTES.length);
  previewMedia(form);
}
async function previewMedia(form){
  if(!form)return;
  const {kind,youtube,videoUrl,pdfUrl,mediaFile}=form.elements;
  const area=form.querySelector(".media-preview");
  const hint=form.querySelector(".file-hint");
  const paletteRow=form.querySelector(".thumb-actions");
  area.replaceChildren();
  if(form.objectUrl){URL.revokeObjectURL(form.objectUrl);form.objectUrl=""}
  if(kind.value==="cover"||kind.value==="cover_yt"||kind.value==="cover_auto"){
    if(mediaFile){mediaFile.parentElement.hidden=kind.value!=="cover";mediaFile.disabled=kind.value!=="cover"}
    if(youtube){youtube.parentElement.hidden=kind.value!=="cover_yt";youtube.disabled=kind.value!=="cover_yt"}
    if(paletteRow)paletteRow.hidden=kind.value!=="cover_auto";
    if(kind.value==="cover"){
      const file=mediaFile?.files[0];if(!file)return;
      const img=document.createElement("img");img.className="video-frame";img.style.objectFit="cover";
      form.objectUrl=URL.createObjectURL(file);img.src=form.objectUrl;area.append(img);return;
    }
    if(kind.value==="cover_yt"){
      const key=youtubeId(youtube?.value||"");
      if(!key){area.textContent="أدخل رابط فيديو يوتيوب صالح لجلب الصورة المصغرة تلقائيًا";return}
      const box=document.createElement("div");box.className="thumb-preview-box";
      const img=document.createElement("img");img.alt="معاينة الصورة المصغرة من يوتيوب";
      img.src=youtubeThumbnailUrl(key,"hqdefault");box.append(img);area.append(box);return;
    }
    const c=course(form.dataset.id);const t=c?teacher(c.teacherId):null;
    const gen=await generateCourseThumbnail({title:c?.title,subject:c?.subject,grade:c?.grade,pkg:c?.pkg,teacherName:t?.name,paletteIndex:Number(form.dataset.palette)||0});
    if(kind.value!=="cover_auto")return;
    const box=document.createElement("div");box.className="thumb-preview-box";
    const img=document.createElement("img");img.alt="معاينة الغلاف المولّد";img.src=gen.dataUrl;
    box.append(img);area.append(box);return;
  }
  if(kind.value==="keep"){
    if(youtube)youtube.parentElement.hidden=true;
    if(videoUrl)videoUrl.parentElement.hidden=true;
    if(pdfUrl)pdfUrl.parentElement.hidden=true;
    if(mediaFile)mediaFile.parentElement.hidden=true;
    const src=form._existingSource;
    area.innerHTML=src?mediaPlayer(src):`<p class="muted" style="margin:6px 0">سيتم حفظ العنوان الجديد مع الاحتفاظ بمحتوى الدرس الحالي.</p>`;
    return;
  }
  const isYt=kind.value==="youtube";
  const isVidUrl=kind.value==="storage_url";
  const isPdfUrl=kind.value==="pdf_url";
  const isFile=kind.value==="storage"||kind.value==="pdf";
  if(youtube){youtube.parentElement.hidden=!isYt;youtube.disabled=!isYt}
  if(videoUrl){videoUrl.parentElement.hidden=!isVidUrl;videoUrl.disabled=!isVidUrl}
  if(pdfUrl){pdfUrl.parentElement.hidden=!isPdfUrl;pdfUrl.disabled=!isPdfUrl}
  if(mediaFile){
    mediaFile.parentElement.hidden=!isFile;mediaFile.disabled=!isFile;
    if(kind.value==="pdf"){
      mediaFile.accept="application/pdf,.pdf";
      if(hint)hint.textContent="ملف PDF حتى 50 ميجابايت";
    }else{
      mediaFile.accept="video/mp4,video/webm";
      if(hint)hint.textContent="فيديو MP4 أو WebM حتى 1 جيجابايت";
    }
  }
  if(isYt){
    const key=youtubeId(youtube.value);
    area.innerHTML=key?mediaPlayer({kind:"youtube",value:key}):"أدخل رابط فيديو يوتيوب صالح";
    return;
  }
  if(isVidUrl){
    const u=String(videoUrl?.value||"").trim();
    const ok=/^https:\/\/(firebasestorage\.googleapis\.com\/v0\/b\/frame-edu-42b9d\.firebasestorage\.app\/o\/videos%2F|res\.cloudinary\.com\/p62r4twp\/video\/upload\/)/.test(u);
    area.innerHTML=ok?mediaPlayer({kind:"storage",value:u}):"أدخل رابط فيديو مباشر من Cloudinary أو Firebase Storage";
    return;
  }
  if(isPdfUrl){
    const url=safePdfUrl(pdfUrl.value);
    area.innerHTML=url?mediaPlayer({kind:"pdf",value:url}):"أدخل رابط PDF يبدأ بـ https://";
    return;
  }
  const file=mediaFile.files[0];
  if(!file)return;
  form.objectUrl=URL.createObjectURL(file);
  if(kind.value==="pdf"){
    const fr=document.createElement("iframe");
    fr.className="pdf-frame";fr.title="معاينة ملف PDF";fr.src=form.objectUrl;
    area.append(fr);
  }else{
    const el=document.createElement("video");
    el.controls=true;el.className="video-frame";el.src=form.objectUrl;
    area.append(el);
  }
}
async function publishMedia(form){
  const mode=form.elements.kind.value;
  const img=mode==="cover"||mode==="cover_yt"||mode==="cover_auto";
  if(!hasPermission(img?"manageCourses":"manageLessons"))return;
  const {mediaFile,youtube,videoUrl,pdfUrl,lessonTitle}=form.elements;
  const cid=form.dataset.id,lesson=course(cid).lessons[Number(form.dataset.index)];
  const state=form.querySelector("[role=status]"),group=form.querySelector("fieldset");
  const title=lessonTitle?.value.trim();
  if(!img&&!title){state.textContent="اكتب عنوان الدرس";return}
  if(!img&&!lesson&&course(cid).lessons.length>=50){state.textContent="الحد الأقصى 50 درس للكورس";return}
  let value="",storeKind=mode;
  group.disabled=true;
  try{
    if(mode==="keep"){
      if(!lesson){state.textContent="لا يوجد درس لتعديله";return}
      state.textContent="جاري حفظ العنوان الجديد…";
      if(isCloudUser()){
        await window.FRAME_FB.renameLesson(cid,String(lesson.id),title);
        await syncPublicFromCloud();
      }else{
        lesson.title=title;save();render();
      }
      if(form.isConnected)closeModal();
      toast("تم تحديث عنوان الدرس");
      return;
    }
    if(mode==="cover_yt"){
      const key=youtubeId(youtube?.value||"");
      if(!key){state.textContent="رابط يوتيوب غير صالح";return}
      value=youtubeThumbnailUrl(key,"hqdefault");
    }else if(mode==="cover_auto"){
      const c=course(cid);const t=c?teacher(c.teacherId):null;
      const gen=await generateCourseThumbnail({title:c?.title,subject:c?.subject,grade:c?.grade,pkg:c?.pkg,teacherName:t?.name,paletteIndex:Number(form.dataset.palette)||0});
      const res=await uploadCoverWithFallback(gen.blob,gen.dataUrl,state);
      value=res.url;
    }else if(mode==="youtube"){
      value=youtubeId(youtube.value);
      if(!value){state.textContent="رابط يوتيوب غير صالح";return}
    }else if(mode==="storage_url"){
      const u=String(videoUrl?.value||"").trim();
      if(!/^https:\/\/(firebasestorage\.googleapis\.com\/v0\/b\/frame-edu-42b9d\.firebasestorage\.app\/o\/videos%2F|res\.cloudinary\.com\/p62r4twp\/video\/upload\/)/.test(u)){
        state.textContent="أدخل رابط فيديو مباشر صالح من Cloudinary أو Firebase Storage";return;
      }
      value=u;
      storeKind="storage";
    }else if(mode==="pdf_url"){
      value=safePdfUrl(pdfUrl.value);
      if(!value){state.textContent="أدخل رابط PDF صالح يبدأ بـ https://";return}
      storeKind="pdf";
    }else if(mode==="pdf"){
      const f=mediaFile.files[0];
      if(!f||!(f.type==="application/pdf"||/\.pdf$/i.test(f.name))||f.size>50*1024*1024){
        state.textContent="اختر ملف PDF صالح حتى 50 ميجابايت";return;
      }
      value=await window.FRAME_FB.uploadMedia(f,"pdfs",n=>state.textContent=`جاري رفع ملف PDF… ${n}%`);
      storeKind="pdf";
    }else if(mode==="cover"){
      const f=mediaFile.files[0];
      if(!f||!["image/jpeg","image/png","image/webp"].includes(f.type)||f.size>10*1024*1024){
        state.textContent="راجع نوع الصورة وحجمها (JPEG / PNG / WebP حتى 10 ميجابايت)";return;
      }
      const compressed=await resizeImageToCover(f);
      const res=await uploadCoverWithFallback(compressed.blob||f,compressed.dataUrl,state);
      value=res.url;
    }else{
      const f=mediaFile.files[0];
      if(!f||!["video/mp4","video/webm"].includes(f.type)||f.size>1024*1024*1024){
        state.textContent="راجع نوع الملف وحجمه";return;
      }
      value=await window.FRAME_FB.uploadMedia(f,"videos",n=>state.textContent=`جاري الرفع ${n}%`);
    }
    state.textContent="جاري حفظ البيانات…";
    if(img){
      if(isCloudUser())await window.FRAME_FB.saveCourseCover(cid,value);
      else{const cc=course(cid);if(cc){cc.coverImage=value;save()}}
    }else if(isCloudUser()){
      await window.FRAME_FB.saveLesson(cid,title,{kind:storeKind,value},lesson?String(lesson.id):"");
    }else{
      const cc=course(cid);
      if(cc){
        const next={id:lesson?lesson.id:Date.now(),title,parts:[storeKind==="pdf"?"PDF":"شرح"],video:storeKind!=="pdf",pdf:storeKind==="pdf",mediaType:storeKind};
        if(lesson)cc.lessons[Number(form.dataset.index)]=next;
        else cc.lessons=[...(cc.lessons||[]),next];
        save();
      }
    }
    if(form.isConnected)closeModal();
    if(isCloudUser())await syncPublicFromCloud();else render();
    toast(lesson?"تم حفظ تعديلات الدرس":"تم النشر بنجاح");
  }catch(err){
    console.error("Media publish failed:",err);
    state.textContent=mode==="pdf"||mode==="storage"||img?"تعذّر الحفظ. تأكد من نشر firestore.rules وإعدادات Cloudinary.":"تعذّر النشر. تحقق من الاتصال وصلاحيات Firebase.";
  }
  finally{group.disabled=false}
}
function openAdminTeacherPage(tid){
  selectedAdminTeacherId=String(tid||"");
  adminSec="teachers";
  render();
}
function openTeacherContent(tid,sec="lessons"){
  if(sec==="teachers"){openAdminTeacherPage(tid);return}
  adminTeacherFilter=String(tid||"");
  selectedAdminTeacherId=String(tid||"");
  adminSec=sec;
  render();
}
function openCourseLessons(cid){
  const c=course(cid);
  adminTeacherFilter=c?String(c.teacherId||""):"";
  selectedAdminTeacherId=adminTeacherFilter;
  adminSec="lessons";
  render();
  setTimeout(()=>{const el=document.querySelector(`section[data-id="${CSS.escape?CSS.escape(String(cid)):String(cid)}"]`);if(el)el.scrollIntoView({behavior:"smooth",block:"center"})},60);
}
function setAdminTeacherFilter(tid){
  adminTeacherFilter=String(tid||"");
  render();
}
function confirmDeleteCourse(cid){
  const c=course(cid);if(!c)return;
  if(!guard("admin")&&!(guard("teacher")&&String(c.teacherId)===String(session?.id))){toast("مش من صلاحياتك");return}
  modal(`<h3>حذف الكورس</h3>
    <p>هل أنت متأكد من حذف كورس <b>«${esc(c.title)}»</b>؟ سيتم إزالته من قائمة الكورسات.</p>
    <div class="card-actions">
      <button type="button" class="btn red" onclick="closeModal();delItem('courses','${esc(cid)}')">تأكيد الحذف</button>
      <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
    </div>`);
}
function renderAdminTeacherDetail(tid){
  const t=teacher(tid);
  if(!t){selectedAdminTeacherId="";return "";}
  const myCourses=DB.courses.filter(c=>String(c.teacherId)===String(t.id));
  const myIds=myCourses.map(c=>String(c.id));
  const totalLessons=myCourses.reduce((acc,c)=>acc+(Array.isArray(c.lessons)?c.lessons.length:0),0);
  const myEnroll=DB.enrollments.filter(e=>myIds.includes(String(e.courseId))).length;
  return `<div class="panel teacher-detail-head">
    <div class="tdh-top">
      <button type="button" class="btn ghost sm" onclick="selectedAdminTeacherId='';render()">← رجوع لكل المدرسين</button>
      <div class="card-actions" style="margin:0">
        <button type="button" class="btn ghost sm" onclick="editTeacher('${esc(t.id)}')">تعديل البيانات</button>
        <button type="button" class="btn ghost sm" onclick="editTeacherImages('${esc(t.id)}')">تعديل الصور</button>
        <button type="button" class="btn sm" onclick="go('teacher','${esc(t.id)}')">عرض صفحته العامة ↗</button>
        <button type="button" class="btn green sm" onclick="addCourse('${esc(t.id)}')">+ إضافة كورس للمدرس</button>
      </div>
    </div>
    <div class="tdh-profile">
      ${teacherPortrait(t)}
      <div class="tdh-meta">
        <h2 style="margin:0 0 6px">${esc(t.name)}</h2>
        <div class="badges">
          <span class="badge">${esc(t.subject||"")}</span>
          ${(t.grades||[]).map(g=>`<span class="badge">${esc(g)}</span>`).join("")}
        </div>
        ${t.bio?`<p class="muted" style="margin:8px 0 0">${esc(t.bio)}</p>`:""}
      </div>
    </div>
    ${overviewCards([["كورسات المدرس",myCourses.length],["إجمالي الدروس",totalLessons],["اشتراكات",myEnroll]])}
  </div>
  ${lessonManager(t.id)}`;
}
function teacherFilterBar(activeTid,count){
  return `<div class="panel teacher-filter-bar">
    <div class="tfb-group">
      <label for="tfbSelect">تصفية حسب المدرس</label>
      <select id="tfbSelect" onchange="setAdminTeacherFilter(this.value)">
        <option value="">كل المدرسين (${DB.teachers.length})</option>
        ${DB.teachers.map(t=>`<option value="${esc(t.id)}" ${String(activeTid)===String(t.id)?"selected":""}>${esc(t.name)} — ${esc(t.subject||"")}</option>`).join("")}
      </select>
      <span class="badge">${count} كورس</span>
    </div>
    <div class="card-actions" style="margin:0">
      ${activeTid?`<button type="button" class="btn ghost sm" onclick="setAdminTeacherFilter('')">عرض الكل</button>`:""}
      <button type="button" class="btn green sm" onclick="addCourse('${esc(activeTid||"")}')">+ إضافة كورس${activeTid?" للمدرس":""}</button>
    </div>
  </div>`;
}
async function moveLesson(cid,index,dir){
  const c=course(cid);if(!c||!Array.isArray(c.lessons))return;
  if(!guard("admin")&&!(guard("teacher")&&String(c.teacherId)===String(session?.id))){toast("مش من صلاحياتك");return}
  const next=index+dir;
  if(next<0||next>=c.lessons.length)return;
  const lessons=[...c.lessons];
  const [item]=lessons.splice(index,1);
  lessons.splice(next,0,item);
  if(isCloudUser()&&hasPermission("manageLessons")){
    try{
      await window.FRAME_FB.updateCourseLessons(cid,lessons);
      c.lessons=lessons;render();toast("تم إعادة ترتيب الدروس");return;
    }catch(e){console.error("moveLesson failed:",e);toast("تعذّر حفظ الترتيب الجديد");return}
  }
  c.lessons=lessons;save();render();
}
function confirmDeleteLesson(cid,index){
  const c=course(cid);const l=c?.lessons?.[index];
  if(!c||!l)return;
  if(!guard("admin")&&!(guard("teacher")&&String(c.teacherId)===String(session?.id))){toast("مش من صلاحياتك");return}
  modal(`<h3>حذف الدرس</h3>
    <p>هل أنت متأكد من حذف الدرس <b>«${esc(l.title)}»</b> من كورس <b>«${esc(c.title)}»</b>؟ لا يمكن التراجع عن هذا الإجراء.</p>
    <div class="card-actions">
      <button type="button" class="btn red" onclick="runDeleteLesson('${esc(cid)}',${index})">تأكيد الحذف</button>
      <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
    </div>`);
}
async function runDeleteLesson(cid,index){
  const c=course(cid);const l=c?.lessons?.[index];
  if(!c||!l){closeModal();return}
  if(!guard("admin")&&!(guard("teacher")&&String(c.teacherId)===String(session?.id))){toast("مش من صلاحياتك");return}
  if(isCloudUser()&&hasPermission("manageLessons")){
    try{
      await window.FRAME_FB.deleteLesson(cid,String(l.id));
      await syncPublicFromCloud();closeModal();toast("تم حذف الدرس");return;
    }catch(e){console.error("deleteLesson failed:",e);toast("تعذّر حذف الدرس");return}
  }
  c.lessons=c.lessons.filter((_,i)=>i!==index);save();closeModal();render();toast("تم حذف الدرس");
}
function lessonManager(fixedTeacherId=""){
  const activeTid=fixedTeacherId?String(fixedTeacherId):String(adminTeacherFilter||"");
  const list=activeTid?DB.courses.filter(c=>String(c.teacherId)===activeTid):DB.courses;
  const head=fixedTeacherId
    ? `<div class="panel teacher-filter-bar"><div class="tfb-group"><b>كورساتي ودروسي</b><span class="badge">${list.length} كورس</span></div><button type="button" class="btn green sm" onclick="addCourse('${esc(fixedTeacherId)}')">+ كورس جديد</button></div>`
    : teacherFilterBar(activeTid,list.length);
  return head+(list.map(c=>{
    const tObj=teacher(c.teacherId);
    const lessons=Array.isArray(c.lessons)?c.lessons:[];
    return `<section class="panel" data-id="${esc(c.id)}">
    <div class="course-head-row">
      <div>
        <h3 style="margin:0 0 4px">${esc(c.title)}</h3>
        <div class="badges">
          ${tObj?`<button type="button" class="badge" style="cursor:pointer;border:1.5px solid var(--stroke)" title="فتح صفحة المدرس" onclick="openAdminTeacherPage('${esc(tObj.id)}')">${esc(tObj.name)} ↗</button>`:""}
          <span class="badge">${esc(c.grade||"")}</span>
          <span class="badge grn">${lessons.length} درس</span>
          <span class="badge">${c.price?esc(c.price)+" جنيه":"مجاني"}</span>
        </div>
      </div>
      <div class="card-actions" style="margin:0">
        <button type="button" class="btn ghost sm" onclick="go('course','${esc(c.id)}')">عرض الكورس ↗</button>
        <button type="button" class="btn ghost sm" onclick="editCourse('${esc(c.id)}','${esc(guard("admin")?"":fixedTeacherId)}')">تعديل الكورس</button>
        <button type="button" class="btn sm" onclick="mediaForm('${esc(c.id)}',-1,true)">تعديل الغلاف</button>
        <button type="button" class="btn green sm" onclick="mediaForm('${esc(c.id)}')">+ إضافة درس (فيديو / PDF)</button>
        <button type="button" class="btn red sm" onclick="confirmDeleteCourse('${esc(c.id)}')">حذف الكورس</button>
      </div>
    </div>
    ${lessons.map((l,i)=>`<div class="lesson lesson-manage-row">
      <div class="lesson-info">${l.pdf?'<span class="badge">PDF</span>':'<span class="badge grn">فيديو</span>'} <strong>${esc(l.title)}</strong></div>
      <div class="lesson-row-actions">
        <button type="button" class="btn ghost sm lesson-move-btn" title="لأعلى" aria-label="نقل لأعلى" ${i===0?"disabled":""} onclick="moveLesson('${esc(c.id)}',${i},-1)">▲</button>
        <button type="button" class="btn ghost sm lesson-move-btn" title="لأسفل" aria-label="نقل لأسفل" ${i===lessons.length-1?"disabled":""} onclick="moveLesson('${esc(c.id)}',${i},1)">▼</button>
        <button type="button" class="btn ghost sm" onclick="mediaForm('${esc(c.id)}',${i})">تعديل / الرابط</button>
        ${(l.video||l.pdf)?`<button type="button" class="btn sm" onclick="playLesson('${esc(c.id)}',${i})">${l.pdf?"فتح PDF":"مشاهدة"}</button>`:""}
        <button type="button" class="btn red sm" onclick="confirmDeleteLesson('${esc(c.id)}',${i})">حذف</button>
      </div>
    </div>`).join("")||`<p class="muted" style="margin:10px 0 0">لا توجد دروس في هذا الكورس بعد — اضغط «+ إضافة درس» للبدء.</p>`}
    </section>`;
  }).join("")||`<div class="panel"><p class="muted">لا توجد كورسات ${activeTid?"لهذا المدرس ":""}بعد — اضغط «+ إضافة كورس» لإنشاء أول كورس.</p></div>`);
}
function switchAuthTab(tab){authTab=tab==="register"?"register":"login";if($("#modal .account-box"))modal(googleAccount(authTab));else render()}
function googleAccount(defaultTab){
  if(!preview)ensureCloudReady();
  const tab=defaultTab||authTab||"login";
  const gSvg=`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>`;
  return `<div class="wrap"><div class="panel account-box">
    <h1>${tab==="register"?"إنشاء حساب جديد":"تسجيل الدخول"}</h1>
    <p class="sub">ادخل بالإيميل وكلمة المرور أو باستخدام حساب جوجل.</p>
    <div class="auth-tabs">
      <button type="button" class="auth-tab ${tab==="login"?"on":""}" onclick="switchAuthTab('login')">تسجيل الدخول</button>
      <button type="button" class="auth-tab ${tab==="register"?"on":""}" onclick="switchAuthTab('register')">حساب جديد</button>
    </div>
    ${tab==="register"?`<form class="auth-form" onsubmit="event.preventDefault();submitEmailRegister(this)">
      <label>الاسم بالكامل<input name="name" required maxlength="120" autocomplete="name" placeholder="مثال: أحمد محمد علي"></label>
      <label>البريد الإلكتروني<input name="email" type="email" dir="ltr" required autocomplete="email" placeholder="name@example.com"></label>
      <label>رقم الموبايل<input name="phone" type="tel" dir="ltr" required maxlength="40" autocomplete="tel" placeholder="01012345678"></label>
      <label>الصف الدراسي<select name="grade">${GRADES.map(g=>`<option ${g==="الثالث الثانوي"?"selected":""}>${esc(g)}</option>`).join("")}</select></label>
      <label>كلمة المرور (6 أحرف على الأقل)<span class="pw-row"><input name="password" type="password" required minlength="6" autocomplete="new-password" placeholder="••••••"><button type="button" class="btn ghost sm" onclick="const i=this.previousElementSibling;i.type=i.type==='password'?'text':'password'">إظهار</button></span></label>
      <p class="auth-status" role="status"></p>
      <button type="submit" class="btn green" style="width:100%;justify-content:center;margin-top:12px">إنشاء الحساب</button>
    </form>`:`<form class="auth-form" onsubmit="event.preventDefault();submitEmailLogin(this)">
      <label>البريد الإلكتروني<input name="email" type="email" dir="ltr" required autocomplete="email" placeholder="name@example.com"></label>
      <label>كلمة المرور<span class="pw-row"><input name="password" type="password" required autocomplete="current-password" placeholder="••••••"><button type="button" class="btn ghost sm" onclick="const i=this.previousElementSibling;i.type=i.type==='password'?'text':'password'">إظهار</button></span></label>
      <p class="auth-status" role="status"></p>
      <button type="submit" class="btn green" style="width:100%;justify-content:center;margin-top:12px">دخول</button>
      <p style="margin:8px 0 0;text-align:center"><button type="button" class="btn ghost sm" onclick="forgotPasswordAction(this.closest('form'))">نسيت كلمة المرور؟</button></p>
    </form>`}
    <div class="divider-or"><span>أو</span></div>
    <button type="button" class="btn ghost" style="width:100%;justify-content:center;gap:8px" onclick="googleSignIn()">${gSvg}<span>المتابعة بحساب جوجل</span></button>
  </div></div>`;
}
function safeReceiptSrc(v){
  const s=String(v||"").trim();
  if(!s)return"";
  if(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(s))return s;
  try{
    const u=new URL(s);
    if(u.protocol==="https:"&&(u.hostname==="firebasestorage.googleapis.com"||(u.hostname==="res.cloudinary.com"&&u.pathname.startsWith("/p62r4twp/image/upload/"))))return s;
  }catch{}
  return"";
}
function normalizePaySettings(raw,keepEmpty=false){
  const s=raw&&typeof raw==="object"?raw:{};
  const wallets=Array.isArray(s.walletNumbers)?s.walletNumbers.slice(0,10).map(w=>({network:String(w?.network||"فودافون كاش").trim().slice(0,60),number:String(w?.number||"").trim().slice(0,40)})).filter(w=>keepEmpty?Boolean(w.network):Boolean(w.network&&w.number)):[];
  return{
    instapayEnabled:Boolean(s.instapayEnabled),
    instapayIpa:String(s.instapayIpa||"").trim().slice(0,120),
    instapayPhone:String(s.instapayPhone||"").trim().slice(0,40),
    walletEnabled:Boolean(s.walletEnabled),
    walletNumbers:wallets,
    fawryEnabled:Boolean(s.fawryEnabled),
    fawryCodeOrPhone:String(s.fawryCodeOrPhone||"").trim().slice(0,60),
    fawryInstructions:String(s.fawryInstructions||"").trim().slice(0,1000)
  };
}
async function ensurePaymentSettings(force=false){
  if(preview){
    paymentSettingsState=normalizePaySettings(DB.paymentSettings||DEFAULT_PAY_SETTINGS);
    paymentSettingsLoaded=true;
    return paymentSettingsState;
  }
  if(paymentSettingsLoaded&&paymentSettingsState&&!force)return paymentSettingsState;
  const ok=await ensureCloudReady();
  if(ok&&window.FRAME_FB.loadPaymentSettings){
    paymentSettingsState=normalizePaySettings(await window.FRAME_FB.loadPaymentSettings());
    paymentSettingsLoaded=true;
    return paymentSettingsState;
  }
  paymentSettingsState={...DEFAULT_PAY_SETTINGS};
  return paymentSettingsState;
}
function enabledPayMethods(ps){
  const list=[];
  if(ps?.instapayEnabled&&(ps.instapayIpa||ps.instapayPhone))list.push("instapay");
  if(ps?.walletEnabled&&Array.isArray(ps.walletNumbers)&&ps.walletNumbers.length)list.push("wallet");
  if(ps?.fawryEnabled&&(ps.fawryCodeOrPhone||ps.fawryInstructions))list.push("fawry");
  return list;
}
async function copyPayValue(val,btn){
  const text=String(val||"");
  if(!text)return;
  try{await navigator.clipboard.writeText(text)}catch{
    const ta=document.createElement("textarea");
    ta.value=text;ta.style.position="fixed";ta.style.opacity="0";
    document.body.appendChild(ta);ta.select();
    try{document.execCommand("copy")}catch{}
    document.body.removeChild(ta);
  }
  if(btn){
    const prev=btn.dataset.origLabel||btn.textContent;
    btn.dataset.origLabel=prev;
    btn.textContent="تم النسخ ✓";
    btn.classList.add("copied");
    clearTimeout(btn._cpTimer);
    btn._cpTimer=setTimeout(()=>{btn.textContent=prev;btn.classList.remove("copied")},2000);
  }else{toast("تم النسخ")}
}
async function compressReceiptFallback(file){
  const bitmap=await createImageBitmap(file);
  try{
    const maxDim=1080;
    const ratio=Math.min(1,maxDim/Math.max(bitmap.width,bitmap.height));
    const w=Math.max(1,Math.round(bitmap.width*ratio));
    const h=Math.max(1,Math.round(bitmap.height*ratio));
    const canvas=document.createElement("canvas");
    canvas.width=w;canvas.height=h;
    const ctx=canvas.getContext("2d");
    ctx.fillStyle="#ffffff";ctx.fillRect(0,0,w,h);
    ctx.drawImage(bitmap,0,0,w,h);
    let q=0.78,out="";
    while(q>=0.38){
      out=canvas.toDataURL("image/jpeg",q);
      if(out.length<=170000)return out;
      q-=0.1;
    }
    return out.length<=178000?out:"";
  }finally{if(bitmap.close)bitmap.close()}
}
function renderCheckoutMethodBody(method,ps){
  if(method==="instapay"){
    return `<div class="pay-method-box">
      <p class="pay-hint">حوّل المبلغ عبر تطبيق InstaPay باستخدام أحد البيانات التالية:</p>
      ${ps.instapayIpa?`<div class="pay-row"><div><small>عنوان الدفع (IPA)</small><b dir="ltr">${esc(ps.instapayIpa)}</b></div><button type="button" class="btn ghost sm pay-copy-btn" onclick="copyPayValue('${esc(ps.instapayIpa)}',this)">نسخ</button></div>`:""}
      ${ps.instapayPhone?`<div class="pay-row"><div><small>رقم الموبايل</small><b dir="ltr" class="mono">${esc(ps.instapayPhone)}</b></div><button type="button" class="btn ghost sm pay-copy-btn" onclick="copyPayValue('${esc(ps.instapayPhone)}',this)">نسخ</button></div>`:""}
    </div>`;
  }
  if(method==="wallet"){
    return `<div class="pay-method-box">
      <p class="pay-hint">حوّل المبلغ إلى أحد أرقام المحافظ الإلكترونية التالية:</p>
      ${(ps.walletNumbers||[]).map(w=>`<div class="pay-row"><div><small>${esc(w.network)}</small><b dir="ltr" class="mono">${esc(w.number)}</b></div><button type="button" class="btn ghost sm pay-copy-btn" onclick="copyPayValue('${esc(w.number)}',this)">نسخ</button></div>`).join("")}
    </div>`;
  }
  if(method==="fawry"){
    return `<div class="pay-method-box">
      <p class="pay-hint">ادفع عبر أقرب ماكينة فوري باستخدام البيانات التالية:</p>
      ${ps.fawryCodeOrPhone?`<div class="pay-row"><div><small>كود / رقم التاجر</small><b dir="ltr" class="mono">${esc(ps.fawryCodeOrPhone)}</b></div><button type="button" class="btn ghost sm pay-copy-btn" onclick="copyPayValue('${esc(ps.fawryCodeOrPhone)}',this)">نسخ</button></div>`:""}
      ${ps.fawryInstructions?`<div class="pay-note">${esc(ps.fawryInstructions)}</div>`:""}
    </div>`;
  }
  return "";
}
function clearCheckoutReceipt(){
  if(checkoutState.previewUrl){try{URL.revokeObjectURL(checkoutState.previewUrl)}catch{}}
  checkoutState.file=null;checkoutState.previewUrl="";
  const inp=$("#payReceiptInput");if(inp)inp.value="";
  const box=$("#payReceiptPreview");if(box)box.innerHTML="";
}
function handleCheckoutReceiptChange(input){
  const status=$("#payFormStatus");if(status){status.textContent="";status.classList.remove("ok")}
  const f=input?.files?.[0];
  if(!f){clearCheckoutReceipt();return}
  if(!["image/jpeg","image/png","image/webp"].includes(f.type)){
    input.value="";
    if(status)status.textContent="الصيغ المسموحة للإيصال: JPG أو PNG أو WebP فقط.";
    return;
  }
  if(f.size>5*1024*1024){
    input.value="";
    if(status)status.textContent="حجم صورة الإيصال يجب ألا يتجاوز 5 ميجابايت.";
    return;
  }
  if(checkoutState.previewUrl){try{URL.revokeObjectURL(checkoutState.previewUrl)}catch{}}
  checkoutState.file=f;
  checkoutState.previewUrl=URL.createObjectURL(f);
  const box=$("#payReceiptPreview");
  if(box)box.innerHTML=`<div class="receipt-thumb-wrap"><img src="${checkoutState.previewUrl}" alt="معاينة الإيصال"><button type="button" class="btn red sm" onclick="clearCheckoutReceipt()">إزالة الصورة</button></div>`;
}
function selectCheckoutTab(method){
  const ps=paymentSettingsState||DEFAULT_PAY_SETTINGS;
  checkoutState.method=method;
  document.querySelectorAll(".pay-tab").forEach(b=>b.classList.toggle("on",b.dataset.method===method));
  const area=$("#payMethodArea");
  if(area)area.innerHTML=renderCheckoutMethodBody(method,ps);
}
async function requestAccess(c){
  const existingReq=(DB.requests||[]).find(r=>String(r.courseId)===String(c.id)&&String(r.studentId)===String(session?.id));
  const existingStatus=existingReq?.paymentStatus||"pending_verification";
  if(existingReq&&existingStatus==="pending_verification"){
    toast("طلبك لهذا الكورس قيد المراجعة بالفعل");return;
  }
  if(existingReq&&existingStatus==="paid"){
    toast("تم تأكيد الدفع لهذا الكورس بالفعل");return;
  }
  clearCheckoutReceipt();
  modal(`<div class="pay-card"><h3>جاري تحميل وسائل الدفع…</h3><p class="muted">لحظة واحدة من فضلك.</p></div>`);
  const ps=await ensurePaymentSettings(true);
  const methods=enabledPayMethods(ps);
  const orderCode=String(session.id||"u").slice(0,5)+"-"+String(c.id||"c").slice(-6);
  if(!methods.length){
    modal(`<div class="pay-card">
      <div class="pay-head"><div><h3>إتمام الاشتراك · ${esc(c.title)}</h3><p class="muted">رقم الطلب: <span class="mono">#${esc(orderCode)}</span></p></div><div class="pay-amount"><small>المبلغ الإجمالي</small><b>${esc(c.price)} جنيه</b></div></div>
      <div class="pay-empty">لا توجد وسائل دفع إلكترونية مفعّلة حالياً من لوحة الإدارة. يرجى المحاولة لاحقاً أو مراسلة الدعم الداخلي.</div>
      <div class="card-actions" style="margin-top:14px"><button type="button" class="btn sm" onclick="closeModal();supportModal()">فتح تذكرة دعم</button><button type="button" class="btn ghost sm" onclick="closeModal()">إغلاق</button></div>
    </div>`);
    return;
  }
  checkoutState={courseId:c.id,method:methods[0],file:null,previewUrl:"",submitting:false};
  const rejBanner=existingReq&&existingStatus==="rejected"?`<div class="pay-rejected-note">تم رفض طلبك السابق${existingReq.reviewNote?`: ${esc(existingReq.reviewNote)}`:""}. يمكنك إعادة إرسال إثبات الدفع الآن.</div>`:"";
  modal(`<form class="pay-card" data-id="${esc(c.id)}" data-price="${esc(c.price)}" data-order="${esc(orderCode)}" onsubmit="event.preventDefault();sendRequest(this)">
    <div class="pay-head">
      <div><h3>إتمام الدفع · ${esc(c.title)}</h3><p class="muted">رقم الطلب: <span class="mono">#${esc(orderCode)}</span></p></div>
      <div class="pay-amount"><small>المبلغ الإجمالي</small><b>${esc(c.price)} جنيه</b></div>
    </div>
    ${rejBanner}
    <div class="pay-tabs" role="tablist">
      ${methods.map((m,i)=>`<button type="button" class="pay-tab ${i===0?"on":""}" data-method="${m}" onclick="selectCheckoutTab('${m}')">${esc(PAY_METHOD_META[m].label)}</button>`).join("")}
    </div>
    <div id="payMethodArea">${renderCheckoutMethodBody(methods[0],ps)}</div>
    <div class="pay-proof-box">
      <h4>إثبات الدفع</h4>
      <label>رقم الموبايل أو البريد للتواصل<input name="contact" required maxlength="120" value="${esc(existingReq?.contact||session.email||"")}"></label>
      <label>رقم المرجع / العملية (Reference Number)<input name="paymentReference" dir="ltr" maxlength="120" value="${esc(existingReq?.paymentReference||existingReq?.reference||"")}" placeholder="مثال: 48291038472"></label>
      <label>رقم الموبايل المحوّل منه<input name="senderPhone" type="tel" dir="ltr" inputmode="tel" maxlength="40" value="${esc(existingReq?.senderPhone||"")}" placeholder="مثال: 010XXXXXXXX"></label>
      <label>صورة إيصال التحويل أو ماكينة فوري (Screenshot)
        <input id="payReceiptInput" type="file" accept="image/jpeg,image/png,image/webp" onchange="handleCheckoutReceiptChange(this)">
      </label>
      <div id="payReceiptPreview"></div>
      <small class="muted">يكفي إدخال رقم المرجع أو رفع صورة الإيصال (أو كليهما). لا تكتب أبداً أي بيانات بطاقة أو أكواد سرية.</small>
    </div>
    <p id="payFormStatus" class="auth-status" role="status"></p>
    <div class="card-actions" style="margin-top:12px">
      <button type="submit" class="btn green" id="paySubmitBtn" style="flex:1;justify-content:center">إرسال إثبات الدفع للمراجعة</button>
      <button type="button" class="btn ghost" onclick="clearCheckoutReceipt();closeModal()">إلغاء</button>
    </div>
  </form>`);
}
async function sendRequest(form){
  if(checkoutState.submitting)return;
  const status=$("#payFormStatus");
  const btn=$("#paySubmitBtn");
  const contact=String(form.elements.contact?.value||"").trim();
  const paymentReference=String(form.elements.paymentReference?.value||"").trim();
  const senderPhone=String(form.elements.senderPhone?.value||"").trim();
  const paymentMethod=checkoutState.method;
  const file=checkoutState.file;
  const courseId=form.dataset.id;
  const amount=Number(form.dataset.price)||0;
  const orderCode=form.dataset.order||"";
  if(status){status.textContent="";status.classList.remove("ok")}
  if(!paymentMethod){if(status)status.textContent="اختر وسيلة دفع أولاً.";return}
  if(!contact){if(status)status.textContent="أدخل بيانات التواصل أولاً.";return}
  if(!paymentReference&&!file){
    if(status)status.textContent="يرجى إدخال رقم المرجع / العملية أو رفع صورة الإيصال على الأقل.";
    return;
  }
  if(!preview&&!isCloudUser()){if(status)status.textContent="سجّل دخولك أولاً.";return}
  checkoutState.submitting=true;
  if(btn){btn.disabled=true;btn.textContent="جاري الإرسال…"}
  try{
    let receiptUrl="";
    if(file){
      if(preview){
        receiptUrl=await compressReceiptFallback(file);
      }else{
        try{
          if(btn)btn.textContent="جاري رفع الإيصال…";
          receiptUrl=await window.FRAME_FB.uploadReceipt(file,(pct)=>{if(btn)btn.textContent=`رفع الإيصال ${pct}%`});
        }catch{
          receiptUrl=await compressReceiptFallback(file);
          if(!receiptUrl)throw new Error("تعذّر رفع أو ضغط صورة الإيصال — اختر صورة أصغر");
        }
      }
    }
    if(btn)btn.textContent="جاري حفظ الطلب…";
    if(preview){
      const reqId=String(session.id)+"_"+String(courseId);
      const rec={id:reqId,courseId,studentId:session.id,studentName:session.name,contact,reference:paymentReference,paymentMethod,paymentStatus:"pending_verification",senderPhone,receiptUrl,amount,createdAt:Date.now(),updatedAt:Date.now()};
      DB.requests=(DB.requests||[]).filter(r=>r.id!==reqId);
      DB.requests.push(rec);
      save();
    }else{
      const rec=await window.FRAME_FB.requestEnrollment(courseId,{contact,paymentMethod,paymentReference,senderPhone,receiptUrl,amount});
      DB.requests=(DB.requests||[]).filter(r=>r.id!==rec.id);
      DB.requests.push(rec);
    }
    clearCheckoutReceipt();
    modal(`<div class="pay-card pay-success">
      <div class="pay-success-ico">✓</div>
      <h3>تم إرسال إثبات الدفع — الطلب قيد المراجعة</h3>
      <p>تم تسجيل طلبك بنجاح عبر <b>${esc(PAY_METHOD_META[paymentMethod].label)}</b>. ستقوم الإدارة بمراجعة البيانات وتفعيل الكورس في حسابك فور التأكيد.</p>
      <p class="mono" style="margin:10px 0">رقم الطلب: #${esc(orderCode)}</p>
      <button type="button" class="btn green" onclick="closeModal();go('student')">متابعة حالة الطلب</button>
    </div>`);
    render();
    toast("تم إرسال الطلب للمراجعة");
  }catch(e){
    const msg=String(e?.message||"");
    if(status)status.textContent=msg&&!msg.startsWith("{")?msg:"تعذّر إرسال إثبات الدفع — تحقق من الاتصال أو قواعد الأمان";
  }finally{
    checkoutState.submitting=false;
    if(btn){btn.disabled=false;btn.textContent="إرسال إثبات الدفع للمراجعة"}
  }
}
function formatPayDate(ts){
  if(!ts)return"";
  try{
    const d=typeof ts.toDate==="function"?ts.toDate():typeof ts.seconds==="number"?new Date(ts.seconds*1000):new Date(ts);
    if(Number.isNaN(d.getTime()))return"";
    return d.toLocaleString("ar-EG",{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});
  }catch{return""}
}
function getStudentEnrolledCourses(studentId){
  const sid=String(studentId||"");
  const seen=new Set();
  return (DB.enrollments||[])
    .filter(e=>String(e.studentId)===sid)
    .map(e=>course(e.courseId))
    .filter(c=>{if(!c||seen.has(String(c.id)))return false;seen.add(String(c.id));return true});
}
function findPaymentRequestFor(studentId,courseId){
  const sid=String(studentId||""),cid=String(courseId||"");
  const matches=(DB.requests||[]).filter(r=>String(r.studentId)===sid&&String(r.courseId)===cid);
  if(!matches.length)return null;
  const approved=matches.find(r=>r.paymentStatus==="paid"||r.paymentStatus==="approved");
  return approved||matches[matches.length-1];
}
function getStudentEnrollmentDetails(studentId){
  const sid=String(studentId||"");
  const seen=new Set();
  return (DB.enrollments||[])
    .filter(e=>String(e.studentId)===sid)
    .filter(e=>{const key=String(e.courseId||"");if(!key||seen.has(key))return false;seen.add(key);return true})
    .map(e=>{
      const cObj=course(e.courseId);
      const req=findPaymentRequestFor(sid,e.courseId);
      const rawAmt=req&&req.amount!=null?Number(req.amount):Number(cObj?.price||0);
      const amount=Number.isFinite(rawAmt)?rawAmt:0;
      const dateStr=formatPayDate(e.createdAt||req?.reviewedAt||req?.createdAt)||"";
      const methodLabel=req?.paymentMethod&&PAY_METHOD_META[req.paymentMethod]?PAY_METHOD_META[req.paymentMethod].label:"";
      return {enrollment:e,course:cObj,courseId:e.courseId,title:cObj?.title||"كورس محذوف",amount,dateStr,methodLabel,req};
    });
}
function getCourseEnrollmentDetails(courseId){
  const cid=String(courseId||"");
  const seen=new Set();
  const cObj=course(cid);
  const allUsers=Array.isArray(DB.members)&&DB.members.length?DB.members:(DB.students||[]);
  return (DB.enrollments||[])
    .filter(e=>String(e.courseId)===cid)
    .filter(e=>{const key=String(e.studentId||"");if(!key||seen.has(key))return false;seen.add(key);return true})
    .map(e=>{
      const st=allUsers.find(u=>String(u.id)===String(e.studentId));
      const req=findPaymentRequestFor(e.studentId,cid);
      const rawAmt=req&&req.amount!=null?Number(req.amount):Number(cObj?.price||0);
      const amount=Number.isFinite(rawAmt)?rawAmt:0;
      const dateStr=formatPayDate(e.createdAt||req?.reviewedAt||req?.createdAt)||"";
      const methodLabel=req?.paymentMethod&&PAY_METHOD_META[req.paymentMethod]?PAY_METHOD_META[req.paymentMethod].label:"";
      return {
        enrollmentId:e.id,
        studentId:e.studentId,
        name:st?.name||e.studentName||req?.studentName||"طالب",
        grade:st?.grade||"",
        contact:st?.email||st?.phone||req?.contact||"",
        amount,
        dateStr,
        methodLabel,
        req
      };
    });
}
function openReceiptModal(reqId){
  const r=(DB.requests||[]).find(x=>String(x.id)===String(reqId));
  const src=safeReceiptSrc(r?.receiptUrl);
  if(!src){toast("لا توجد صورة إيصال صالحة");return}
  const cObj=course(r.courseId);
  const stObj=(DB.students||[]).find(s=>String(s.id)===String(r.studentId))||(DB.members||[]).find(s=>String(s.id)===String(r.studentId));
  const refVal=r.paymentReference||r.reference||"";
  const mMeta=r.paymentMethod&&PAY_METHOD_META[r.paymentMethod]?PAY_METHOD_META[r.paymentMethod]:null;
  const dateStr=formatPayDate(r.createdAt);
  modal(`<div class="pay-card">
    <h3>معاينة إيصال التحويل</h3>
    <div class="receipt-full-box"><img src="${esc(src)}" alt="إيصال التحويل"></div>
    <div class="enroll-detail-grid" style="margin:10px 0">
      <div><small>الطالب</small><b>${esc(r.studentName||stObj?.name||"—")}${stObj?.grade?` · ${esc(stObj.grade)}`:""}</b></div>
      <div><small>الكورس</small><b>${esc(cObj?.title||"كورس محذوف")}</b></div>
      <div><small>الطريقة والمبلغ</small><b>${esc(mMeta?.label||"طلب مباشر")} · ${esc(r.amount!=null?r.amount:(cObj?.price||0))} جنيه</b></div>
      <div><small>التواصل</small><b dir="ltr">${esc(r.contact||"—")}</b></div>
      <div><small>كود الدفع / المرجع</small><b dir="ltr" class="mono">${esc(refVal||"—")}</b></div>
      <div><small>المحوّل منه</small><b dir="ltr" class="mono">${esc(r.senderPhone||"—")}</b></div>
      ${dateStr?`<div><small>التاريخ</small><b>${esc(dateStr)}</b></div>`:""}
    </div>
    <button type="button" class="btn ghost" onclick="closeModal()">إغلاق</button>
  </div>`);
}
function filterPayCards(val){
  paySearch=String(val||"");
  const q=paySearch.trim().toLowerCase();
  document.querySelectorAll(".pay-req-card,.enroll-row-item").forEach(el=>{
    const hay=(el.dataset.search||el.textContent||"").toLowerCase();
    el.style.display=!q||hay.includes(q)?"":"none";
  });
}
function pendingPanel(){
  const all=DB.requests||[];
  const normStatus=r=>r.paymentStatus||"pending_verification";
  const counts={
    pending_verification:all.filter(r=>normStatus(r)==="pending_verification").length,
    paid:all.filter(r=>normStatus(r)==="paid").length,
    rejected:all.filter(r=>normStatus(r)==="rejected").length,
    all:all.length
  };
  const items=payFilter==="all"?all:all.filter(r=>normStatus(r)===payFilter);
  const q=paySearch.trim().toLowerCase();
  const tabs=[["pending_verification",`بانتظار المراجعة (${counts.pending_verification})`],["paid",`مؤكّد (${counts.paid})`],["rejected",`مرفوض (${counts.rejected})`],["all",`الكل (${counts.all})`]];
  return `<div class="panel">
    <div class="pay-admin-head">
      <h2>مراجعة طلبات الدفع والاشتراكات</h2>
      <div class="card-actions">
        <button type="button" class="btn ghost sm" onclick="adminSec='paymentSettings';render()">⚙ إعدادات الدفع</button>
        ${!preview?`<button type="button" class="btn ghost sm" onclick="syncRoleFromCloud()">تحديث</button>`:""}
      </div>
    </div>
    <div class="pay-filter-tabs">
      ${tabs.map(([k,lbl])=>`<button type="button" class="thumb-mode-btn ${payFilter===k?"on":""}" onclick="payFilter='${k}';render()">${lbl}</button>`).join("")}
    </div>
    <div class="filters pay-search-bar"><input type="search" value="${esc(paySearch)}" placeholder="ابحث باسم الطالب، رقم الموبايل، كود الدفع، UID، أو اسم الكورس…" oninput="filterPayCards(this.value)"></div>
    ${items.length?items.map(r=>{
      const st=normStatus(r);
      const stMeta=PAY_STATUS_META[st]||PAY_STATUS_META.pending_verification;
      const mMeta=r.paymentMethod&&PAY_METHOD_META[r.paymentMethod]?PAY_METHOD_META[r.paymentMethod]:null;
      const refVal=r.paymentReference||r.reference||"";
      const imgSrc=safeReceiptSrc(r.receiptUrl);
      const cObj=course(r.courseId);
      const tObj=cObj?teacher(cObj.teacherId):null;
      const stObj=(DB.students||[]).find(s=>String(s.id)===String(r.studentId))||(DB.members||[]).find(s=>String(s.id)===String(r.studentId));
      const enrolledCourses=getStudentEnrolledCourses(r.studentId);
      const orderCode=String(r.studentId||"u").slice(0,5)+"-"+String(r.courseId||"c").slice(-6);
      const amount=r.amount!=null?r.amount:(cObj?.price||0);
      const dateStr=formatPayDate(r.createdAt);
      const searchBlob=[r.studentName,stObj?.name,stObj?.grade,r.studentId,r.contact,r.senderPhone,refVal,orderCode,cObj?.title,tObj?.name,mMeta?.label,...enrolledCourses.map(ec=>ec.title)].filter(Boolean).join(" ").toLowerCase();
      return `<div class="pay-req-card" data-id="${esc(r.id)}" data-search="${esc(searchBlob)}" style="${q&&!searchBlob.includes(q)?"display:none":""}">
        <div class="pay-req-main">
          <div class="badges" style="margin-bottom:8px">
            ${mMeta?`<span class="badge ${mMeta.cls}">${esc(mMeta.label)}</span>`:`<span class="badge">طلب مباشر</span>`}
            <span class="badge ${stMeta.cls}">${esc(stMeta.label)}</span>
            <span class="badge grn">${esc(amount)} جنيه</span>
            <span class="badge mono" dir="ltr">#${esc(orderCode)}</span>
            ${dateStr?`<span class="badge">${esc(dateStr)}</span>`:""}
          </div>
          <div class="enroll-detail-grid">
            <div><small>الطالب</small><b>${esc(r.studentName||stObj?.name||"—")}</b>${stObj?.grade?`<span class="muted"> · ${esc(stObj.grade)}</span>`:""}${stObj?.status?` <span class="badge">${esc(stObj.status)}</span>`:""}</div>
            <div><small>الكورس المطلوب</small><b>${esc(cObj?.title||"كورس محذوف")}</b>${tObj?`<span class="muted"> — ${esc(tObj.name)}</span>`:""} ${cObj?`<button type="button" class="btn ghost sm" onclick="go('course','${esc(cObj.id)}')">عرض ↗</button>`:""}</div>
            <div><small>التواصل</small><span dir="ltr"><b>${esc(r.contact||"—")}</b></span> ${r.contact?`<button type="button" class="btn ghost sm" onclick="copyPayValue('${esc(r.contact)}',this)">نسخ</button>`:""}</div>
            <div><small>رقم الموبايل المحوّل منه</small><span dir="ltr" class="mono"><b>${esc(r.senderPhone||"غير مسجل")}</b></span> ${r.senderPhone?`<button type="button" class="btn ghost sm" onclick="copyPayValue('${esc(r.senderPhone)}',this)">نسخ</button>`:""}</div>
            <div><small>كود الدفع / المرجع</small><span dir="ltr" class="mono"><b>${esc(refVal||"غير مسجل")}</b></span> ${refVal?`<button type="button" class="btn ghost sm" onclick="copyPayValue('${esc(refVal)}',this)">نسخ</button>`:""}</div>
            <div><small>UID الطالب</small><code dir="ltr">${esc(r.studentId||"—")}</code> ${r.studentId?`<button type="button" class="btn ghost sm" onclick="copyPayValue('${esc(r.studentId)}',this)">نسخ</button>`:""}</div>
          </div>
          <div class="enroll-courses-list">
            <small>الكورسات المشترك فيها الطالب (${enrolledCourses.length}):</small>
            <div class="badges">${enrolledCourses.length?enrolledCourses.map(ec=>`<button type="button" class="badge grn enroll-course-chip" onclick="go('course','${esc(ec.id)}')">${esc(ec.title)}</button>`).join(""):`<span class="muted">لا يوجد اشتراكات مفعّلة بعد</span>`}</div>
          </div>
          ${r.reviewNote?`<p class="muted" style="margin:6px 0 0">ملاحظة المراجعة: ${esc(r.reviewNote)}</p>`:""}
          ${st==="pending_verification"?`<div class="card-actions" style="margin-top:10px">
            <button type="button" class="btn green sm" onclick="openReviewModal('${esc(r.id)}',true)">تأكيد الدفع وتفعيل</button>
            <button type="button" class="btn red sm" onclick="openReviewModal('${esc(r.id)}',false)">رفض</button>
          </div>`:""}
        </div>
        ${imgSrc?`<button type="button" class="pay-req-thumb" onclick="openReceiptModal('${esc(r.id)}')" title="معاينة الإيصال"><img src="${esc(imgSrc)}" alt="إيصال التحويل"><span>معاينة الإيصال</span></button>`:`<div class="pay-req-noimg">بدون صورة إيصال</div>`}
      </div>`;
    }).join(""):`<p class="muted" style="padding:12px 0">لا توجد طلبات ضمن هذا التصنيف حالياً.</p>`}
  </div>`;
}
function renderEnrollmentsPanel(){
  const enList=DB.enrollments||[];
  const reqs=DB.requests||[];
  const q=paySearch.trim().toLowerCase();
  const rows=enList.map(e=>{
    const stObj=(DB.students||[]).find(s=>String(s.id)===String(e.studentId))||(DB.members||[]).find(s=>String(s.id)===String(e.studentId));
    const cObj=course(e.courseId);
    const tObj=cObj?teacher(cObj.teacherId):null;
    const req=reqs.find(r=>String(r.studentId)===String(e.studentId)&&String(r.courseId)===String(e.courseId));
    const refVal=req?(req.paymentReference||req.reference||""):"";
    const imgSrc=req?safeReceiptSrc(req.receiptUrl):"";
    const mMeta=req&&req.paymentMethod&&PAY_METHOD_META[req.paymentMethod]?PAY_METHOD_META[req.paymentMethod]:null;
    const allCourses=getStudentEnrolledCourses(e.studentId);
    const orderCode=String(e.studentId||"u").slice(0,5)+"-"+String(e.courseId||"c").slice(-6);
    const dateStr=formatPayDate(e.createdAt);
    const searchBlob=[e.studentName,stObj?.name,stObj?.grade,e.studentId,req?.contact,req?.senderPhone,refVal,orderCode,cObj?.title,tObj?.name,mMeta?.label,...allCourses.map(ec=>ec.title)].filter(Boolean).join(" ").toLowerCase();
    return `<tr class="enroll-row-item" data-search="${esc(searchBlob)}" style="${q&&!searchBlob.includes(q)?"display:none":""}">
      <td>
        <b>${esc(e.studentName||stObj?.name||"—")}</b>
        ${stObj?.grade?`<div><small class="muted">${esc(stObj.grade)}</small></div>`:""}
        <div><code dir="ltr" class="enroll-uid">${esc(e.studentId||"—")}</code></div>
      </td>
      <td>
        ${req?.contact?`<div dir="ltr">${esc(req.contact)}</div>`:`<div class="muted">—</div>`}
        ${req?.senderPhone?`<div><small class="muted">محوّل من:</small> <span dir="ltr" class="mono"><b>${esc(req.senderPhone)}</b></span> <button type="button" class="btn ghost sm" onclick="copyPayValue('${esc(req.senderPhone)}',this)">نسخ</button></div>`:""}
      </td>
      <td>
        <b>${esc(cObj?.title||"كورس محذوف")}</b>
        ${tObj?`<div><small class="muted">${esc(tObj.name)}</small></div>`:""}
        <div><small class="badge">${cObj?.price?esc(cObj.price)+" جنيه":"مجاني"}</small></div>
      </td>
      <td>
        ${mMeta?`<span class="badge ${mMeta.cls}">${esc(mMeta.label)}</span>`:`<span class="badge">${cObj?.price?"يدوي / مباشر":"مجاني"}</span>`}
        <div style="margin-top:4px"><small class="muted">كود:</small> <span dir="ltr" class="mono"><b>${esc(refVal||"—")}</b></span> ${refVal?`<button type="button" class="btn ghost sm" onclick="copyPayValue('${esc(refVal)}',this)">نسخ</button>`:""}</div>
        <div><small class="mono muted" dir="ltr">#${esc(orderCode)}</small></div>
      </td>
      <td>
        ${imgSrc?`<button type="button" class="enroll-mini-thumb" onclick="openReceiptModal('${esc(req.id)}')" title="معاينة الإيصال"><img src="${esc(imgSrc)}" alt="إيصال الدفع"></button>`:`<span class="muted">بدون صورة</span>`}
      </td>
      <td>
        <div class="badges">${allCourses.map(ec=>`<button type="button" class="badge grn enroll-course-chip" onclick="go('course','${esc(ec.id)}')">${esc(ec.title)}</button>`).join("")||`<span class="muted">—</span>`}</div>
      </td>
      <td>
        ${dateStr?`<div><small class="muted">${esc(dateStr)}</small></div>`:""}
        <button type="button" class="btn red sm" onclick="confirmDelItem('enrollments','${esc(e.id)}')">حذف</button>
      </td>
    </tr>`;
  }).join("");
  return `<div class="panel">
    <div class="pay-admin-head">
      <h2>الاشتراكات المفعّلة (${enList.length})</h2>
    </div>
    <div class="tbl"><table>
      <thead><tr><th>الطالب</th><th>التواصل / المحوّل منه</th><th>الكورس</th><th>طريقة الدفع وكود المرجع</th><th>السكرين</th><th>كل كورسات الطالب</th><th>إجراءات</th></tr></thead>
      <tbody>${rows||`<tr><td colspan="7" class="muted">لا توجد اشتراكات مفعّلة بعد.</td></tr>`}</tbody>
    </table></div>
  </div>`;
}
function openReviewModal(id,approve){
  const r=(DB.requests||[]).find(x=>String(x.id)===String(id));
  if(!r)return;
  const amount=r.amount!=null?r.amount:(course(r.courseId)?.price||0);
  modal(`<form class="pay-card" onsubmit="event.preventDefault();confirmReviewRequest('${esc(r.id)}',${approve?"true":"false"},this.elements.note.value)">
    <h3>${approve?"تأكيد استلام الدفع وتفعيل الكورس":"رفض طلب الدفع"}</h3>
    <p>${approve?`هل تأكدت من استلام <b>${esc(amount)} جنيه</b> لتفعيل اشتراك <b>${esc(r.studentName)}</b> في كورس <b>${esc(course(r.courseId)?.title||"")}</b>؟`:`سيتم تحويل حالة طلب <b>${esc(r.studentName)}</b> إلى «مرفوض» ليتمكن من مراجعة السبب وإعادة الإرسال.`}</p>
    <label>${approve?"ملاحظة اختيارية":"سبب الرفض (اختياري)"}<input name="note" maxlength="300" placeholder="${approve?"تم التحقق بنجاح":"مثال: صورة الإيصال غير واضحة"}"></label>
    <div class="card-actions" style="margin-top:14px">
      <button type="submit" class="btn ${approve?"green":"red"}">${approve?"نعم، تأكيد الدفع":"تأكيد الرفض"}</button>
      <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
    </div>
  </form>`);
}
async function confirmReviewRequest(id,approve,note){
  const r=(DB.requests||[]).find(x=>String(x.id)===String(id));
  if(!r)return;
  if(!preview&&!hasPermission("manageEnrollments")){toast("غير مصرح لك بهذا الإجراء");return}
  try{
    if(preview){
      r.paymentStatus=approve?"paid":"rejected";
      r.reviewNote=String(note||"").trim().slice(0,300);
      r.reviewedAt=Date.now();
      if(approve&&!DB.enrollments.some(e=>e.studentId==r.studentId&&e.courseId==r.courseId)){
        DB.enrollments.push({id:r.id,studentId:r.studentId,studentName:r.studentName,courseId:r.courseId});
      }
      save();
      closeModal();render();
      toast(approve?"تم تأكيد الدفع وتفعيل الاشتراك":"تم رفض الطلب");
      return;
    }
    await window.FRAME_FB.reviewEnrollment(id,approve,note);
    closeModal();
    await syncRoleFromCloud();
    toast(approve?"تم تأكيد الدفع وتفعيل الاشتراك للطالب":"تم رفض الطلب");
  }catch(e){
    console.error("reviewEnrollment failed:",e);
    const raw=String(e?.message||e?.code||"");
    if(raw.includes("permission-denied")||raw.includes("Missing or insufficient permissions")){
      toast("لا توجد صلاحية أو قواعد Firestore غير محدثة — انشر ملف firestore.rules في Firebase Console");
    }else if(raw.includes("Request unavailable")){
      toast("الطلب غير موجود أو تم حذفه — حدّث القائمة");
    }else{
      toast("تعذّرت مراجعة الطلب — تحقق من الاتصال وقواعد Firestore");
    }
  }
}
function renderPaymentSettingsAdmin(){
  if(!paymentSettingsLoaded&&!preview){
    ensurePaymentSettings(true).then(()=>{if(view.name==="admin"&&adminSec==="paymentSettings")render()});
    return `<div class="panel"><h2>إعدادات وسائل الدفع اليدوي</h2><p class="muted">جاري تحميل الإعدادات…</p></div>`;
  }
  const ps=paymentSettingsState?normalizePaySettings(paymentSettingsState,true):normalizePaySettings(DB.paymentSettings||DEFAULT_PAY_SETTINGS,true);
  paymentSettingsState=ps;
  return `<div class="panel editor-form pay-settings-panel">
    <h2>إعدادات وسائل الدفع اليدوي</h2>
    <p class="muted">تحكّم في تفعيل وسائل الدفع (InstaPay / المحافظ الإلكترونية / فوري) وبيانات التحويل التي تظهر للطلاب داخل الموقع دون أي ارتباط بواتساب.</p>
    <div class="pay-setting-card">
      <div class="pay-setting-top">
        <div><h3>InstaPay</h3><small class="muted">عنوان الدفع (IPA) ورقم الموبايل المرتبط.</small></div>
        <label class="pay-switch"><input type="checkbox" id="ps_instapay_en" ${ps.instapayEnabled?"checked":""}><span class="pay-slider"></span></label>
      </div>
      <div class="form-grid" style="margin-top:12px">
        <div><label>عنوان الدفع (IPA)</label><input id="ps_instapay_ipa" dir="ltr" maxlength="120" value="${esc(ps.instapayIpa)}" placeholder="name@instapay"></div>
        <div><label>رقم الموبايل</label><input id="ps_instapay_phone" dir="ltr" maxlength="40" value="${esc(ps.instapayPhone)}" placeholder="01000000000"></div>
      </div>
    </div>
    <div class="pay-setting-card">
      <div class="pay-setting-top">
        <div><h3>المحافظ الإلكترونية</h3><small class="muted">أضف أو احذف أرقام فودافون كاش، اتصالات كاش، أورنج كاش، وغيرها.</small></div>
        <label class="pay-switch"><input type="checkbox" id="ps_wallet_en" ${ps.walletEnabled?"checked":""}><span class="pay-slider"></span></label>
      </div>
      <div id="ps_wallets_list" class="pay-wallets-list">
        ${(ps.walletNumbers||[]).map((w,i)=>`<div class="pay-wallet-row" data-idx="${i}">
          <select class="pw-network">${PAY_WALLET_PRESETS.map(p=>`<option ${w.network===p?"selected":""}>${esc(p)}</option>`).join("")}</select>
          <input class="pw-number" dir="ltr" maxlength="40" value="${esc(w.number)}" placeholder="01XXXXXXXXX">
          <button type="button" class="btn red sm" onclick="removeWalletSettingRow(${i})">حذف</button>
        </div>`).join("")}
      </div>
      <button type="button" class="btn ghost sm" style="margin-top:10px" onclick="addWalletSettingRow()">+ إضافة رقم محفظة</button>
    </div>
    <div class="pay-setting-card">
      <div class="pay-setting-top">
        <div><h3>فوري (Fawry)</h3><small class="muted">رقم/كود التاجر وتعليمات التحويل من الماكينة.</small></div>
        <label class="pay-switch"><input type="checkbox" id="ps_fawry_en" ${ps.fawryEnabled?"checked":""}><span class="pay-slider"></span></label>
      </div>
      <div style="margin-top:12px">
        <label>رقم / كود التاجر</label>
        <input id="ps_fawry_code" dir="ltr" maxlength="60" value="${esc(ps.fawryCodeOrPhone)}" placeholder="78945">
        <label style="margin-top:10px;display:block">تعليمات التحويل</label>
        <textarea id="ps_fawry_inst" rows="3" maxlength="1000" placeholder="مثال: توجّه لأقرب ماكينة فوري واختر خدمة دفع برقم التاجر...">${esc(ps.fawryInstructions)}</textarea>
      </div>
    </div>
    <div class="card-actions" style="margin-top:16px">
      <button type="button" class="btn green" id="ps_save_btn" onclick="savePaymentSettingsAction()">حفظ إعدادات الدفع</button>
      <button type="button" class="btn ghost" onclick="adminSec='enrollments';render()">مراجعة الطلبات المعلقة</button>
    </div>
  </div>`;
}
function collectPaymentSettingsFromForm(keepEmpty=false){
  const walletNumbers=[...document.querySelectorAll("#ps_wallets_list .pay-wallet-row")].map(row=>({
    network:String(row.querySelector(".pw-network")?.value||"فودافون كاش").trim(),
    number:String(row.querySelector(".pw-number")?.value||"").trim()
  })).filter(w=>keepEmpty?Boolean(w.network):Boolean(w.network&&w.number));
  return normalizePaySettings({
    instapayEnabled:Boolean($("#ps_instapay_en")?.checked),
    instapayIpa:$("#ps_instapay_ipa")?.value||"",
    instapayPhone:$("#ps_instapay_phone")?.value||"",
    walletEnabled:Boolean($("#ps_wallet_en")?.checked),
    walletNumbers,
    fawryEnabled:Boolean($("#ps_fawry_en")?.checked),
    fawryCodeOrPhone:$("#ps_fawry_code")?.value||"",
    fawryInstructions:$("#ps_fawry_inst")?.value||""
  },keepEmpty);
}
function addWalletSettingRow(){
  const cur=collectPaymentSettingsFromForm(true);
  if(cur.walletNumbers.length>=10){toast("الحد الأقصى 10 محافظ");return}
  cur.walletNumbers.push({network:"فودافون كاش",number:""});
  paymentSettingsState=cur;
  if(preview){DB.paymentSettings=cur}
  render();
  const inputs=document.querySelectorAll("#ps_wallets_list .pw-number");
  if(inputs.length)inputs[inputs.length-1].focus();
}
function removeWalletSettingRow(idx){
  const cur=collectPaymentSettingsFromForm(true);
  cur.walletNumbers=cur.walletNumbers.filter((_,i)=>i!==idx);
  paymentSettingsState=cur;
  if(preview){DB.paymentSettings=cur}
  render();
}
async function savePaymentSettingsAction(){
  const btn=$("#ps_save_btn");
  const payload=collectPaymentSettingsFromForm();
  if(btn){btn.disabled=true;btn.textContent="جاري الحفظ…"}
  try{
    if(preview){
      DB.paymentSettings=payload;
      paymentSettingsState=payload;
      paymentSettingsLoaded=true;
      save();
      toast("تم حفظ إعدادات الدفع (محلي)");
      render();return;
    }
    const saved=await window.FRAME_FB.savePaymentSettings(payload);
    paymentSettingsState=saved;
    paymentSettingsLoaded=true;
    toast("تم حفظ إعدادات الدفع في قاعدة البيانات");
    render();
  }catch(e){
    toast("تعذّر حفظ إعدادات الدفع — تأكد من نشر قواعد Firestore");
  }finally{
    if(btn){btn.disabled=false;btn.textContent="حفظ إعدادات الدفع"}
  }
}
function courseCard(c){
  const t=teacher(c.teacherId);
  const enrolled=session&&session.role==="student"&&isStudentEnrolled(session.id,c.id);
  const req=session&&session.role==="student"?(DB.requests||[]).find(r=>String(r.studentId)===String(session.id)&&String(r.courseId)===String(c.id)):null;
  const reqStatus=enrolled?"paid":(req?(req.paymentStatus||"pending_verification"):"");
  return `<div class="card course-card"><div class="cover ${coverTone(c.id)}">${bookmark(c)}${coverArt(c)}<span class="cover-sub">${esc(c.subject)}</span><span class="cover-pkg">${esc(c.pkg)}</span></div>
<div class="badges">${c.mandatory?'<span class="badge red">كورس إلزامي</span>':'<span class="badge grn">مرن</span>'}<span class="badge">${esc(c.grade)}</span>${enrolled?'<span class="badge grn">تم الاشتراك ✓</span>':reqStatus==="pending_verification"?'<span class="badge ps-pending">قيد المراجعة</span>':reqStatus==="rejected"?'<span class="badge ps-rejected">مرفوض</span>':""}</div>
<h3><a href="#" onclick="go('course','${esc(c.id)}');return false">${esc(c.title)}</a></h3><div class="muted">👨‍🏫 ${esc(t?t.name:"")} • ${esc(c.pkg)}</div>
<p class="desc">${esc(c.desc)} <a href="#" onclick="go('course','${esc(c.id)}');return false">عرض المزيد من التفاصيل</a></p>${c.start||c.end?`<div class="dates">${esc([c.start,c.end].filter(Boolean).join(" ← "))}</div>`:""}
<div class="price-row"><span class="price">${enrolled?"مشترك":(c.price?c.price+" جنيه":"كورس مجاني")}</span></div>
<div class="card-actions">${enrolled
  ?`<button class="btn green sm" onclick="go('course','${esc(c.id)}')">افتح الكورس ←</button>`
  :reqStatus==="pending_verification"
    ?`<button class="btn sm" onclick="go('course','${esc(c.id)}')">التفاصيل</button><button class="btn ghost sm" onclick="go('student')">قيد المراجعة</button>`
    :`<button class="btn sm" onclick="go('course','${esc(c.id)}')">الدخول للكورس</button><button class="btn green sm" onclick="subscribe('${esc(c.id)}')">${reqStatus==="rejected"?"إعادة إرسال الإثبات":(c.price?"اشترك الآن":"اشترك ببلاش")}</button>`}</div></div>`;
}
async function subscribe(id){if(!session||session.role!=="student"){modal(`<h3>لازم تسجل دخول</h3><p>سجل دخولك كطالب عشان تشترك في الكورس.</p><button class="btn google-btn" onclick="closeModal();googleSignIn()">دخول بحساب جوجل</button> <button class="btn ghost" onclick="closeModal();go('login')">تسجيل الدخول</button>`);return}
if(isStudentEnrolled(session.id,id)){toast("إنت مشترك في الكورس ده بالفعل");go("course",id);return}
if(!preview&&!isCloudUser()){toast("سجل الدخول أولاً");return}
if(course(id)&&Number(course(id).price)>0){
  requestAccess(course(id));return;
}
if(isCloudUser()){
  try{
    const rec=await window.FRAME_FB.enrollInCourse(id,session.name);
    DB.enrollments.push(rec);toast("تم الاشتراك وحفظه في قاعدة البيانات");go("course",id);return;
  }catch(e){toast("تعذّر الاشتراك في قاعدة البيانات");return}
}
DB.enrollments.push({id:Date.now(),studentId:session.id,courseId:id});save();toast("تم الاشتراك بنجاح");go("course",id)}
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
    ${h.ctaText?navBtnHtml(h.ctaText,h.ctaTarget||"register",h.ctaUrl,"btn green big"):""} <button class="btn ghost browse" onclick="openCatalog()">تصفّح الكورسات ←</button>
    ${h.showStats!==false&&(preview||DB.courses.length>0)?`<div class="stats"><div class="stat"><b>${DB.teachers.length}</b>${esc(sl.teachers||"مدرس")}</div><div class="stat"><b>${DB.courses.length}</b>${esc(sl.courses||"كورس")}</div>${preview?`<div class="stat"><b>${DB.students.length}</b>${esc(sl.students||"طالب")}</div>`:""}<div class="stat"><b>${DB.subjects.length}</b>${esc(sl.subjects||"مادة")}</div></div>`:""}</div>
    ${h.showArt!==false?`<div class="hero-art" aria-hidden="true">${h.phoneBadge==="🏆 +40 نقطة" && fl.join("")==="📚✏️💡🎯"?`<img src="/assets/study.svg" alt="">`:`<div class="phone"><div class="phone-top">${esc(b.name)}</div><div class="phone-play">▶</div><div class="phone-line w80"></div><div class="phone-line w60"></div><div class="phone-badge">${esc(h.phoneBadge||"🏆 +40 نقطة")}</div></div><div class="float f1">${esc(fl[0]||"📚")}</div><div class="float f2">${esc(fl[1]||"✏️")}</div><div class="float f3">${esc(fl[2]||"💡")}</div><div class="float f4">${esc(fl[3]||"🎯")}</div>`}</div>`:""}</div>${b.showSearchBtn!==false?finder():""}`;
  }
  if(w.type==="teachers"){
    const ts=DB.teachers.filter(t=>(!filters.grade||t.grades.includes(filters.grade))&&(!filters.track||t.tracks.includes(filters.track)));
    return `<section id="sec-teachers"><div class="sec-head"><div><h2 class="sec">${esc(w.title||"مدرسينا")}</h2>${w.subtitle?`<p class="sub">${esc(w.subtitle)}</p>`:""}</div><div class="arrows"><button class="arrow" onclick="scrollRow('trow',1)">›</button><button class="arrow" onclick="scrollRow('trow',-1)">‹</button></div></div>
    ${w.showFilters!==false?`<div class="filters"><select onchange="filters.grade=this.value;filters.track='';render()"><option value="">اختر الصف الدراسي</option>${GRADES.map(g=>`<option ${filters.grade===g?"selected":""}>${g}</option>`).join("")}</select>
    <select onchange="filters.track=this.value;render()"><option value="">اختر الشعبة العلمية</option>${(TRACKS[filters.grade]||[]).map(g=>`<option ${filters.track===g?"selected":""}>${g}</option>`).join("")}</select></div>`:""}
    <div class="carousel" id="trow">${ts.map(t=>`<div class="card teacher-card">${teacherPortrait(t)}<h3><a href="#" onclick="go('teacher','${esc(t.id)}');return false">${esc(t.name)}</a></h3><span class="badge">${esc(t.subject)}</span><p>${esc(t.bio)}</p><button class="btn sm ghost" onclick="go('teacher','${esc(t.id)}')">شوف كورساته</button></div>`).join("")||"<p>لا يوجد مدرسون بهذا الفلتر.</p>"}</div></section>`;
  }
  if(w.type==="steps"){
    const steps=SITE().steps||[];
    return `<section id="sec-steps"><h2 class="sec center">${esc(w.title||"")}</h2>${w.subtitle?`<p class="sub center">${esc(w.subtitle)}</p>`:""}<div class="steps">${steps.map((s,i)=>`<div class="step"><b class="num">${i+1}</b><div class="step-icon">${esc(s.icon)}</div><h3>${esc(s.text)}</h3></div>`).join("")}</div></section>`;
  }
  if(w.type==="subjects"){
    const subs=DB.subjects.filter((s,i,list)=>list.findIndex(x=>x.name===s.name)===i && DB.courses.some(c=>c.subject===s.name && c.grade===filters.sgrade));
    return `<section id="sec-subjects"><div class="sec-head"><div><h2 class="sec">${esc(w.title||"")}</h2>${w.subtitle?`<p class="sub">${esc(w.subtitle)}</p>`:""}</div><div class="arrows"><button class="arrow" onclick="scrollRow('srow',1)">›</button><button class="arrow" onclick="scrollRow('srow',-1)">‹</button></div></div>
    <div class="filters"><select onchange="filters.sgrade=this.value;render()">${GRADES.map(g=>`<option ${filters.sgrade===g?"selected":""}>${g}</option>`).join("")}</select></div>
    <div class="carousel" id="srow">${subs.map(s=>{const cs=DB.courses.filter(c=>c.subject===s.name&&c.grade===filters.sgrade);return `<div class="card subject-card"><div class="subject-icon">${subjectIcon(s.name)}</div><h3>${esc(s.name)}</h3><span class="badge">${esc(filters.sgrade)}</span><p class="muted">👨‍🏫 ${new Set(cs.map(c=>c.teacherId)).size} مدرس • 📚 ${cs.length} كورس</p><button class="btn sm" onclick="go('subject','${esc(s.id)}')">اعرف اكثر</button></div>`}).join("")||"<p>لا توجد مواد لهذا الصف حاليًا.</p>"}</div></section>`;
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
  if(!preview&&!cloudState.loaded){
    const msg=cloudState.failed
      ?(cloudState.errorCode==="permission-denied"
        ?"قاعدة البيانات متصلة لكن صلاحيات القراءة مقفولة. الصق محتوى ملف firestore.rules في تبويب Rules داخل Firestore Database واضغط Publish ثم أعد المحاولة."
        :cloudState.offline
          ?"تعذّر الاتصال بقاعدة بيانات Firestore. تأكد من تفعيل Firestore Database في مشروع Firebase ثم أعد المحاولة."
          :"تعذّر تحميل المنصة. تحقق من الاتصال.")
      :"جاري تحميل المنصة…";
    return `<div class="wrap panel" role="status">${msg}${cloudState.failed?' <button class="btn" onclick="location.reload()">إعادة المحاولة</button>':""}</div>`;
  }
  const widgets=(SITE().widgets||[]).filter(w=>preview||!["teachers","subjects","courses"].includes(w.type)||(w.type==="teachers"?DB.teachers.length:DB.courses.length));
  return `<div class="wrap">${widgets.map(renderWidget).join("")}</div>`;
}
function savedKey(){
  return "frame_saved_"+(session ? session.role+"_"+session.id : "visitor");
}
function savedCourses(){
  try{const arr=JSON.parse(localStorage.getItem(savedKey())||"[]");return new Set(Array.isArray(arr)?arr:[])}catch{return new Set()}
}
function bookmark(c){
  const saved=savedCourses().has(String(c.id));
  return `<button class="bookmark" data-course="${esc(c.id)}" aria-label="حفظ ${esc(c.title)}" aria-pressed="${saved}" onclick="toggleSaved(this)">
    <svg viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 4Q6 3 7 3H17Q18 3 18 4V21L12 16L6 21Z"/></svg></button>`;
}
function toggleSaved(btn){
  const saved=savedCourses(),id=btn.dataset.course;
  if(saved.has(id))saved.delete(id);else saved.add(id);
  localStorage.setItem(savedKey(),JSON.stringify([...saved]));
  btn.setAttribute("aria-pressed",saved.has(id));
  if(filters.savedOnly)filterCoursesPage();
  toast(saved.has(id)?"اتحفظ في المفضلة على الجهاز ده":"تمت الإزالة من المفضلة");
}
function matchingCourses(){
  const normalize=s=>String(s).trim().toLowerCase().replace(/[أإآ]/g,"ا").replace(/[ً-ْـ]/g,"");
  const words=normalize(filters.cq).split(/\s+/),saved=savedCourses();
  return DB.courses.filter(c=>{
    if(filters.cgrade && c.grade!==filters.cgrade)return false;
    if(filters.savedOnly && !saved.has(String(c.id)))return false;
    if(filters.freeOnly && Number(c.price)!==0)return false;
    const text=normalize([c.title,c.subject,c.pkg,c.grade,teacher(c.teacherId)?.name].join(" "));
    return words.every(w=>text.includes(w));
  });
}
function resetCatalog(){
  Object.assign(filters,{cq:"",cgrade:"",freeOnly:false,savedOnly:false});
}
function openCatalog(saved=false){
  resetCatalog();
  filters.savedOnly=saved;
  go("courses");
}
function finder(){
  return `<form class="finder" role="search" onsubmit="event.preventDefault();go('courses')">
    <label><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>
    <input type="search" aria-label="البحث عن كورس" placeholder="ابحث عن مادة أو مدرّس..." value="${esc(filters.cq)}" oninput="filters.cq=this.value;refreshFinder()"></label>
    <select aria-label="الصف الدراسي" onchange="filters.cgrade=this.value;refreshFinder()"><option value="">كل الصفوف</option>${GRADES.map(g=>`<option ${filters.cgrade===g?"selected":""}>${esc(g)}</option>`).join("")}</select>
    <button class="btn" type="submit">عرض النتائج <span aria-live="polite" id="found">${matchingCourses().length}</span> ←</button>
  </form>`;
}
function refreshFinder(){
  filters.freeOnly=filters.savedOnly=false;
  $("#found").textContent=matchingCourses().length;
}
function coursesGridHtml(){
  if(!DB.courses.length)return `<div class="empty-state"><h3>لا توجد كورسات منشورة حاليًا</h3></div>`;
  const list=matchingCourses();
  return `<p class="result-count" role="status">${list.length} كورس</p>`+(list.map(courseCard).join("")||
    `<div class="empty-state"><h3>${filters.savedOnly&&!savedCourses().size?"لسه ما حفظتش كورسات":"مفيش كورسات مطابقة"}</h3>
    <p>${filters.savedOnly?"اضغط على علامة الحفظ في بطاقة الكورس عشان تلاقيه هنا.":"جرّب مادة أو صف تاني."}</p>
    <button class="btn" onclick="openCatalog()">كل الكورسات</button></div>`);
}
function filterCoursesPage(){
  const el=$("#coursesGrid");
  if(el)el.innerHTML=coursesGridHtml();
}
function switchOption(btn,key){
  filters[key]=!filters[key];
  btn.setAttribute("aria-pressed",filters[key]);
  filterCoursesPage();
}
function coursesPage(){
  return `<main class="wrap catalog"><h1>استكشف الكورسات</h1>
    <div class="filters"><input type="search" aria-label="البحث عن كورس" placeholder="اسم الكورس أو المادة أو المدرّس" value="${esc(filters.cq)}" oninput="filters.cq=this.value;filterCoursesPage()">
    <select aria-label="الصف الدراسي" onchange="filters.cgrade=this.value;filterCoursesPage()"><option value="">كل الصفوف</option>${GRADES.map(g=>`<option ${filters.cgrade===g?"selected":""}>${esc(g)}</option>`).join("")}</select>
    <button class="tab" aria-pressed="${!!filters.freeOnly}" onclick="switchOption(this,'freeOnly')">مجاني فقط</button>
    <button class="tab" aria-pressed="${!!filters.savedOnly}" onclick="switchOption(this,'savedOnly')">المفضلة</button>
    <button class="clear" onclick="openCatalog()">مسح الفلاتر</button></div>
    <div class="grid courses-grid" id="coursesGrid">${coursesGridHtml()}</div></main>`;
}
function toggleMenu(){
  const bar=$(".hbar");
  $(".menu-toggle").setAttribute("aria-expanded",bar.classList.toggle("expanded"));
}
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){
    if($("#modal").hasChildNodes())closeModal();
    else if($(".hbar.expanded"))toggleMenu();
  }
});

function teacherPortrait(t){
  const image=(src,cls,alt)=>mediaImage(src)
    ? `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}">` : "";
  return `<div class="portrait teacher-art">
    ${image(t.coverImage,"teacher-cover","")}
    <span>${image(t.profileImage,"teacher-photo",t.name)||esc(t.name?.[0]||"؟")}</span>
  </div>`;
}

function teacherEditor(t){
  const picker=(field,label,tip)=>`<div class="image-row">
    <div><b>${label}</b><small>${tip}</small></div>
    <label class="btn ghost sm">اختيار صورة<input type="file" aria-label="${label}" accept="image/jpeg,image/png,image/webp" data-field="${field}" onchange="pickTeacherImage(this)"></label>
    <button type="button" class="clear" data-remove="${field}" onclick="changeTeacherImage(this.form,this.dataset.remove,'')" ${t[field]?"":"disabled"}>إزالة</button>
  </div>`;
  return `<form class="teacher-editor" data-id="${esc(t.id)}" onsubmit="event.preventDefault();saveTeacherEditor(this)">
    <h2>${guard("admin")?"صور "+esc(t.name):"ملفي"}</h2>
    <div class="teacher-preview">${teacherPortrait(t)}</div>
    <fieldset>
      ${picker("coverImage","صورة الغلاف","صورة أفقية عريضة")}
      ${picker("profileImage","الصورة الشخصية","صورة مربعة والوجه في المنتصف")}
      <small>JPG أو PNG أو WebP حتى 10 ميجابايت للصورة. الصور المحفوظة تظهر للزوار.</small>
      ${guard("teacher")?`<label>الاسم<input name="teacherName" required maxlength="120" value="${esc(t.name)}"></label>
      <label>المادة<input name="subject" required maxlength="100" value="${esc(t.subject)}"></label>
      <label>نبذة<textarea name="bio" maxlength="1000">${esc(t.bio)}</textarea></label>`:""}
      <p role="status">${isCloudAdmin()?"الحفظ في قاعدة البيانات":"الحفظ محلي على هذا الجهاز"}</p>
      <button class="btn green">حفظ التغييرات</button>
      <button type="button" class="btn ghost" onclick="this.closest('#modal')?closeModal():render()">إلغاء</button>
    </fieldset>
  </form>`;
}
function editTeacherImages(id){
  const t=teacher(id);
  if(guard("admin")&&t)modal(teacherEditor(t));
}
function changeTeacherImage(form,key,value){
  const t=teacher(form.dataset.id);
  if(!t)return;
  form.pendingImages={...form.pendingImages,[key]:value};
  form.querySelector(".teacher-preview").innerHTML=teacherPortrait({...t,...form.pendingImages});
  form.querySelector(`[data-remove="${key}"]`).disabled=!value;
}
async function pickTeacherImage(input){
  const file=input.files[0],form=input.form,key=input.dataset.field;
  input.value="";
  if(!file)return;
  if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>10*1024*1024){
    toast("اختار صورة JPG أو PNG أو WebP حتى 10 ميجابايت");return;
  }
  const group=form.querySelector("fieldset");
  group.disabled=true;
  let bitmap;
  try{
    bitmap=await createImageBitmap(file);
    const cover=key==="coverImage",limit=cover?150000:50000;
    const canvas=document.createElement("canvas");
    const scale=Math.min(1,(cover?1080:360)/bitmap.width,(cover?540:360)/bitmap.height);
    canvas.width=Math.max(1,Math.round(bitmap.width*scale));
    canvas.height=Math.max(1,Math.round(bitmap.height*scale));
    const ctx=canvas.getContext("2d");
    ctx.fillStyle="#fff";
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
    for(const quality of [.88,.75,.6,.45,.3]){
      const src=canvas.toDataURL("image/jpeg",quality);
      if(src.length<=limit){
        changeTeacherImage(form,key,src);
        return;
      }
    }
    toast("الصورة كبيرة بعد الضغط، جرّب صورة أصغر");
  }catch{toast("تعذّر قراءة الصورة، جرّب ملف تاني")}
  finally{bitmap?.close();group.disabled=false}
}
async function saveTeacherEditor(form){
  const id=form.dataset.id,t=teacher(id),patch={...form.pendingImages};
  if(!t||(!guard("admin")&&!(guard("teacher")&&String(session.id)===id)))return;
  if(guard("teacher")){
    for(const [key,field] of [["name","teacherName"],["subject","subject"],["bio","bio"]]){
      patch[key]=form.elements.namedItem(field).value.trim();
    }
    if(!patch.name||!patch.subject){toast("أدخل الاسم والمادة");return}
  }
  if(!Object.keys(patch).length){toast("اختار صورة أو احذف الصورة الحالية");return}
  const cloud=!preview;
  if(cloud){
    if(!hasPermission("manageCourses")){toast("لا تملك صلاحية تعديل بيانات المدرس");return}
    const group=form.querySelector("fieldset");
    group.disabled=true;
    try{
      const status=form.querySelector("[role=status]");
      let usedFallback=false;
      for(const key of ["profileImage","coverImage"]){
        if(patch[key]){
          const raw=patch[key];
          try{
            const blob=await (await fetch(raw)).blob();
            patch[key]=await window.FRAME_FB.uploadMedia(blob,"images",n=>{if(status)status.textContent="جاري رفع الصورة "+n+"%"});
          }catch(uploadErr){
            console.warn("Storage upload failed for teacher image, falling back to compressed JPEG:",uploadErr);
            const limit=key==="coverImage"?150000:50000;
            if(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(raw)&&raw.length<=limit){
              patch[key]=raw;
              usedFallback=true;
            }else throw uploadErr;
          }
        }
      }
      await window.FRAME_FB.updateTeacherImages(id,patch);
      if(usedFallback)form._usedFallback=true;
    }
    catch(err){
      console.error("saveTeacherEditor failed:",err);
      const code=String(err?.code||"");
      const msg=String(err?.message||"");
      if(code==="permission-denied"||msg.includes("Missing or insufficient permissions")){
        toast("تم رفض حفظ الصورة من قواعد Firestore — انشر أحدث firestore.rules وتأكد من صلاحية حسابك");
      }else if(code==="storage/unauthorized"||msg.includes("storage/unauthorized")){
        toast("لا تملك صلاحية الرفع في Firebase Storage — راجع storage.rules");
      }else if(code==="storage/bucket-not-found"||code==="storage/object-not-found"){
        toast("Firebase Storage غير مفعّل على المشروع بعد");
      }else{
        toast("تعذّر حفظ الصور على المنصة. راجع صلاحيات وقواعد Firebase");
      }
      return;
    }
    finally{group.disabled=false}
    Object.assign(t,patch);
  }else{
    const index=DB.teachers.indexOf(t);
    DB.teachers[index]={...t,...patch};
    if(!save()){DB.teachers[index]=t;return}
  }
  closeModal();render();toast(cloud?"تم حفظ الصور على المنصة":"تم الحفظ على الجهاز");
}
function teacherPage(id){const t=teacher(id);if(!t)return home();const cs=DB.courses.filter(c=>c.teacherId==id);
return `<div class="wrap"><div class="panel teacher-profile">${teacherPortrait(t)}<h1>${esc(t.name)}</h1><span class="badge">${esc(t.subject)}</span>${t.grades.map(g=>`<span class="badge">${esc(g)}</span>`).join("")}<p>${esc(t.bio)}</p><p><b>${cs.length}</b> كورس • <b>${DB.enrollments.filter(e=>cs.some(c=>c.id==e.courseId)).length}</b> اشتراك</p></div>
<h2 class="sec">كورسات المدرس</h2><div class="grid">${cs.map(courseCard).join("")||"<p>لا توجد كورسات بعد.</p>"}</div></div>`}
function subjectPage(id){const s=DB.subjects.find(x=>x.id==id);if(!s)return home();const cs=DB.courses.filter(c=>c.subject===s.name&&c.grade===filters.sgrade);
return `<div class="wrap"><h1>${esc(s.name)} — ${esc(filters.sgrade)}</h1><div class="grid">${cs.map(courseCard).join("")||"<p>لا توجد كورسات في المادة دي حاليًا.</p>"}</div></div>`}
function coursePage(id){const c=course(id);if(!c)return home();const t=teacher(c.teacherId);const enrolled=session&&session.role==="student"&&isStudentEnrolled(session.id,id);
let body="";
if(courseTab==="about"&&!preview){
  body=c.lessons.map((lesson,i)=>`<div class="lesson"><strong>${lesson.pdf?'<span class="badge">PDF</span> ':""}${esc(lesson.title)}</strong><div class="parts">
    ${lesson.pdf?`<button class="btn green sm" data-id="${esc(c.id)}" onclick="playLesson(this.dataset.id,${i})">📄 فتح ملف PDF</button>`:lesson.video?`<button class="btn sm" data-id="${esc(c.id)}" onclick="playLesson(this.dataset.id,${i})">▶ مشاهدة الشرح</button>`:"المحتوى غير متاح حاليًا"}
    </div></div>`).join("")||"<p>لم تُنشر دروس لهذا الكورس بعد.</p>";
}
if(courseTab==="about"&&preview)body=c.lessons.map((l,i)=>`<div class="lesson"><b>${esc(l.title)}</b><div class="parts">${l.parts.map(p=>`<button class="btn ghost sm" onclick="lessonPart('${esc(c.id)}',${i},'${esc(p)}')">${esc(p)}</button>`).join("")}</div></div>`).join("");
if(courseTab==="forum")body=DB.forum.filter(f=>f.courseId==id).map(f=>`<div class="lesson"><b>${esc(f.author)}</b><p>${esc(f.text)}</p>${f.reply?`<p>↩ ${esc(f.reply)}</p>`:""}</div>`).join("")+`<textarea id="fq" placeholder="اكتب سؤالك..."></textarea><br><button class="btn sm" onclick="askForum('${esc(id)}')">انشر السؤال</button>`;
if(courseTab==="live")body=DB.sessions.filter(s=>s.courseId==id).map(s=>`<div class="lesson"><b>${esc(s.title)}</b><div>${esc(s.when)}</div><button class="btn sm" onclick="toast('الجلسة التجريبية هتبدأ في موعدها')">انضم للجلسة</button></div>`).join("")||"<p>لا توجد جلسات مباشرة مجدولة.</p>";
const courseAssess=(DB.assessments||[]).filter(a=>String(a.courseId)===String(id));
if(courseTab==="exams"){
  body=courseAssess.length?courseAssess.map(a=>{
    const safeLink=a.link&&/^https?:\/\//i.test(a.link)?a.link:"";
    const qCnt=Array.isArray(a.questions)?a.questions.length:0;
    return `<div class="assess-card">
      <div class="assess-card-head">
        <h3>${esc(a.title)}</h3>
        <div class="badges">
          <span class="badge ${a.type==="امتحان"?"red":"grn"}">${esc(a.type)}</span>
          <span class="badge">${esc(a.totalPoints||0)} درجة</span>
          ${qCnt?`<span class="badge">${qCnt} سؤال</span>`:""}
          ${a.dueDate?`<span class="badge">الموعد: ${esc(a.dueDate)}</span>`:""}
        </div>
      </div>
      ${a.description?`<p class="muted" style="margin:0">${esc(a.description)}</p>`:""}
      <div class="card-actions">
        ${(enrolled||preview)?`<button type="button" class="btn green sm" onclick="openAssessmentModal('${esc(a.id)}')">${a.type==="امتحان"?"بدء الامتحان":"حل / تسليم الواجب"}</button>`:`<span class="muted">اشترك في الكورس لفتح ${esc(a.type)}</span>`}
        ${safeLink&&(enrolled||preview)?`<a class="btn ghost sm" href="${esc(safeLink)}" target="_blank" rel="noopener noreferrer">فتح الرابط ↗</a>`:""}
      </div>
    </div>`;
  }).join(""):"<p>لا توجد واجبات أو امتحانات مضافة لهذا الكورس بعد.</p>";
}
return `<div class="wrap"><div class="panel"><div class="cover ${coverTone(c.id)}">${coverArt(c)}<span class="cover-sub">${esc(c.subject)}</span></div><h1>${esc(c.title)}</h1>
${c.mandatory?'<span class="badge red">إلزامي — متابعة بمواعيد</span>':'<span class="badge grn">مرن — ذاكر براحتك</span>'}<span class="badge">${esc(c.grade)}</span>
<p>${esc(c.desc)}</p><p>المدرس: ${t?`<a href="#" onclick="go('teacher','${esc(t.id)}');return false">${esc(t.name)}</a>`:"—"} ${esc([c.start,c.end].filter(Boolean).join(" ← "))}</p>
<div class="price">${c.price?c.price+" جنيه":"مجاني"}</div>
${enrolled?'<span class="badge grn">مشترك</span>':`<button class="btn green" onclick="subscribe('${esc(c.id)}')">${c.price?"اشترك الآن":"اشترك ببلاش"}</button>`}</div>
<div class="tabs">${[["about","عن الكورس"],...(courseAssess.length||preview?[["exams","الواجبات والامتحانات"]]:[]),["forum","المنتدى"],["live","الجلسات المباشرة"]].filter(x=>preview||x[0]!=="live").map(x=>`<button class="tab ${courseTab===x[0]?"on":""}" onclick="courseTab='${x[0]}';render()">${x[1]}</button>`).join("")}</div>${body}</div>`}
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
    await loadSecondaryPublicIfNeeded(true);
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
    await loadSecondaryPublicIfNeeded(true);
    closeModal();toast("تم تسليم الواجب وحفظه +5 نقاط");return;
  }catch(e){toast("تعذّر تسليم الواجب");return}
}
if(session&&session.role==="student")DB.results.push({id:Date.now(),studentId:session.id,courseId:cid,type:"واجب",title:c.title,score:null,total:10});
addPoints(5);save();closeModal();toast("تم تسليم الواجب +5 نقاط")}
async function askForum(cid){if(!preview&&!isCloudUser()){go("login");return}const v=$("#fq").value.trim();if(!v)return;
if(isCloudUser()&&cloudState.hasCloudData){
  try{
    await window.FRAME_FB.postForumQuestion(cid,v);
    await loadSecondaryPublicIfNeeded(true);
    toast("تم نشر السؤال في المنتدى");return;
  }catch(e){toast("تعذّر نشر السؤال");return}
}
if(cloudState.hasCloudData&&!isCloudUser()){toast("سجّل دخولك بحساب جوجل لنشر سؤال");return}
DB.forum.push({id:Date.now(),courseId:cid,author:session?session.name:"زائر",text:v,reply:""});save();render()}
function loginPage(){if(!preview)return googleAccount("login");return `<div class="wrap"><div class="panel" style="max-width:480px;margin:30px auto"><h1>تسجيل الدخول</h1>${SITE().branding.showDemoButtons!==false?`<button class="btn ghost sm" onclick="demoLogin('admin')">تجربة الأدمن</button> <button class="btn ghost sm" onclick="demoLogin('teacher')">تجربة المدرس</button>`:""}
<button class="btn google-btn big-google" style="width:100%;justify-content:center;margin-bottom:14px" onclick="googleSignIn()"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg><span>المتابعة بحساب جوجل</span></button>
<div class="divider-or"><span>أو الدخول التجريبي المحلي</span></div>
<label>رقم الموبايل</label><input id="ph" style="width:100%" placeholder="01000000001">
<label>كلمة المرور</label><input id="pw" type="password" style="width:100%" placeholder="••••••">
<p><button class="btn ghost sm" onclick="let p=document.getElementById('pw');p.type=p.type==='password'?'text':'password'">إظهار/إخفاء</button>
<button class="btn ghost sm" onclick="toast('هنبعت لك كود استرجاع على موبايلك (تجريبي)')">نسيت كلمة المرور؟</button></p>
<button class="btn green" style="width:100%" onclick="doLogin()">دخول</button>
<div class="panel"><b>حسابات تجريبية محلية:</b><br>طالب: 01000000001<br>مدرس (أحمد الشاذلي): 01000000002<br>أدمن: admin</div>
<p>لسه معندكش حساب؟ <a href="#" onclick="go('register');return false">حساب جديد</a></p></div></div>`}
function doLogin(){if(!preview)return;const ph=$("#ph").value.trim(),pw=$("#pw").value;
if(ph==="admin"){setSession({role:"admin",name:"الأدمن"});go("admin");return}
const t=DB.teachers.find(x=>x.phone===ph);if(t){setSession({role:"teacher",id:t.id,name:t.name});go("teacherPanel");return}
const s=DB.students.find(x=>x.phone===ph);if(s){if(s.status!=="مفعّل"){toast("حسابك لسه قيد المراجعة");return}setSession({role:"student",id:s.id,name:s.name});go("student");return}
toast("بيانات الدخول غير صحيحة")}
let regStep=1,regData={};
function registerPage(){if(!preview)return googleAccount("register");const steps=[`<label>الاسم الأول</label><input id="r1"><label>الاسم الثاني</label><input id="r2"><label>الاسم الثالث</label><input id="r3"><label>الاسم الرابع</label><input id="r4">`,
`<label>رقم الموبايل</label><input id="rph"><label>الصف الدراسي</label><select id="rgr">${GRADES.map(g=>`<option>${g}</option>`).join("")}</select><label>الرقم القومي</label><input id="rnid">`,
`<label>كلمة المرور</label><input id="rpw" type="password"><p>طلبك هيتراجع ويتفعل من الإدارة، وتقدر تتابع حالته بتسجيل الدخول.</p>`];
return `<div class="wrap"><div class="panel modal-box" style="margin:30px auto"><h1>حساب جديد</h1>
<div class="progress"><i style="width:${regStep*33}%"></i></div><p>خطوة ${regStep} من 3</p>${steps[regStep-1]}<br>
${regStep>1?`<button class="btn ghost" onclick="regStep--;render()">رجوع</button>`:""}
<button class="btn green" onclick="regNext()">${regStep<3?"التالي":"إرسال الطلب"}</button></div></div>`}
function regNext(){if(regStep===1){regData.name=[$("#r1").value,$("#r2").value,$("#r3").value,$("#r4").value].join(" ").trim();if(regData.name.length<3){toast("اكتب اسمك");return}}
if(regStep===2){regData.phone=$("#rph").value.trim();regData.grade=$("#rgr").value;if(!regData.phone){toast("اكتب رقم الموبايل");return}}
if(regStep===3){DB.students.push({id:Date.now(),name:regData.name,phone:regData.phone,password:$("#rpw").value||"",grade:regData.grade,status:"قيد المراجعة",points:0});save();regStep=1;toast("تم إرسال طلب التسجيل، قيد المراجعة");go("login");return}
regStep++;render()}
async function submitJoinForm(){
  const name=$("#jn").value.trim(),phone=$("#jph").value.trim(),job=$("#job").value;
  if(!name||!phone){toast("اكتب الاسم ورقم الموبايل");return}
  if(isCloudUser()){
    try{await window.FRAME_FB.submitJoin({name,phone,job});toast("تم إرسال طلب الانضمام وحفظه");go("home");return}catch(e){toast("تعذّر إرسال الطلب");return}
  }
  DB.join.push({id:Date.now(),name,phone,job,status:"جديد"});save();toast("تم إرسال طلب الانضمام (محلي)");go("home");
}
function joinPage(){if(!preview&&!isCloudUser())return googleAccount();return `<div class="wrap"><div class="panel modal-box" style="margin:30px auto"><h1>انضم لفريق المنصة</h1>
<label>الوظيفة</label><select id="job"><option>مدرس</option><option>مساعد مدرس</option><option>دعم فني</option></select>
<label>الاسم بالكامل</label><input id="jn"><label>رقم الموبايل</label><input id="jph"><br>
${isCloudUser()?"":`<p class="muted">لحفظ طلبك في قاعدة البيانات، سجّل دخولك بجوجل أولاً.</p>`}
<button class="btn green" onclick="submitJoinForm()">إرسال</button></div></div>`}
async function saveOwnStudentProfile(){
  const name=$("#spName").value.trim(),grade=$("#spGrade").value;
  if(!name){toast("اكتب اسمك");return}
  if(isCloudUser()){
    if(window.FRAME_FB?.user&&!window.FRAME_FB.user.emailVerified){
      toast("يرجى تفعيل بريدك الإلكتروني أولاً قبل تعديل البيانات");return;
    }
    try{
      await window.FRAME_FB.updateOwnProfile({name,grade});
      session.name=name;session.grade=grade;
    }catch(e){
      console.error("updateOwnProfile failed:",e);
      const raw=String(e?.message||"");
      let msg="";
      if(raw&&!raw.startsWith("{"))msg=raw;
      else if(raw.includes("permission-denied")||raw.includes("Missing or insufficient permissions"))msg="لا توجد صلاحية لحفظ البيانات — تأكد من تفعيل بريدك الإلكتروني وقواعد Firestore";
      toast(msg||"تعذّر تحديث البيانات");return;
    }
    toast("تم تحديث بياناتك في قاعدة البيانات");render();return;
  }
  const s=student(session.id);if(s){s.name=name;s.grade=grade;session.name=name;save();toast("تم التحديث");render()}
}
function studentPage(){if(!session||session.role!=="student")return loginPage();
const isG=isCloudUser();
const s=isG?{id:session.id,name:(window.FRAME_FB.profile&&window.FRAME_FB.profile.name)||session.name,grade:(window.FRAME_FB.profile&&window.FRAME_FB.profile.grade)||session.grade||"الثالث الثانوي",points:(window.FRAME_FB.profile&&window.FRAME_FB.profile.points)||session.points||0}:student(session.id);
if(!s)return loginPage();
const mySeen=new Set();
const my=DB.enrollments.filter(e=>String(e.studentId)===String(s.id)).map(e=>course(e.courseId)).filter(c=>{if(!c||mySeen.has(String(c.id)))return false;mySeen.add(String(c.id));return true});
const unreadNotifs=getUnreadStudentNotifications();
const notifBannerHtml=unreadNotifs.length?`<div class="enroll-notif-list">${unreadNotifs.map(n=>`<div class="enroll-notif-banner ${n.kind==="rejected"?"is-rejected":""}">
  <div>
    <b>${n.kind==="enrolled"?"🎉 ":"⚠ "}${esc(n.title)}</b>
    <div style="font-size:13px;margin-top:2px">${esc(n.text)}</div>
  </div>
  <div class="card-actions">
    ${n.kind==="enrolled"&&n.courseId?`<button type="button" class="btn green sm" onclick="markNotificationRead('${esc(n.id)}','${esc(n.courseId)}')">افتح الكورس ←</button>`:""}
    <button type="button" class="btn ghost sm" onclick="markNotificationRead('${esc(n.id)}')">إخفاء</button>
  </div>
</div>`).join("")}</div>`:"";
const unverified=isG&&window.FRAME_FB.user&&!window.FRAME_FB.user.emailVerified;
const verifyBox=unverified?`<div class="verify-banner"><span>⚠ يرجى تفعيل بريدك الإلكتروني (${esc(session.email||"")}) لحفظ تعديلات ملفك الشخصي وحماية حسابك.</span><span class="card-actions"><button class="btn sm" onclick="resendVerifyAction()">إعادة إرسال الرابط</button><button class="btn green sm" onclick="checkVerifiedAction()">تحققت — تحديث</button></span></div>`:"";
return `<div class="wrap"><h1>أهلًا ${esc(s.name)}</h1><p><span class="badge">${esc(s.grade)}</span> <span class="badge grn">${s.points||0} نقطة</span>${isG?` <span class="badge">${unverified?"بانتظار التفعيل":"حساب مفعّل"}</span>`:""}</p>${notifBannerHtml}${verifyBox}
<div class="panel editor-form"><h3>تعديل بياناتي</h3><div class="form-grid"><div><label>الاسم</label><input id="spName" value="${esc(s.name)}"></div><div><label>الصف الدراسي</label><select id="spGrade">${GRADES.map(g=>`<option ${s.grade===g?"selected":""}>${g}</option>`).join("")}</select></div></div><br><button class="btn green sm" onclick="saveOwnStudentProfile()">حفظ البيانات</button></div>
${(DB.requests||[]).filter(r=>String(r.studentId)===String(s.id)).map(r=>{
  const isPaidOrEnrolled=isStudentEnrolled(s.id,r.courseId)||r.paymentStatus==="paid"||r.paymentStatus==="approved";
  const st=isPaidOrEnrolled?"paid":(r.paymentStatus||"pending_verification");
  const stMeta=PAY_STATUS_META[st]||PAY_STATUS_META.pending_verification;
  const mMeta=r.paymentMethod&&PAY_METHOD_META[r.paymentMethod]?PAY_METHOD_META[r.paymentMethod]:null;
  const cObj=course(r.courseId);
  return `<div class="lesson pay-student-row"><div><b>${isPaidOrEnrolled?"اشتراك مفعّل: ":"طلب اشتراك: "}${esc(cObj?.title||"كورس")}</b><div class="badges" style="margin-top:4px">${mMeta?`<span class="badge ${mMeta.cls}">${esc(mMeta.label)}</span>`:""}<span class="badge ${stMeta.cls}">${esc(stMeta.label)}</span>${(r.paymentReference||r.reference)?`<span class="badge mono" dir="ltr">${esc(r.paymentReference||r.reference)}</span>`:""}${r.senderPhone?`<span class="badge mono" dir="ltr">${esc(r.senderPhone)}</span>`:""}</div>${r.reviewNote?`<small class="muted" style="display:block;margin-top:4px">${esc(r.reviewNote)}</small>`:""}</div>${isPaidOrEnrolled&&cObj?`<button type="button" class="btn green sm" onclick="go('course','${esc(cObj.id)}')">افتح الكورس ←</button>`:st==="rejected"&&cObj?`<button type="button" class="btn sm" onclick="requestAccess(course('${esc(cObj.id)}'))">إعادة إرسال الإثبات</button>`:""}</div>`;
}).join("")}
${(DB.support||[]).filter(t=>String(t.ownerUid)===String(s.id)).length?`<h2 class="sec">تذاكر الدعم والردود</h2>${(DB.support||[]).filter(t=>String(t.ownerUid)===String(s.id)).map(t=>`<div class="lesson pay-student-row"><div style="width:100%"><div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px"><b>${esc(t.category||"دعم")}: ${esc(String(t.text||"").slice(0,90))}${String(t.text||"").length>90?"…":""}</b><span class="badge ${t.status==="مغلقة"?"grn":""}">${esc(t.status||"مفتوحة")}</span></div>${t.reply?`<p style="margin:6px 0 0;padding:8px 10px;border-radius:10px;background:var(--soft);border:1px solid var(--stroke)"><b>رد الإدارة:</b> ${esc(t.reply)}</p>`:`<small class="muted" style="display:block;margin-top:4px">بانتظار رد الدعم…</small>`}</div></div>`).join("")}`:""}
<h2 class="sec">كورساتي</h2>${isG?`<button class="btn ghost sm" onclick="syncRoleFromCloud()">تحديث الاشتراكات</button>`:""}<div class="grid">${my.map(courseCard).join("")||"<p>لسه مشتركتش في كورسات.</p>"}</div>
<h2 class="sec">نتائجي</h2><div class="panel tbl"><table><tr><th>النوع</th><th>العنوان</th><th>النتيجة</th></tr>${DB.results.filter(r=>r.studentId==s.id).map(r=>`<tr><td>${esc(r.type)}</td><td>${esc(r.title)}</td><td>${r.score==null?"قيد التصحيح":r.score+" / "+r.total}</td></tr>`).join("")}</table></div></div>`}
function modal(html){$("#modal").innerHTML=`<div class="overlay" onclick="if(event.target===this)closeModal()"><div class="modal-box">${html}</div></div>`}
function closeModal(){const url=$("#modal form")?.objectUrl;if(url)URL.revokeObjectURL(url);if(checkoutState.previewUrl){try{URL.revokeObjectURL(checkoutState.previewUrl)}catch{}checkoutState.previewUrl="";checkoutState.file=null}$("#modal").innerHTML=""}
function searchModal(){modal(`<h3>ابحث في الكورسات</h3><input id="sq" style="width:100%" placeholder="اسم الكورس أو المادة أو المدرس" oninput="searchRes(this.value)"><div id="sres"></div>`);searchRes("");$("#sq").focus()}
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
function supportModal(){if(!preview&&!isCloudUser()){modal(googleAccount());return}modal(`<h3>تواصل مع الدعم</h3><label>الاسم</label><input id="sn"><label>رقم الموبايل أو البريد</label><input id="sc">
<label>نوع المشكلة</label><select id="scat"><option>اشتراك</option><option>حساب</option><option>كورس</option><option>أخرى</option></select>
<label>رسالتك</label><textarea id="st"></textarea>${isCloudUser()?"":`<p class="muted">لحفظ التذكرة في قاعدة البيانات سجّل دخولك بجوجل أولاً.</p>`}<br><button class="btn green" onclick="submitSupportForm()">إرسال</button>`)}

let supportFilterStatus="",supportFilterQ="";
function setSupportFilterStatus(v){supportFilterStatus=v;render()}
function filterSupportTable(v){
  supportFilterQ=v;
  const wrap=document.getElementById("supportTableWrap");
  if(!wrap){render();return}
  wrap.innerHTML=renderSupportRowsHtml();
}
function renderSupportRowsHtml(){
  const q=String(supportFilterQ||"").trim().toLowerCase();
  const rows=(DB.support||[]).filter(t=>{
    if(supportFilterStatus&&t.status!==supportFilterStatus)return false;
    if(q){
      const hay=[t.name,t.contact,t.category,t.text,t.reply,t.ownerUid].filter(Boolean).join(" ").toLowerCase();
      if(!hay.includes(q))return false;
    }
    return true;
  });
  return `<div class="tbl"><table><thead><tr><th>الطالب</th><th>التواصل</th><th>النوع</th><th>الرسالة</th><th>رد الإدارة</th><th>الحالة</th><th>إجراءات</th></tr></thead><tbody>
    ${rows.map(r=>`<tr>
      <td><b>${esc(r.name||"—")}</b>${!preview&&r.ownerUid?`<br><code class="enroll-uid" dir="ltr">${esc(r.ownerUid)}</code>`:""}</td>
      <td dir="ltr">${esc(r.contact||"—")}</td>
      <td><span class="badge">${esc(r.category||"—")}</span></td>
      <td style="min-width:170px">${esc(r.text||"—")}</td>
      <td style="min-width:150px">${r.reply?esc(r.reply):`<span class="muted">لا يوجد رد بعد</span>`}</td>
      <td><span class="badge ${r.status==="مغلقة"?"grn":""}">${esc(r.status||"مفتوحة")}</span></td>
      <td>
        <div class="card-actions" style="gap:4px">
          <button type="button" class="btn green sm" onclick="replySupportModal('${esc(r.id)}')">${r.reply?"تعديل الرد":"رد"}</button>
          <button type="button" class="btn sm" onclick="manualEnrollFromTicketModal('${esc(r.id)}')">+ إضافة لكورس</button>
          <button type="button" class="btn ${r.status==="مفتوحة"?"ghost":"green"} sm" onclick="setStatus('support','${esc(r.id)}','${r.status==="مفتوحة"?"مغلقة":"مفتوحة"}')">${r.status==="مفتوحة"?"إغلاق":"إعادة فتح"}</button>
          <button type="button" class="btn red sm" onclick="confirmDelItem('support','${esc(r.id)}')">حذف</button>
        </div>
      </td>
    </tr>`).join("")||`<tr><td colspan="7" class="muted" style="text-align:center;padding:18px">لا توجد تذاكر دعم مطابقة.</td></tr>`}
  </tbody></table></div>`;
}
function renderSupportTicketsAdmin(){
  const all=DB.support||[];
  const openCnt=all.filter(t=>t.status==="مفتوحة").length;
  const closedCnt=all.filter(t=>t.status==="مغلقة").length;
  return `<div class="panel">
    <div class="sec-head">
      <div>
        <h2>تذاكر الدعم</h2>
        <p class="sub">الرد على استفسارات الطلاب وإضافتهم يدوياً لأي كورس مباشرة من التذكرة.</p>
      </div>
      ${isCloudAdmin()?`<button type="button" class="btn ghost sm" onclick="syncRoleFromCloud()">تحديث التذاكر</button>`:""}
    </div>
    <div class="sub-tabs" role="tablist">
      <button type="button" class="sub-tab ${supportFilterStatus===""?"on":""}" onclick="setSupportFilterStatus('')"><span>الكل</span><b>${all.length}</b></button>
      <button type="button" class="sub-tab ${supportFilterStatus==="مفتوحة"?"on":""}" onclick="setSupportFilterStatus('مفتوحة')"><span>مفتوحة</span><b>${openCnt}</b></button>
      <button type="button" class="sub-tab ${supportFilterStatus==="مغلقة"?"on":""}" onclick="setSupportFilterStatus('مغلقة')"><span>مغلقة</span><b>${closedCnt}</b></button>
    </div>
    <div class="sub-filters">
      <input type="search" placeholder="بحث بالاسم أو التواصل أو الرسالة أو الرد..." value="${esc(supportFilterQ)}" oninput="filterSupportTable(this.value)">
    </div>
    <div id="supportTableWrap">${renderSupportRowsHtml()}</div>
  </div>`;
}
function replySupportModal(id){
  const t=(DB.support||[]).find(x=>String(x.id)===String(id));
  if(!t){toast("التذكرة غير موجودة");return}
  modal(`<form class="editor-form" data-id="${esc(t.id)}" onsubmit="event.preventDefault();submitReplySupport(this)">
    <h3>الرد على تذكرة الدعم</h3>
    <div class="enroll-detail-grid" style="margin:8px 0">
      <div><small>الطالب</small><b>${esc(t.name||"—")}</b></div>
      <div><small>التواصل</small><b dir="ltr">${esc(t.contact||"—")}</b></div>
      <div><small>النوع</small><b>${esc(t.category||"—")}</b></div>
    </div>
    <div class="lesson" style="margin:8px 0"><b>الرسالة:</b><p style="margin:4px 0 0">${esc(t.text||"")}</p></div>
    <fieldset>
      <label>رد الإدارة (يظهر للطالب في حسابه)<textarea name="reply" rows="4" maxlength="2000" required placeholder="اكتب ردك هنا...">${esc(t.reply||"")}</textarea></label>
      <label>حالة التذكرة بعد الرد
        <select name="status">
          <option value="مفتوحة" ${t.status==="مفتوحة"?"selected":""}>مفتوحة</option>
          <option value="مغلقة" ${t.status==="مغلقة"?"selected":""}>مغلقة</option>
        </select>
      </label>
      <div class="card-actions" style="margin-top:12px">
        <button type="submit" class="btn green">حفظ الرد</button>
        <button type="button" class="btn sm" onclick="manualEnrollFromTicketModal('${esc(t.id)}')">+ إضافة الطالب لكورس</button>
        <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
      </div>
    </fieldset>
  </form>`);
}
async function submitReplySupport(form){
  const id=form.dataset.id;
  const t=(DB.support||[]).find(x=>String(x.id)===String(id));
  if(!t){closeModal();return}
  const reply=form.elements.reply.value.trim();
  const status=form.elements.status.value==="مغلقة"?"مغلقة":"مفتوحة";
  if(!reply){toast("اكتب نص الرد");return}
  const btn=form.querySelector('button[type="submit"]');
  if(btn){btn.disabled=true;btn.textContent="جاري الحفظ..."}
  try{
    if(isCloudAdmin()||hasPermission("manageSupport")){
      await window.FRAME_FB.replySupportTicket(id,reply,status);
      await syncRoleFromCloud();
      closeModal();toast("تم حفظ الرد على التذكرة");return;
    }
    t.reply=reply;t.status=status;save();closeModal();render();toast("تم حفظ الرد (محلي)");
  }catch(e){
    console.error("submitReplySupport failed:",e);
    toast("تعذّر حفظ الرد — تأكد من نشر قواعد Firestore المحدّثة");
    if(btn){btn.disabled=false;btn.textContent="حفظ الرد"}
  }
}
function manualEnrollFromTicketModal(ticketId){
  const t=(DB.support||[]).find(x=>String(x.id)===String(ticketId));
  if(!t){toast("التذكرة غير موجودة");return}
  if(!DB.courses.length){toast("أضف كورساً أولاً");return}
  const allUsers=Array.isArray(DB.members)&&DB.members.length?DB.members:(DB.students||[]);
  const matchedUser=t.ownerUid?allUsers.find(u=>String(u.id)===String(t.ownerUid)):allUsers.find(u=>(t.contact&&(String(u.email||"").toLowerCase()===String(t.contact).toLowerCase()||String(u.phone||"")===String(t.contact)))||(t.name&&String(u.name||"").trim()===String(t.name).trim()));
  const studentId=t.ownerUid||matchedUser?.id||"";
  const studentName=matchedUser?.name||t.name||"طالب";
  const alreadyEnrolled=studentId?getStudentEnrolledCourses(studentId):[];
  const enrolledIds=new Set(alreadyEnrolled.map(c=>String(c.id)));
  const availableCourses=DB.courses.filter(c=>!enrolledIds.has(String(c.id)));
  modal(`<form class="editor-form" data-ticket-id="${esc(t.id)}" onsubmit="event.preventDefault();submitManualEnroll(this)">
    <h3>إضافة الطالب لكورس يدوياً</h3>
    <div class="enroll-detail-grid" style="margin:8px 0">
      <div><small>اسم الطالب</small><b>${esc(studentName)}</b></div>
      <div><small>التواصل</small><b dir="ltr">${esc(t.contact||"—")}</b></div>
    </div>
    ${alreadyEnrolled.length?`<div class="enroll-courses-list" style="margin-bottom:10px"><small>الكورسات المشترك فيها حالياً (${alreadyEnrolled.length}):</small><div class="badges">${alreadyEnrolled.map(c=>`<span class="badge grn">${esc(c.title)}</span>`).join("")}</div></div>`:""}
    <fieldset>
      ${studentId?`<input type="hidden" name="studentId" value="${esc(studentId)}"><input type="hidden" name="studentName" value="${esc(studentName)}">`:`
      <label>اختر حساب الطالب
        <select name="studentId" required>
          <option value="">اختر طالباً...</option>
          ${allUsers.map(u=>`<option value="${esc(u.id)}" data-name="${esc(u.name||"")}">${esc(u.name||u.id)}${u.grade?` — ${esc(u.grade)}`:""}</option>`).join("")}
        </select>
      </label>`}
      <label>اختر الكورس للإضافة
        <select name="courseId" required ${availableCourses.length?"":"disabled"}>
          ${availableCourses.length
            ?availableCourses.map(c=>`<option value="${esc(c.id)}">${esc(c.title)} — ${c.price?c.price+" جنيه":"مجاني"}</option>`).join("")
            :`<option value="">الطالب مشترك في كل الكورسات بالفعل</option>`}
        </select>
      </label>
      <label class="permission-check" style="margin-top:8px"><input type="checkbox" name="addReplyNote" value="1" checked> إرسال رد تلقائي في التذكرة بتأكيد الإضافة للكورس وإغلاقها</label>
      <div class="card-actions" style="margin-top:12px">
        <button type="submit" class="btn green" ${availableCourses.length?"":"disabled"}>تأكيد الإضافة للكورس</button>
        <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
      </div>
    </fieldset>
  </form>`);
}
async function submitManualEnroll(form){
  const ticketId=form.dataset.ticketId;
  const t=(DB.support||[]).find(x=>String(x.id)===String(ticketId));
  const studentSel=form.elements.studentId;
  const studentId=studentSel?String(studentSel.value||"").trim():"";
  let studentName=form.elements.studentName?form.elements.studentName.value.trim():"";
  if(!studentName&&studentSel&&studentSel.selectedOptions&&studentSel.selectedOptions[0]){
    studentName=studentSel.selectedOptions[0].dataset.name||"";
  }
  const courseId=String(form.elements.courseId?.value||"").trim();
  const addReplyNote=Boolean(form.elements.addReplyNote&&form.elements.addReplyNote.checked);
  if(!studentId||!courseId){toast("اختر الطالب والكورس أولاً");return}
  const cObj=course(courseId);
  const autoReply=`تمت إضافتك يدوياً إلى كورس «${cObj?.title||"الكورس"}» بنجاح. يمكنك الآن الدخول إليه من قسم «كورساتي».`;
  const btn=form.querySelector('button[type="submit"]');
  if(btn){btn.disabled=true;btn.textContent="جاري الإضافة..."}
  try{
    if(isCloudAdmin()||hasPermission("manageEnrollments")){
      await window.FRAME_FB.manualEnrollStudent(studentId,studentName||t?.name||"طالب",courseId);
      if(addReplyNote&&t&&(isCloudAdmin()||hasPermission("manageSupport"))){
        try{await window.FRAME_FB.replySupportTicket(t.id,autoReply,"مغلقة")}catch(err){console.warn("Auto-reply skipped:",err)}
      }
      await syncRoleFromCloud();
      closeModal();toast("تمت إضافة الطالب للكورس بنجاح");return;
    }
    if(!DB.enrollments.some(e=>String(e.studentId)===studentId&&String(e.courseId)===courseId)){
      DB.enrollments.push({id:`${studentId}_${courseId}`,studentId,courseId,studentName:studentName||t?.name||"طالب",createdAt:new Date().toISOString()});
    }
    if(addReplyNote&&t){t.reply=autoReply;t.status="مغلقة"}
    save();closeModal();render();toast("تمت إضافة الطالب للكورس (محلي)");
  }catch(e){
    console.error("submitManualEnroll failed:",e);
    toast("تعذّرت إضافة الطالب للكورس — تحقق من الصلاحيات وقواعد Firestore");
    if(btn){btn.disabled=false;btn.textContent="تأكيد الإضافة للكورس"}
  }
}

// ===== لوحات التحكم حسب الصلاحيات =====
function guard(role){if(!preview)return role==="admin"?isCloudAdmin():isCloudUser()&&session.role===role;return session&&session.role===role}
function crudTable(title,rows,cols,addFn,delColl,rowExtras){return `<div class="panel"><h2>${title}</h2>
<div class="filters"><input placeholder="بحث..." oninput="let q=this.value;[...this.closest('.panel').querySelectorAll('tbody tr')].forEach(r=>r.style.display=r.textContent.includes(q)?'':'none')">
${addFn?`<button class="btn green sm" onclick="${addFn}">+ إضافة</button>`:""}</div>
<div class="tbl"><table><thead><tr>${cols.map(c=>`<th>${c[0]}</th>`).join("")}<th>إجراءات</th></tr></thead><tbody>
${rows.map(r=>`<tr>${cols.map(c=>`<td>${esc(c[1](r))}</td>`).join("")}<td>${rowExtras?rowExtras(r):""}${delColl==="teachers"?`<button class="btn sm" data-id="${esc(r.id)}" onclick="openAdminTeacherPage(this.dataset.id)">صفحة المدرس</button> <button class="btn ghost sm" data-id="${esc(r.id)}" onclick="editTeacher(this.dataset.id)">تعديل</button> <button class="btn ghost sm teacher-edit-action" data-id="${esc(r.id)}" onclick="editTeacherImages(this.dataset.id)">الصور</button> `:""}${delColl==="subjects"?`<button class="btn ghost sm" data-id="${esc(r.id)}" onclick="editSubject(this.dataset.id)">تعديل</button> `:""}${delColl==="courses"?`<button class="btn ghost sm" data-id="${esc(r.id)}" onclick="editCourse(this.dataset.id)">تعديل</button> <button class="btn sm" data-id="${esc(r.id)}" onclick="mediaForm(this.dataset.id,-1,true)">غلاف</button> `:""}${delColl==="sessions"?`<button class="btn ghost sm" data-id="${esc(r.id)}" onclick="editSession(this.dataset.id)">تعديل</button> `:""}${delColl==="forum"?`<button class="btn ghost sm" data-id="${esc(r.id)}" onclick="replyForumModal(this.dataset.id)">رد / تعديل</button> `:""}${delColl?`<button class="btn red sm" onclick="confirmDelItem('${delColl}','${esc(r.id)}')">حذف</button>`:""}</td></tr>`).join("")}
</tbody></table></div></div>`}
function confirmDelItem(coll,id){
  if(!guard("admin")&&!(guard("teacher")&&["courses","sessions","forum"].includes(coll))){toast("مش من صلاحياتك");return}
  const item=(DB[coll]||DB.members||[]).find(x=>String(x.id)===String(id));
  const label=item?(item.title||item.name||item.text||item.id):id;
  modal(`<h3>تأكيد الحذف</h3>
    <p>هل أنت متأكد من حذف <b>«${esc(String(label).slice(0,80))}»</b>؟ لا يمكن التراجع عن هذا الإجراء.</p>
    <div class="card-actions">
      <button type="button" class="btn red" onclick="closeModal();delItem('${esc(coll)}','${esc(id)}')">تأكيد الحذف</button>
      <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
    </div>`);
}
async function delItem(coll,id){if(!guard("admin")&&!(guard("teacher")&&["courses","sessions","forum"].includes(coll))){toast("مش من صلاحياتك");return}
if(guard("teacher")){const mine=DB.courses.filter(c=>c.teacherId==session.id).map(c=>c.id);
const item=DB[coll].find(x=>x.id==id);const cid=coll==="courses"?id:item&&item.courseId;
if(!mine.includes(cid)){toast("مش من صلاحياتك");return}}
if(isCloudAdmin()){
  const fbColl=coll==="students"||coll==="members"?"users":coll;
  try{await window.FRAME_FB.deleteDocument(fbColl,id)}catch(e){console.error("deleteDocument failed:",e);toast("تعذّر الحذف من قاعدة البيانات");return}
}
if(coll==="students"||coll==="members"){
  DB.students=DB.students.filter(x=>String(x.id)!==String(id));
  if(Array.isArray(DB.members))DB.members=DB.members.filter(x=>String(x.id)!==String(id));
}else{
  DB[coll]=(DB[coll]||[]).filter(x=>x.id!=id);
}
save();toast("تم الحذف");render()}
function formModal(title,fields,onSave){window._onSave=onSave;
modal(`<h3>${title}</h3>${fields.map(f=>`<label>${f[1]}</label>${f[2]?`<select id="f_${f[0]}">${f[2].map(o=>`<option ${String(o)===String(f[3]||"")?"selected":""}>${esc(o)}</option>`).join("")}</select>`:`<input id="f_${f[0]}" value="${esc(f[3]||"")}">`}`).join("")}
<br><button class="btn green" onclick="window._onSave()">حفظ</button> <button class="btn ghost" onclick="closeModal()">إلغاء</button>`)}
const fv=id=>document.getElementById("f_"+id).value;
function addTeacher(){formModal("إضافة مدرس",[["name","الاسم"],["subject","المادة"],["phone","الموبايل"]],async()=>{
  const data={name:fv("name").trim(),subject:fv("subject").trim(),grades:["الثالث الثانوي"],tracks:["علمي علوم"],bio:"",phone:fv("phone").trim()};
  if(!data.name||!data.subject){toast("أدخل اسم المدرس والمادة");return}
  if(isCloudAdmin()){
    try{await window.FRAME_FB.createTeacher(data);await syncPublicFromCloud();closeModal();toast("تم إضافة المدرس في قاعدة البيانات");return}catch(e){toast("تعذّر حفظ المدرس");return}
  }
  DB.teachers.push({id:Date.now(),...data});save();closeModal();render()
})}
function editTeacher(id){
  const t=teacher(id);if(!t)return;
  if(!guard("admin")){toast("مش من صلاحياتك");return}
  const curGrades=Array.isArray(t.grades)?t.grades:[];
  const curTracks=Array.isArray(t.tracks)?t.tracks.join("، "):"";
  const allMembers=(DB.members&&DB.members.length?DB.members:DB.students||[]);
  const teacherMembers=[...allMembers].sort((a,b)=>(a.role==="teacher"?0:1)-(b.role==="teacher"?0:1));
  const curUid=String(t.userId||"");
  const uidInList=teacherMembers.some(u=>String(u.id)===curUid);
  modal(`<form class="editor-form" data-id="${esc(t.id)}" onsubmit="event.preventDefault();submitEditTeacher(this)">
    <h3>تعديل بيانات المدرس · ${esc(t.name)}</h3>
    <fieldset>
      <div class="form-grid">
        <label>الاسم<input name="name" required maxlength="120" value="${esc(t.name||"")}"></label>
        <label>المادة<input name="subject" required maxlength="100" value="${esc(t.subject||"")}"></label>
      </div>
      <label>حساب الدخول المرتبط (لتمكين لوحة تحكم المدرس)
        <select name="userId">
          <option value="">— غير مرتبط بحساب دخول —</option>
          ${curUid&&!uidInList?`<option value="${esc(curUid)}" selected>${esc(curUid)} (حالي)</option>`:""}
          ${teacherMembers.map(u=>`<option value="${esc(u.id)}" ${curUid===String(u.id)?"selected":""}>${esc(u.name||u.id)} — ${u.role==="teacher"?"مدرس":u.role==="admin"?"مدير":"طالب"}</option>`).join("")}
        </select>
      </label>
      <label>التخصصات / الشعب (مفصولة بفاصلة)<input name="tracks" maxlength="300" placeholder="علمي علوم، علمي رياضة" value="${esc(curTracks)}"></label>
      <fieldset style="margin:10px 0"><legend>الصفوف الدراسية</legend>
        <div class="checks">${GRADES.map(g=>`<label><input type="checkbox" name="grades" value="${esc(g)}" ${curGrades.includes(g)?"checked":""}> ${esc(g)}</label>`).join("")}</div>
      </fieldset>
      <label>نبذة عن المدرس<textarea name="bio" rows="3" maxlength="1000">${esc(t.bio||"")}</textarea></label>
      <div class="card-actions">
        <button class="btn green">حفظ التعديلات</button>
        <button type="button" class="btn ghost" onclick="editTeacherImages('${esc(t.id)}')">تعديل الصور</button>
        <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
      </div>
    </fieldset>
    <p role="status"></p>
  </form>`);
}
async function submitEditTeacher(form){
  const id=form.dataset.id,t=teacher(id);if(!t)return;
  const el=form.elements;
  const name=el.name.value.trim(),subject=el.subject.value.trim(),bio=el.bio.value.trim();
  const userId=el.userId?String(el.userId.value||"").trim():"";
  const grades=[...form.querySelectorAll('input[name="grades"]:checked')].map(x=>x.value);
  const tracks=el.tracks.value.split(/[،,]/).map(s=>s.trim()).filter(Boolean).slice(0,10);
  const state=form.querySelector("[role=status]"),group=form.querySelector("fieldset");
  if(!name||!subject){state.textContent="أدخل الاسم والمادة";return}
  const patch={name,subject,bio,userId,grades:grades.length?grades:["الثالث الثانوي"],tracks:tracks.length?tracks:[]};
  group.disabled=true;state.textContent="جاري حفظ التعديلات…";
  try{
    if(isCloudUser()&&hasPermission("manageCourses")){
      await window.FRAME_FB.updateTeacher(id,patch);
      await syncPublicFromCloud();
    }else{
      Object.assign(t,patch);save();render();
    }
    if(form.isConnected)closeModal();
    toast("تم تعديل بيانات المدرس");
  }catch(e){
    console.error("updateTeacher failed:",e);
    state.textContent="تعذّر حفظ بيانات المدرس. تحقق من الاتصال والصلاحيات.";
  }finally{group.disabled=false}
}
function addSubject(){formModal("إضافة مادة",[["name","المادة"],["grade","الصف",GRADES]],async()=>{
  const data={name:fv("name").trim(),grade:fv("grade")};
  if(!data.name){toast("أدخل اسم المادة");return}
  if(isCloudAdmin()){
    try{await window.FRAME_FB.createSubject(data);await syncPublicFromCloud();closeModal();toast("تم إضافة المادة");return}catch(e){toast("تعذّر حفظ المادة");return}
  }
  DB.subjects.push({id:Date.now(),...data});save();closeModal();render()
})}
function editSubject(id){
  const s=DB.subjects.find(x=>String(x.id)===String(id));if(!s)return;
  if(!guard("admin")){toast("مش من صلاحياتك");return}
  formModal("تعديل المادة",[["name","المادة",null,s.name],["grade","الصف",GRADES,s.grade]],async()=>{
    const data={name:fv("name").trim(),grade:fv("grade")};
    if(!data.name){toast("أدخل اسم المادة");return}
    if(isCloudUser()&&hasPermission("manageCourses")){
      try{await window.FRAME_FB.updateSubject(id,data);await syncPublicFromCloud();closeModal();toast("تم تعديل المادة");return}catch(e){console.error("updateSubject failed:",e);toast("تعذّر تعديل المادة");return}
    }
    Object.assign(s,data);save();closeModal();render();toast("تم تعديل المادة");
  });
}
function editSession(id){
  const ses=DB.sessions.find(x=>String(x.id)===String(id));if(!ses)return;
  if(!guard("admin")&&!(guard("teacher")&&DB.courses.some(c=>String(c.id)===String(ses.courseId)&&String(c.teacherId)===String(session?.id)))){toast("مش من صلاحياتك");return}
  const cList=guard("teacher")?DB.courses.filter(c=>String(c.teacherId)===String(session?.id)):DB.courses;
  modal(`<form class="editor-form" data-id="${esc(ses.id)}" onsubmit="event.preventDefault();submitEditSession(this)">
    <h3>تعديل الجلسة المباشرة</h3>
    <fieldset>
      <label>العنوان<input name="title" required maxlength="160" value="${esc(ses.title||"")}"></label>
      <label>الموعد<input name="when" required maxlength="120" value="${esc(ses.when||"")}"></label>
      <label>الكورس<select name="courseId">${cList.map(c=>`<option value="${esc(c.id)}" ${String(c.id)===String(ses.courseId)?"selected":""}>${esc(c.title)}</option>`).join("")}</select></label>
      <div class="card-actions">
        <button class="btn green">حفظ التعديلات</button>
        <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
      </div>
    </fieldset>
    <p role="status"></p>
  </form>`);
}
async function submitEditSession(form){
  const id=form.dataset.id,ses=DB.sessions.find(x=>String(x.id)===String(id));if(!ses)return;
  const data={title:form.elements.title.value.trim(),when:form.elements.when.value.trim(),courseId:form.elements.courseId.value};
  if(!data.title||!data.when){form.querySelector("[role=status]").textContent="أدخل العنوان والموعد";return}
  const group=form.querySelector("fieldset");group.disabled=true;
  try{
    if(isCloudUser()&&hasPermission("manageCourses")){
      await window.FRAME_FB.updateSession(id,data);
      await loadSecondaryPublicIfNeeded(true);
    }else{
      Object.assign(ses,data);save();render();
    }
    if(form.isConnected)closeModal();toast("تم تعديل الجلسة");
  }catch(e){console.error("updateSession failed:",e);form.querySelector("[role=status]").textContent="تعذّر تعديل الجلسة"}
  finally{group.disabled=false}
}
function addCourse(teacherId){
  if(!DB.teachers.length){toast("أضف مدرساً أولاً");return}
  const names=DB.teachers.map((t,i)=>`${i+1}. ${t.name} — ${t.subject}`);
  const pkgs=["اشتراك شهري","باقة 3 شهور","باقة الترم","محاضرة واحدة","تأسيس مجاني"];
  modal(`<form class="course-modal-form" data-teacher-id="${esc(teacherId||"")}" data-thumb-mode="auto_design" data-palette="0" onsubmit="event.preventDefault();submitNewCourse(this)">
    <h3>إضافة كورس جديد</h3>
    <fieldset>
      ${teacherId?"":`<label>المدرس<select name="teacherChoice" onchange="refreshCourseThumbPreview(this.form)">${names.map((n,i)=>`<option value="${i}">${esc(n)}</option>`).join("")}</select></label>`}
      <div class="form-grid">
        <label>عنوان الكورس<input name="title" maxlength="160" required placeholder="مثال: شرح الفصل الأول - الفيزياء" oninput="refreshCourseThumbPreview(this.form)"></label>
        <label>المادة<input name="subject" maxlength="100" required placeholder="مثال: فيزياء" oninput="refreshCourseThumbPreview(this.form)"></label>
        <label>الصف<select name="grade" onchange="refreshCourseThumbPreview(this.form)">${GRADES.map(g=>`<option>${esc(g)}</option>`).join("")}</select></label>
        <label>السعر بالجنيه (0 للمجاني)<input name="price" type="number" min="0" max="100000" step="1" required value="0"></label>
        <label>الباقة<select name="pkg" onchange="refreshCourseThumbPreview(this.form)">${pkgs.map(p=>`<option>${esc(p)}</option>`).join("")}</select></label>
        <label>النوع<select name="mandatory"><option value="مرن">مرن</option><option value="إلزامي">إلزامي</option></select></label>
        <label>تاريخ البداية (اختياري)<input name="start" maxlength="80"></label>
        <label>تاريخ النهاية (اختياري)<input name="end" maxlength="80"></label>
      </div>
      <label>وصف الكورس<textarea name="description" rows="2" maxlength="2000" placeholder="وصف مختصر لما سيتعلمه الطالب"></textarea></label>
      <label>رابط فيديو يوتيوب (اختياري — يُضاف كأول درس تلقائيًا ويجلب الصورة المصغرة)
        <input name="youtubeUrl" type="url" dir="ltr" placeholder="https://www.youtube.com/watch?v=... أو https://youtu.be/..." oninput="onCourseYoutubeInput(this.form)">
        <span class="yt-status" id="courseYtStatus"></span>
      </label>
      <label id="firstLessonWrap" hidden>عنوان الدرس الأول (من رابط يوتيوب)<input name="firstLessonTitle" maxlength="160" placeholder="مثال: المحاضرة الأولى — مقدمة"></label>
      <div class="thumb-section">
        <strong>الصورة المصغرة (غلاف الكورس)</strong>
        <div class="thumb-modes">
          <button type="button" class="thumb-mode-btn" data-mode="auto_yt" onclick="setCourseThumbMode(this.form,'auto_yt')">تلقائي من يوتيوب</button>
          <button type="button" class="thumb-mode-btn on" data-mode="auto_design" onclick="setCourseThumbMode(this.form,'auto_design')">توليد تصميم تلقائي</button>
          <button type="button" class="thumb-mode-btn" data-mode="manual" onclick="setCourseThumbMode(this.form,'manual')">رفع صورة يدويًا</button>
          <button type="button" class="thumb-mode-btn" data-mode="none" onclick="setCourseThumbMode(this.form,'none')">بدون صورة</button>
        </div>
        <div id="courseThumbManualWrap" hidden>
          <input name="coverFile" type="file" accept="image/jpeg,image/png,image/webp" onchange="onCourseManualFile(this.form)">
        </div>
        <div class="thumb-preview-box" id="courseThumbPreview">اكتب عنوان الكورس لتوليد الصورة المصغرة</div>
        <div class="thumb-actions" id="courseThumbDesignActions">
          <button type="button" class="btn ghost sm" onclick="cycleCourseThumbPalette(this.form)">تغيير لون الغلاف</button>
          <button type="button" class="btn ghost sm" onclick="refreshCourseThumbPreview(this.form)">إعادة التوليد</button>
        </div>
      </div>
      <div class="card-actions">
        <button class="btn green">حفظ الكورس</button>
        <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
      </div>
    </fieldset>
    <p role="status"></p>
  </form>`);
  refreshCourseThumbPreview(document.querySelector(".course-modal-form"));
}
function selectedCourseTeacher(form){
  const fixed=form?.dataset.teacherId;
  if(fixed)return teacher(fixed);
  const idx=Number(form?.elements.teacherChoice?.value)||0;
  return DB.teachers[idx]||DB.teachers[0]||null;
}
function setCourseThumbMode(form,mode){
  if(!form)return;
  form.dataset.thumbMode=mode;
  form.querySelectorAll(".thumb-mode-btn").forEach(b=>b.classList.toggle("on",b.dataset.mode===mode));
  const manual=form.querySelector("#courseThumbManualWrap");
  const designActions=form.querySelector("#courseThumbDesignActions");
  if(manual)manual.hidden=mode!=="manual";
  if(designActions)designActions.hidden=mode!=="auto_design";
  refreshCourseThumbPreview(form);
}
function cycleCourseThumbPalette(form){
  if(!form)return;
  form.dataset.palette=String(((Number(form.dataset.palette)||0)+1)%THUMB_PALETTES.length);
  refreshCourseThumbPreview(form);
}
function onCourseYoutubeInput(form){
  if(!form)return;
  const raw=form.elements.youtubeUrl.value.trim();
  const key=youtubeId(raw);
  const status=form.querySelector("#courseYtStatus");
  const firstWrap=form.querySelector("#firstLessonWrap");
  if(firstWrap)firstWrap.hidden=!key;
  if(status){
    if(!raw){status.textContent="";status.className="yt-status"}
    else if(key){status.textContent="✓ تم التعرّف على فيديو يوتيوب ("+key+")";status.className="yt-status ok"}
    else{status.textContent="الرابط غير صالح — استخدم رابط youtube.com أو youtu.be";status.className="yt-status bad"}
  }
  if(key&&form.dataset.thumbMode!=="manual"){
    setCourseThumbMode(form,"auto_yt");
    return;
  }
  if(form.dataset.thumbMode==="auto_yt")refreshCourseThumbPreview(form);
}
function onCourseManualFile(form){
  if(!form)return;
  if(form.elements.coverFile?.files[0]){
    setCourseThumbMode(form,"manual");
  }
}
async function refreshCourseThumbPreview(form){
  if(!form)return;
  const box=form.querySelector("#courseThumbPreview");
  if(!box)return;
  const mode=form.dataset.thumbMode||"auto_design";
  if(mode==="none"){box.textContent="سيتم عرض أيقونة المادة الافتراضية";return}
  if(mode==="auto_yt"){
    const key=youtubeId(form.elements.youtubeUrl?.value||"");
    if(!key){box.textContent="أدخل رابط يوتيوب بالأعلى لجلب الصورة المصغرة تلقائيًا";return}
    box.replaceChildren();
    const img=document.createElement("img");
    img.alt="معاينة الصورة المصغرة من يوتيوب";
    img.src=youtubeThumbnailUrl(key,"hqdefault");
    box.append(img);
    return;
  }
  if(mode==="manual"){
    const file=form.elements.coverFile?.files[0];
    if(!file){box.textContent="اختر صورة (JPEG / PNG / WebP) للمعاينة";return}
    if(form.objectUrl)URL.revokeObjectURL(form.objectUrl);
    form.objectUrl=URL.createObjectURL(file);
    box.replaceChildren();
    const img=document.createElement("img");
    img.alt="معاينة الغلاف المرفوع";img.src=form.objectUrl;
    box.append(img);
    return;
  }
  const t=selectedCourseTeacher(form);
  const title=form.elements.title?.value.trim()||"عنوان الكورس";
  const subject=form.elements.subject?.value.trim()||t?.subject||"مادة دراسية";
  const grade=form.elements.grade?.value||"";
  const pkg=form.elements.pkg?.value||"";
  const paletteIndex=Number(form.dataset.palette)||0;
  const gen=await generateCourseThumbnail({title,subject,grade,pkg,teacherName:t?.name||"",paletteIndex});
  if(form.dataset.thumbMode!=="auto_design")return;
  box.replaceChildren();
  const img=document.createElement("img");
  img.alt="معاينة الغلاف المولّد";img.src=gen.dataUrl;
  box.append(img);
}
async function submitNewCourse(form){
  const el=form.elements;
  const title=el.title.value.trim();
  const subject=el.subject.value.trim();
  const priceStr=el.price.value.trim();
  const price=+priceStr;
  const ytRaw=el.youtubeUrl.value.trim();
  const ytId=ytRaw?youtubeId(ytRaw):"";
  const state=form.querySelector("[role=status]");
  const group=form.querySelector("fieldset");
  if(!title||!subject||priceStr===""||!Number.isFinite(price)||price<0||price>100000){
    state.textContent="أدخل العنوان والمادة والسعر الصحيح (0 للمجاني)";return;
  }
  if(ytRaw&&!ytId){
    state.textContent="رابط يوتيوب غير صالح. صحّح الرابط أو اتركه فارغًا.";return;
  }
  const t=selectedCourseTeacher(form);
  if(!t){state.textContent="اختر مدرسًا";return}
  const mode=form.dataset.thumbMode||"auto_design";
  group.disabled=true;
  try{
    let coverImage="",usedFallbackNote="";
    if(mode==="auto_yt"&&ytId){
      coverImage=youtubeThumbnailUrl(ytId,"hqdefault");
    }else if(mode==="manual"){
      const f=el.coverFile?.files[0];
      if(!f||!["image/jpeg","image/png","image/webp"].includes(f.type)||f.size>10*1024*1024){
        state.textContent="اختر صورة صالحة (JPEG / PNG / WebP حتى 10 ميجابايت)";return;
      }
      state.textContent="جاري تجهيز الصورة المصغرة…";
      const compressed=await resizeImageToCover(f);
      const res=await uploadCoverWithFallback(compressed.blob||f,compressed.dataUrl,state);
      coverImage=res.url;
    }else if(mode==="auto_design"){
      state.textContent="جاري توليد الصورة المصغرة…";
      const gen=await generateCourseThumbnail({title,subject,grade:el.grade.value,pkg:el.pkg.value,teacherName:t.name||"",paletteIndex:Number(form.dataset.palette)||0});
      const res=await uploadCoverWithFallback(gen.blob,gen.dataUrl,state);
      coverImage=res.url;
    }
    const firstTitle=el.firstLessonTitle?.value.trim()||title;
    const data={
      teacherId:t.id,subject,grade:el.grade.value,price,pkg:el.pkg.value,
      mandatory:el.mandatory.value==="إلزامي",title,
      desc:el.description.value.trim()||title,
      start:el.start.value.trim(),end:el.end.value.trim(),
      lessons:[],coverImage,
    };
    state.textContent="جاري حفظ الكورس…";
    if(hasPermission("manageCourses")){
      let newId="";
      try{
        newId=await window.FRAME_FB.createCourse(data);
      }catch(coverErr){
        if(coverImage){
          console.warn("Retrying course creation without coverImage:",coverErr);
          const {coverImage:_drop,...withoutCover}=data;
          newId=await window.FRAME_FB.createCourse(withoutCover);
          usedFallbackNote=" (حدّث قواعد firestore.rules لحفظ الغلاف تلقائيًا)";
        }else{throw coverErr}
      }
      if(ytId&&hasPermission("manageLessons")){
        state.textContent="جاري إضافة درس يوتيوب الأول…";
        try{
          await window.FRAME_FB.saveLesson(newId,firstTitle,{kind:"youtube",value:ytId},"");
        }catch(le){console.warn("First YouTube lesson save failed:",le)}
      }
      await syncPublicFromCloud();
      if(form.isConnected)closeModal();
      toast((ytId?"تم إضافة الكورس ودرس يوتيوب والصورة المصغرة":"تم إضافة الكورس بنجاح")+usedFallbackNote);
      return;
    }
    const localId=Date.now();
    const localLessons=ytId?[{id:localId+1,title:firstTitle,parts:["شرح"],video:true,pdf:false,mediaType:"youtube"}]:[];
    DB.courses.push({id:localId,...data,lessons:localLessons});
    save();closeModal();render();
    toast(ytId?"تم إضافة الكورس ودرس يوتيوب محليًا":"تم إضافة الكورس محليًا");
  }catch(e){
    console.error("Create course failed:",e);
    state.textContent="تعذّر حفظ الكورس. تحقق من الاتصال والصلاحيات.";
  }finally{group.disabled=false}
}
function editCourse(cid,lockedTeacherId=""){
  const c=course(cid);if(!c)return;
  if(!guard("admin")&&!(guard("teacher")&&String(c.teacherId)===String(session?.id))){toast("مش من صلاحياتك");return}
  const pkgs=["اشتراك شهري","باقة 3 شهور","باقة الترم","محاضرة واحدة","تأسيس مجاني"];
  const pkgList=pkgs.includes(c.pkg)?pkgs:[c.pkg,...pkgs].filter(Boolean);
  modal(`<form class="course-modal-form" data-id="${esc(c.id)}" data-locked-teacher="${esc(lockedTeacherId||"")}" onsubmit="event.preventDefault();submitEditCourse(this)">
    <h3>تعديل الكورس · ${esc(c.title)}</h3>
    <fieldset>
      ${lockedTeacherId?"":`<label>المدرس<select name="teacherId">${DB.teachers.map(t=>`<option value="${esc(t.id)}" ${String(t.id)===String(c.teacherId)?"selected":""}>${esc(t.name)} — ${esc(t.subject||"")}</option>`).join("")}</select></label>`}
      <div class="form-grid">
        <label>عنوان الكورس<input name="title" maxlength="160" required value="${esc(c.title||"")}"></label>
        <label>المادة<input name="subject" maxlength="100" required value="${esc(c.subject||"")}"></label>
        <label>الصف<select name="grade">${GRADES.map(g=>`<option ${g===c.grade?"selected":""}>${esc(g)}</option>`).join("")}</select></label>
        <label>السعر بالجنيه (0 للمجاني)<input name="price" type="number" min="0" max="100000" step="1" required value="${esc(c.price??0)}"></label>
        <label>الباقة<select name="pkg">${pkgList.map(p=>`<option ${p===c.pkg?"selected":""}>${esc(p)}</option>`).join("")}</select></label>
        <label>النوع<select name="mandatory"><option value="مرن" ${!c.mandatory?"selected":""}>مرن</option><option value="إلزامي" ${c.mandatory?"selected":""}>إلزامي</option></select></label>
        <label>تاريخ البداية (اختياري)<input name="start" maxlength="80" value="${esc(c.start||"")}"></label>
        <label>تاريخ النهاية (اختياري)<input name="end" maxlength="80" value="${esc(c.end||"")}"></label>
      </div>
      <label>وصف الكورس<textarea name="description" rows="3" maxlength="2000">${esc(c.desc||"")}</textarea></label>
      <div class="card-actions">
        <button class="btn green">حفظ التعديلات</button>
        <button type="button" class="btn sm" onclick="mediaForm('${esc(c.id)}',-1,true)">تغيير الغلاف</button>
        <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
      </div>
    </fieldset>
    <p role="status"></p>
  </form>`);
}
async function submitEditCourse(form){
  const cid=form.dataset.id;
  const c=course(cid);if(!c)return;
  if(!guard("admin")&&!(guard("teacher")&&String(c.teacherId)===String(session?.id))){toast("مش من صلاحياتك");return}
  const el=form.elements;
  const title=el.title.value.trim();
  const subject=el.subject.value.trim();
  const priceStr=el.price.value.trim();
  const price=+priceStr;
  const state=form.querySelector("[role=status]");
  const group=form.querySelector("fieldset");
  if(!title||!subject||priceStr===""||!Number.isFinite(price)||price<0||price>100000){
    state.textContent="أدخل العنوان والمادة والسعر الصحيح (0 للمجاني)";return;
  }
  const teacherId=form.dataset.lockedTeacher||el.teacherId?.value||c.teacherId;
  const patch={
    teacherId,subject,grade:el.grade.value,price,pkg:el.pkg.value,
    mandatory:el.mandatory.value==="إلزامي",title,
    desc:el.description.value.trim()||title,
    start:el.start.value.trim(),end:el.end.value.trim(),
  };
  group.disabled=true;
  state.textContent="جاري حفظ التعديلات…";
  try{
    if(isCloudUser()&&hasPermission("manageCourses")){
      await window.FRAME_FB.updateCourse(cid,patch);
      await syncPublicFromCloud();
    }else{
      Object.assign(c,patch);save();render();
    }
    if(form.isConnected)closeModal();
    toast("تم تعديل الكورس بنجاح");
  }catch(e){
    console.error("Update course failed:",e);
    state.textContent="تعذّر تعديل الكورس. تحقق من الاتصال والصلاحيات.";
  }finally{group.disabled=false}
}
function addLesson(cid){formModal("إضافة درس",[["title","عنوان الدرس"]],async()=>{
  const c=course(cid);if(!c)return;
  const lessons=[...(c.lessons||[]),{id:Date.now(),title:fv("title"),parts:["شرح","تطبيق تفاعلي","تسليم واجب","امتحان"]}];
  if(hasPermission("manageLessons")){
    try{await window.FRAME_FB.updateCourseLessons(cid,lessons);await syncPublicFromCloud();closeModal();toast("تم إضافة الدرس");return}catch(e){toast("تعذّر حفظ الدرس");return}
  }
  c.lessons=lessons;save();closeModal();render()
})}
function addSession(courseIds){formModal("جلسة مباشرة",[["title","العنوان"],["when","الموعد"],["courseId","رقم الكورس",courseIds.map(String)]],async()=>{
  const data={courseId:fv("courseId"),title:fv("title"),when:fv("when")};
  if(hasPermission("manageCourses")){
    try{await window.FRAME_FB.createSession(data);await loadSecondaryPublicIfNeeded(true);closeModal();toast("تم إضافة الجلسة");return}catch(e){toast("تعذّر حفظ الجلسة");return}
  }
  DB.sessions.push({id:Date.now(),...data});save();closeModal();render()
})}
async function setStatus(coll,id,status){
  if(isCloudAdmin()){
    try{
      if(coll==="students")await window.FRAME_FB.updateUserStatus(id,status);
      else await window.FRAME_FB.updateDocStatus(coll,id,status);
      await syncRoleFromCloud();toast("تم التحديث");return;
    }catch(e){toast("تعذّر تحديث الحالة");return}
  }
  const x=DB[coll].find(y=>y.id==id);if(x){x.status=status;save();render()}
}
function acceptJoinRequest(id){
  const req=(DB.join||[]).find(x=>String(x.id)===String(id));
  if(!req){toast("الطلب غير موجود");return}
  if(req.job!=="مدرس"){setStatus("join",id,"مقبول");return}
  const cleanName=String(req.name||"").trim();
  const exists=(DB.teachers||[]).find(t=>String(t.name||"").trim().toLowerCase()===cleanName.toLowerCase());
  const subjectNames=[...new Set((DB.subjects||[]).map(s=>String(s.name||"").trim()).filter(Boolean))];
  const linkedMember=req.ownerUid?(DB.members||DB.students||[]).find(u=>String(u.id)===String(req.ownerUid)):null;
  const canPromote=Boolean(linkedMember&&linkedMember.role!=="teacher"&&linkedMember.role!=="admin");
  modal(`<form class="editor-form" data-id="${esc(req.id)}" onsubmit="event.preventDefault();submitAcceptTeacherJoin(this)">
    <h3>قبول المدرس وإضافته لصفحة المدرسين</h3>
    <p class="muted">عند التأكيد سيتم قبول طلب الانضمام وإضافة المدرس مباشرة لقائمة المدرسين وصفحة المدرسين العامة.</p>
    ${exists?`<div class="verify-banner" style="margin:8px 0"><span>يوجد مدرس مسجّل بنفس الاسم «${esc(exists.name)}» (${esc(exists.subject||"")}).</span></div>`:""}
    <fieldset>
      <div class="form-grid">
        <label>الاسم بالكامل<input name="name" required maxlength="120" value="${esc(cleanName)}"></label>
        <label>المادة<input name="subject" required maxlength="100" list="joinSubjectList" placeholder="مثال: الفيزياء" value="${esc(exists?.subject||subjectNames[0]||"")}"></label>
      </div>
      <datalist id="joinSubjectList">${subjectNames.map(n=>`<option value="${esc(n)}"></option>`).join("")}</datalist>
      <div class="form-grid">
        <label>رقم الموبايل<input name="phone" maxlength="40" value="${esc(req.phone&&req.phone!=="-"?req.phone:"")}"></label>
        <label>الشعب / التخصصات (مفصولة بفاصلة)<input name="tracks" maxlength="300" placeholder="علمي علوم، علمي رياضة" value="علمي علوم"></label>
      </div>
      <fieldset style="margin:10px 0"><legend>الصفوف الدراسية</legend>
        <div class="checks">${GRADES.map(g=>`<label><input type="checkbox" name="grades" value="${esc(g)}" ${g==="الثالث الثانوي"?"checked":""}> ${esc(g)}</label>`).join("")}</div>
      </fieldset>
      <label>نبذة مختصرة عن المدرس (اختياري)<textarea name="bio" rows="2" maxlength="1000" placeholder="تظهر في بطاقة المدرس"></textarea></label>
      ${exists?`<label class="permission-check" style="margin-top:8px"><input type="checkbox" name="createTeacher" value="1"> إنشاء بطاقة مدرس جديدة رغم وجود مدرس بنفس الاسم</label>`:""}
      ${canPromote?`<label class="permission-check" style="margin-top:6px"><input type="checkbox" name="promoteRole" value="1" checked> ترقية حساب المتقدم («${esc(linkedMember.name||cleanName)}») إلى دور «مدرس»</label>`:""}
      <div class="card-actions" style="margin-top:12px">
        <button type="submit" class="btn green">تأكيد القبول والإضافة</button>
        <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
      </div>
    </fieldset>
  </form>`);
}
async function submitAcceptTeacherJoin(form){
  const id=form.dataset.id;
  const req=(DB.join||[]).find(x=>String(x.id)===String(id));
  if(!req){closeModal();toast("الطلب غير موجود");return}
  const name=form.elements.name.value.trim();
  const subject=form.elements.subject.value.trim();
  const phone=form.elements.phone.value.trim();
  const bio=form.elements.bio.value.trim();
  const tracks=form.elements.tracks.value.split(/[,،]+/).map(x=>x.trim()).filter(Boolean).slice(0,10);
  const grades=[...form.querySelectorAll('input[name="grades"]:checked')].map(x=>x.value).slice(0,10);
  if(!name||!subject){toast("أدخل اسم المدرس والمادة");return}
  const data={name,subject,phone,bio,userId:req.ownerUid||"",tracks:tracks.length?tracks:["علمي علوم"],grades:grades.length?grades:["الثالث الثانوي"]};
  const shouldCreate=!form.elements.createTeacher||form.elements.createTeacher.checked;
  const shouldPromote=Boolean(form.elements.promoteRole&&form.elements.promoteRole.checked&&req.ownerUid);
  const btn=form.querySelector('button[type="submit"]');
  if(btn){btn.disabled=true;btn.textContent="جاري الحفظ..."}
  try{
    if(isCloudAdmin()){
      await window.FRAME_FB.updateDocStatus("join",id,"مقبول");
      if(shouldCreate){
        await window.FRAME_FB.createTeacher(data);
      }
      if(shouldPromote){
        const linked=(DB.members||DB.students||[]).find(u=>String(u.id)===String(req.ownerUid));
        if(linked&&linked.role!=="admin"){
          await window.FRAME_FB.updateMemberAccess(linked.id,{
            name:linked.name||name,
            grade:linked.grade||"الثالث الثانوي",
            role:"teacher",
            status:"مفعّل",
            permissions:Array.isArray(linked.permissions)?linked.permissions:[]
          });
        }
      }
      await Promise.all([syncPublicFromCloud(),syncRoleFromCloud()]);
      closeModal();
      toast(shouldCreate?"تم قبول المدرس وإضافته لصفحة المدرسين":"تم قبول الطلب");
      return;
    }
    req.status="مقبول";
    if(shouldCreate){
      DB.teachers.push({id:Date.now(),...data});
    }
    if(shouldPromote){
      const linked=(DB.members||DB.students||[]).find(u=>String(u.id)===String(req.ownerUid));
      if(linked&&linked.role!=="admin"){linked.role="teacher";linked.status="مفعّل"}
    }
    save();closeModal();render();
    toast(shouldCreate?"تم قبول المدرس وإضافته لصفحة المدرسين":"تم قبول الطلب");
  }catch(e){
    console.error("submitAcceptTeacherJoin failed:",e);
    toast("تعذّر قبول المدرس — تحقق من الصلاحيات وقواعد Firestore");
    if(btn){btn.disabled=false;btn.textContent="تأكيد القبول والإضافة"}
  }
}

const MEMBER_PERMISSION_LABELS={manageCourses:"إدارة الكورسات",manageLessons:"إدارة الدروس والفيديو",manageMembers:"إدارة الأعضاء",manageEnrollments:"تفعيل الاشتراكات",manageSupport:"إدارة الدعم"};
const MEMBER_ROLE_LABELS={student:"طالب",teacher:"مدرس",admin:"أدمن"};
function memberEditor(member={}){
  const permissions=Array.isArray(member.permissions)?member.permissions:[];
  const gradeList=member.grade&&!GRADES.includes(member.grade)?[member.grade,...GRADES]:GRADES;
  return `<form class="member-editor" data-id="${esc(member.id||"")}" onsubmit="event.preventDefault();saveMemberAccess(this)">
    <h2>${member.id?"تعديل بيانات وصلاحيات العضو":"إضافة أدمن لعضو موجود"}</h2>
    <p class="muted">لازم العضو يكون سجّل دخوله بجوجل مرة واحدة عشان يظهر حسابه في Firebase.</p>
    <label>معرّف Google UID<input name="uid" required value="${esc(member.id||"")}" ${member.id?"readonly":""} placeholder="انسخ UID من قائمة الأعضاء"></label>
    ${member.id?`<div class="form-grid"><label>الاسم<input name="name" maxlength="120" value="${esc(member.name||"")}"></label><label>الصف الدراسي<select name="grade">${gradeList.map(g=>`<option ${member.grade===g?"selected":""}>${esc(g)}</option>`).join("")}</select></label></div>`:""}
    <label>الدور<select name="role">${Object.entries(MEMBER_ROLE_LABELS).map(([v,l])=>`<option value="${v}" ${member.role===v?"selected":""}>${l}</option>`).join("")}</select></label>
    <label>الحالة<select name="status">${["مفعّل","قيد المراجعة","مرفوض"].map(v=>`<option ${member.status===v?"selected":""}>${v}</option>`).join("")}</select></label>
    <fieldset><legend>الصلاحيات الإضافية</legend>${Object.entries(MEMBER_PERMISSION_LABELS).map(([v,l])=>`<label class="permission-check"><input type="checkbox" name="permission" value="${v}" ${permissions.includes(v)?"checked":""}> ${l}</label>`).join("")}</fieldset>
    <button class="btn green">حفظ التعديلات</button> <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
  </form>`;
}
function editMemberAccess(id){
  const member=(DB.members||DB.students||[]).find(x=>String(x.id)===String(id));
  if(member)modal(memberEditor(member));
}
function addAdminMember(){modal(memberEditor({role:"admin",status:"مفعّل",permissions:Object.keys(MEMBER_PERMISSION_LABELS)}))}
async function saveMemberAccess(form){
  const id=form.elements.uid.value.trim();
  const name=form.elements.name?form.elements.name.value.trim():"";
  const grade=form.elements.grade?form.elements.grade.value:"";
  const role=form.elements.role.value;
  const status=form.elements.status.value;
  const permissions=[...form.querySelectorAll('input[name="permission"]:checked')].map(x=>x.value);
  if(!id){toast("أدخل Google UID");return}
  if(id===session?.id&&role!=="admin"){toast("لا يمكن إزالة صلاحيات حسابك من الجلسة الحالية");return}
  const member=(DB.members||DB.students||[]).find(x=>String(x.id)===id);
  if(isCloudAdmin()){
    try{
      await window.FRAME_FB.updateMemberAccess(id,{name,grade,role,status,permissions});
    }catch(e){
      console.error("updateMemberAccess failed:",e);
      const raw=String(e?.message||"");
      let msg="";
      if(raw&&!raw.startsWith("{"))msg=raw;
      else if(raw.includes("permission-denied")||raw.includes("Missing or insufficient permissions"))msg="لا توجد صلاحية لتعديل العضو — تأكد من أن حسابك أدمن ومفعّل البريد ومن نشر قواعد Firestore";
      toast(msg||"تعذّر تحديث العضو. تأكد أن UID لحساب موجود");return;
    }
    closeModal();toast("تم تحديث بيانات وصلاحيات العضو");
    syncRoleFromCloud().catch(e=>console.error("syncRoleFromCloud after member update:",e));
    return;
  }
  if(!preview){toast("سجّل الدخول بحساب الأدمن أولاً");return}
  if(!member){toast("في المعاينة اختر عضوًا موجودًا من القائمة");return}
  Object.assign(member,{...(name?{name}:{}),...(grade?{grade}:{}),role,status,permissions});save();closeModal();render();toast("تم تحديث الصلاحيات محليًا");
}
let subTab="students",subFilters={q:"",status:"",grade:"",verified:""};
function normalizeMemberRole(m){
  if(m?.role==="admin")return"admin";
  if(m?.role==="teacher")return"teacher";
  return"student";
}
function getAllSubscribers(){
  return Array.isArray(DB.members)&&DB.members.length?DB.members:(DB.students||[]);
}
function findTeacherProfileForMember(m){
  const name=String(m?.name||"").trim().toLowerCase();
  return (DB.teachers||[]).find(t=>String(t.userId||"")===String(m?.id||"")||(name&&String(t.name||"").trim().toLowerCase()===name))||null;
}
function getUnlinkedTeacherProfiles(){
  const members=getAllSubscribers();
  const linkedIds=new Set();
  const linkedNames=new Set();
  members.forEach(m=>{
    if(normalizeMemberRole(m)==="teacher"){
      linkedIds.add(String(m.id));
      const nm=String(m.name||"").trim().toLowerCase();
      if(nm)linkedNames.add(nm);
    }
  });
  return (DB.teachers||[]).filter(t=>{
    const tid=String(t.userId||t.id||"");
    const tname=String(t.name||"").trim().toLowerCase();
    return !linkedIds.has(tid)&&(!tname||!linkedNames.has(tname));
  });
}
function matchesSubFilters(item,isPublicTeacher=false){
  const q=String(subFilters.q||"").trim().toLowerCase();
  if(q){
    const tp=!isPublicTeacher?findTeacherProfileForMember(item):item;
    const hay=[item.name,item.id,item.phone,item.email,item.grade,item.subject,tp?.subject,item.status].filter(Boolean).join(" ").toLowerCase();
    if(!hay.includes(q))return false;
  }
  if(subFilters.status&&!isPublicTeacher){
    if(String(item.status||"")!==subFilters.status)return false;
  }
  if(subFilters.grade){
    if(isPublicTeacher){
      const grades=Array.isArray(item.grades)?item.grades:[];
      if(!grades.includes(subFilters.grade))return false;
    }else if(String(item.grade||"")!==subFilters.grade){
      const tp=findTeacherProfileForMember(item);
      if(!tp||!Array.isArray(tp.grades)||!tp.grades.includes(subFilters.grade))return false;
    }
  }
  if(subFilters.verified&&!isPublicTeacher){
    if(subFilters.verified==="yes"&&!item.emailVerified)return false;
    if(subFilters.verified==="no"&&item.emailVerified)return false;
  }
  return true;
}
function setSubTab(tab){subTab=tab;render()}
function setSubFilter(key,val){subFilters[key]=val;render()}
function resetSubFilters(){subFilters={q:"",status:"",grade:"",verified:""};render()}
function filterSubTable(val){
  subFilters.q=val;
  const wrap=document.getElementById("subTableWrap");
  const cnt=document.getElementById("subCount");
  if(!wrap){render();return}
  const res=renderSubscribersTableHtml();
  wrap.innerHTML=res.html;
  if(cnt)cnt.textContent=res.countText;
}
function renderSubscribersTableHtml(){
  const all=getAllSubscribers();
  const base=subTab==="all"?all:all.filter(m=>normalizeMemberRole(m)===subTab);
  const rows=base.filter(m=>matchesSubFilters(m,false));
  const unlinkedTeachers=subTab==="teachers"?getUnlinkedTeacherProfiles().filter(t=>matchesSubFilters(t,true)):[];
  const statusBadge=s=>{
    const cls=s==="مفعّل"?"grn":s==="مرفوض"?"red":"";
    return `<span class="badge ${cls}">${esc(s||"—")}</span>`;
  };
  let html="";
  if(subTab==="students"){
    html=`<div class="tbl"><table><thead><tr><th>الطالب</th><th>الصف الدراسي</th><th>التواصل</th><th>الحالة</th><th>النقاط</th><th>الكورسات والمدفوعات (كم ومتى)</th><th>إجراءات</th></tr></thead><tbody>
      ${rows.map(r=>{
        const details=getStudentEnrollmentDetails(r.id);
        const totalPaid=details.reduce((sum,d)=>sum+d.amount,0);
        const pendingReqs=(DB.requests||[]).filter(req=>String(req.studentId)===String(r.id)&&(req.paymentStatus||"pending_verification")==="pending_verification");
        return `<tr>
          <td><b>${esc(r.name||"—")}</b>${preview?"":`<br><code class="enroll-uid" dir="ltr">${esc(r.id)}</code>`}</td>
          <td>${esc(r.grade||"—")}</td>
          <td>${r.email?`<span dir="ltr">${esc(r.email)}</span>`:""}${r.phone&&r.phone!=="—"?`${r.email?"<br>":""}<span dir="ltr">${esc(r.phone)}</span>`:(!r.email?"—":"")}</td>
          <td>${statusBadge(r.status)}</td>
          <td>${esc(r.points||0)}</td>
          <td style="min-width:250px">${details.length?`<div class="stu-enroll-list">
            ${details.map(d=>`<div class="stu-enroll-item">
              <div class="stu-enroll-top">
                ${d.course?`<button type="button" class="badge enroll-course-chip" onclick="openCourseLessons('${esc(d.course.id)}')">${esc(d.title)}</button>`:`<span class="badge">${esc(d.title)}</span>`}
                <span class="badge ${d.amount?"grn":""}">${d.amount?esc(d.amount)+" جنيه":"مجاني"}</span>
              </div>
              <small class="muted">${esc(d.dateStr||"تاريخ غير مسجّل")}${d.methodLabel?` · ${esc(d.methodLabel)}`:""}</small>
            </div>`).join("")}
            ${totalPaid>0?`<div class="stu-total-paid">إجمالي المدفوع: <b>${esc(totalPaid)} جنيه</b> (${details.length} كورس)</div>`:""}
          </div>`:`<span class="muted">غير مشترك بعد</span>`}${pendingReqs.length?`<div style="margin-top:4px"><span class="badge">طلب دفع معلّق (${pendingReqs.length})</span></div>`:""}</td>
          <td><button class="btn ghost sm" data-id="${esc(r.id)}" onclick="editMemberAccess(this.dataset.id)">تعديل</button> ${r.status!=="مفعّل"?`<button class="btn green sm" onclick="setStatus('students','${esc(r.id)}','مفعّل')">تفعيل</button> `:""}<button class="btn red sm" onclick="confirmDelItem('students','${esc(r.id)}')">حذف</button></td>
        </tr>`;
      }).join("")||`<tr><td colspan="7" class="muted" style="text-align:center;padding:18px">لا يوجد طلاب مطابقون للفلاتر الحالية.</td></tr>`}
    </tbody></table></div>`;
  }else if(subTab==="teachers"){
    html=`<div class="tbl"><table><thead><tr><th>المدرس</th><th>المادة</th><th>الحالة</th><th>الكورسات</th><th>الصلاحيات</th><th>إجراءات</th></tr></thead><tbody>
      ${rows.map(r=>{
        const tp=findTeacherProfileForMember(r);
        const courseCount=tp?DB.courses.filter(c=>String(c.teacherId)===String(tp.id)).length:0;
        return `<tr>
          <td><b>${esc(r.name||"—")}</b>${preview?"":`<br><code class="enroll-uid" dir="ltr">${esc(r.id)}</code>`}</td>
          <td>${esc(tp?.subject||r.subject||"—")}</td>
          <td>${statusBadge(r.status)}</td>
          <td>${tp?courseCount:"—"}</td>
          <td>${(r.permissions||[]).map(p=>esc(MEMBER_PERMISSION_LABELS[p]||p)).join("، ")||"بدون صلاحيات إضافية"}</td>
          <td>${tp?`<button class="btn sm" data-id="${esc(tp.id)}" onclick="openAdminTeacherPage(this.dataset.id)">صفحة المدرس</button> `:""}<button class="btn ghost sm" data-id="${esc(r.id)}" onclick="editMemberAccess(this.dataset.id)">تعديل</button> ${r.status!=="مفعّل"?`<button class="btn green sm" onclick="setStatus('students','${esc(r.id)}','مفعّل')">تفعيل</button> `:""}<button class="btn red sm" onclick="confirmDelItem('students','${esc(r.id)}')">حذف</button></td>
        </tr>`;
      }).join("")||`<tr><td colspan="6" class="muted" style="text-align:center;padding:18px">لا يوجد حسابات مدرسين مرتبطة مطابقة للفلاتر.</td></tr>`}
    </tbody></table></div>`;
    if(unlinkedTeachers.length){
      html+=`<div class="sub-linked-box">
        <div class="sec-head" style="margin-bottom:8px"><div><h3>صفحات المدرسين الظاهرة بالموقع (${unlinkedTeachers.length})</h3><p class="sub">مدرسون لديهم صفحة عامة على الموقع بدون حساب دخول مرتبط بدور «مدرس».</p></div><button class="btn ghost sm" onclick="adminSec='teachers';selectedAdminTeacherId='';render()">إدارة المدرسين</button></div>
        <div class="tbl"><table><thead><tr><th>المدرس</th><th>المادة</th><th>الصفوف</th><th>الكورسات</th><th>إجراءات</th></tr></thead><tbody>
          ${unlinkedTeachers.map(t=>`<tr>
            <td><b>${esc(t.name||"—")}</b></td>
            <td><span class="badge">${esc(t.subject||"—")}</span></td>
            <td>${esc((t.grades||[]).join("، ")||"—")}</td>
            <td>${DB.courses.filter(c=>String(c.teacherId)===String(t.id)).length}</td>
            <td><button class="btn sm" data-id="${esc(t.id)}" onclick="openAdminTeacherPage(this.dataset.id)">صفحة المدرس</button> <button class="btn ghost sm" data-id="${esc(t.id)}" onclick="editTeacher(this.dataset.id)">تعديل</button></td>
          </tr>`).join("")}
        </tbody></table></div>
      </div>`;
    }
  }else if(subTab==="admins"){
    html=`<div class="tbl"><table><thead><tr><th>المدير</th><th>UID</th><th>الحالة</th><th>الصلاحيات</th><th>إجراءات</th></tr></thead><tbody>
      ${rows.map(r=>`<tr>
        <td><b>${esc(r.name||"—")}</b>${r.email?`<br><small class="muted" dir="ltr">${esc(r.email)}</small>`:""}</td>
        <td dir="ltr"><code class="enroll-uid">${esc(r.id)}</code></td>
        <td>${statusBadge(r.status)}</td>
        <td>${(r.permissions||[]).map(p=>esc(MEMBER_PERMISSION_LABELS[p]||p)).join("، ")||"صلاحيات كاملة"}</td>
        <td><button class="btn ghost sm" data-id="${esc(r.id)}" onclick="editMemberAccess(this.dataset.id)">تعديل</button> ${String(r.id)!==String(session?.id)?`<button class="btn red sm" onclick="confirmDelItem('students','${esc(r.id)}')">حذف</button>`:""}</td>
      </tr>`).join("")||`<tr><td colspan="5" class="muted" style="text-align:center;padding:18px">لا يوجد مديرون مطابقون للفلاتر.</td></tr>`}
    </tbody></table></div>`;
  }else{
    html=`<div class="tbl"><table><thead><tr><th>الاسم</th><th>الدور</th><th>الصف / المادة</th><th>الحالة</th><th>النقاط</th><th>إجراءات</th></tr></thead><tbody>
      ${rows.map(r=>{
        const role=normalizeMemberRole(r);
        const tp=role==="teacher"?findTeacherProfileForMember(r):null;
        return `<tr>
          <td><b>${esc(r.name||"—")}</b>${preview?"":`<br><code class="enroll-uid" dir="ltr">${esc(r.id)}</code>`}</td>
          <td><span class="badge ${role==="admin"?"red":role==="teacher"?"grn":""}">${MEMBER_ROLE_LABELS[role]||role}</span></td>
          <td>${esc(role==="teacher"?(tp?.subject||r.subject||"—"):(r.grade||"—"))}</td>
          <td>${statusBadge(r.status)}</td>
          <td>${esc(r.points||0)}</td>
          <td><button class="btn ghost sm" data-id="${esc(r.id)}" onclick="editMemberAccess(this.dataset.id)">تعديل</button> ${r.status!=="مفعّل"?`<button class="btn green sm" onclick="setStatus('students','${esc(r.id)}','مفعّل')">تفعيل</button> `:""}<button class="btn red sm" onclick="confirmDelItem('students','${esc(r.id)}')">حذف</button></td>
        </tr>`;
      }).join("")||`<tr><td colspan="6" class="muted" style="text-align:center;padding:18px">لا يوجد مشتركون مطابقون للفلاتر.</td></tr>`}
    </tbody></table></div>`;
  }
  const totalUnlinked=subTab==="teachers"?unlinkedTeachers.length:0;
  const countText=subTab==="teachers"&&totalUnlinked
    ?`عرض ${rows.length} حساب مدرس + ${totalUnlinked} صفحة مدرس`
    :`عرض ${rows.length} من ${base.length}`;
  return {html,countText};
}
function renderSubscribersPage(){
  const all=getAllSubscribers();
  const studentsCnt=all.filter(m=>normalizeMemberRole(m)==="student").length;
  const teachersAccCnt=all.filter(m=>normalizeMemberRole(m)==="teacher").length;
  const unlinkedTeachersCnt=getUnlinkedTeacherProfiles().length;
  const adminsCnt=all.filter(m=>normalizeMemberRole(m)==="admin").length;
  const hasFilter=Boolean(subFilters.q||subFilters.status||subFilters.grade||subFilters.verified);
  const res=renderSubscribersTableHtml();
  const showVerified=!preview&&all.some(m=>typeof m.emailVerified==="boolean");
  const tabs=[
    ["students","طلاب",studentsCnt],
    ["teachers","مدرسين",teachersAccCnt+unlinkedTeachersCnt],
    ["admins","مديرين",adminsCnt],
    ["all","الكل",all.length]
  ];
  return `<div class="panel subscribers-panel">
    <div class="sec-head">
      <div>
        <h2>المشتركين</h2>
        <p class="sub">إدارة جميع الحسابات مقسّمة إلى طلاب ومدرسين ومديرين مع فلاتر بحث وتصفية سريعة.</p>
      </div>
      <div class="card-actions">
        ${subTab==="teachers"?`<button class="btn green sm" onclick="addTeacher()">+ إضافة مدرس</button>`:""}
        ${subTab==="admins"?`<button class="btn green sm" onclick="addAdminMember()">+ إضافة أدمن</button>`:""}
        ${isCloudAdmin()?`<button class="btn ghost sm" onclick="syncRoleFromCloud()">تحديث القائمة</button>`:""}
      </div>
    </div>
    <div class="sub-tabs" role="tablist">
      ${tabs.map(([k,label,cnt])=>`<button type="button" role="tab" aria-selected="${subTab===k}" class="sub-tab ${subTab===k?"on":""}" onclick="setSubTab('${k}')"><span>${label}</span><b>${cnt}</b></button>`).join("")}
    </div>
    <div class="sub-filters">
      <input type="search" id="subSearch" placeholder="بحث بالاسم، الموبايل، البريد، UID، المادة..." value="${esc(subFilters.q)}" oninput="filterSubTable(this.value)">
      <select onchange="setSubFilter('status',this.value)" aria-label="تصفية بالحالة">
        <option value="">كل الحالات</option>
        ${["مفعّل","قيد المراجعة","مرفوض"].map(s=>`<option value="${s}" ${subFilters.status===s?"selected":""}>${s}</option>`).join("")}
      </select>
      ${subTab!=="admins"?`<select onchange="setSubFilter('grade',this.value)" aria-label="تصفية بالصف الدراسي">
        <option value="">كل الصفوف</option>
        ${GRADES.map(g=>`<option value="${g}" ${subFilters.grade===g?"selected":""}>${g}</option>`).join("")}
      </select>`:""}
      ${showVerified?`<select onchange="setSubFilter('verified',this.value)" aria-label="تصفية بتفعيل البريد">
        <option value="">كل حالات البريد</option>
        <option value="yes" ${subFilters.verified==="yes"?"selected":""}>بريد مفعّل</option>
        <option value="no" ${subFilters.verified==="no"?"selected":""}>غير مفعّل</option>
      </select>`:""}
      ${hasFilter?`<button type="button" class="btn ghost sm" onclick="resetSubFilters()">مسح الفلاتر</button>`:""}
      <span id="subCount" class="muted sub-count">${esc(res.countText)}</span>
    </div>
    <div id="subTableWrap">${res.html}</div>
  </div>`;
}
function membersPage(){
  const members=getAllSubscribers();
  return `<div class="panel members-panel"><div class="sec-head"><div><h2>الأعضاء والصلاحيات</h2><p class="sub">غيّر دور العضو أو امنحه صلاحيات محددة. إضافة الأدمن تتم لحساب Google موجود.</p></div><button class="btn green" onclick="addAdminMember()">+ إضافة أدمن</button></div>
  <div class="tbl"><table><thead><tr><th>الاسم</th><th>UID</th><th>الدور</th><th>الحالة</th><th>الصلاحيات</th><th>إجراء</th></tr></thead><tbody>
  ${members.map(m=>`<tr><td>${esc(m.name||"—")}</td><td dir="ltr"><code>${esc(m.id)}</code></td><td><span class="badge ${m.role==="admin"?"red":m.role==="teacher"?"grn":""}">${MEMBER_ROLE_LABELS[m.role]||m.role||"طالب"}</span></td><td>${esc(m.status||"—")}</td><td>${(m.permissions||[]).map(p=>esc(MEMBER_PERMISSION_LABELS[p]||p)).join("، ")||"بدون صلاحيات إضافية"}</td><td><button class="btn sm" data-member-id="${esc(m.id)}" onclick="editMemberAccess(this.dataset.memberId)">تعديل</button> <button class="btn red sm" onclick="confirmDelItem('members','${esc(m.id)}')">حذف</button></td></tr>`).join("")||`<tr><td colspan="6">لا يوجد أعضاء. سجّل حسابًا بجوجل أولاً.</td></tr>`}
  </tbody></table></div></div>`;
}
function gradeResult(id){
  const r=DB.results.find(x=>String(x.id)===String(id));
  if(!r){toast("النتيجة غير موجودة");return}
  modal(`<form class="editor-form" data-id="${esc(r.id)}" onsubmit="event.preventDefault();submitEditResult(this)">
    <h3>تصحيح / تعديل النتيجة</h3>
    <p class="muted">الطالب: <b>${esc(r.studentName||(student(r.studentId)||{}).name||"—")}</b></p>
    <fieldset>
      <div class="form-grid">
        <label>العنوان<input name="title" required maxlength="160" value="${esc(r.title||"")}"></label>
        <label>النوع<select name="type"><option value="امتحان" ${r.type==="امتحان"?"selected":""}>امتحان</option><option value="واجب" ${r.type==="واجب"?"selected":""}>واجب</option></select></label>
      </div>
      <div class="form-grid">
        <label>الدرجة<input name="score" type="number" step="0.5" min="0" placeholder="اتركه فارغاً لـ قيد التصحيح" value="${r.score!=null?esc(r.score):""}"></label>
        <label>الدرجة النهائية<input name="total" type="number" step="0.5" min="1" max="1000" value="${esc(r.total||10)}"></label>
      </div>
      ${r.answer?`<label>إجابة الطالب<textarea rows="3" readonly>${esc(r.answer)}</textarea></label>`:""}
      <div class="card-actions" style="margin-top:12px">
        <button type="submit" class="btn green">حفظ التعديلات</button>
        <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
      </div>
    </fieldset>
  </form>`);
}
async function submitEditResult(form){
  const id=form.dataset.id;
  const r=DB.results.find(x=>String(x.id)===String(id));
  if(!r){closeModal();return}
  const title=form.elements.title.value.trim();
  const type=form.elements.type.value==="واجب"?"واجب":"امتحان";
  const total=Math.max(1,Math.min(1000,Number(form.elements.total.value)||10));
  const rawScore=form.elements.score.value.trim();
  const score=rawScore===""?null:Number(rawScore);
  if(!title){toast("أدخل العنوان");return}
  if(score!==null&&(!Number.isFinite(score)||score<0||score>total)){toast("الدرجة يجب أن تكون بين 0 والدرجة النهائية");return}
  if(isCloudAdmin()){
    try{
      await window.FRAME_FB.editResultDoc(id,{title,type,total,score});
      await syncRoleFromCloud();closeModal();toast("تم حفظ التعديلات");return;
    }catch(e){
      console.error("editResultDoc failed:",e);
      if(score!==null){
        try{await window.FRAME_FB.gradeResultDoc(id,score);await syncRoleFromCloud();closeModal();toast("تم حفظ الدرجة (حدّث قواعد Firestore لتعديل العنوان)");return}catch{}
      }
      toast("تعذّر حفظ التعديلات");return;
    }
  }
  r.title=title;r.type=type;r.total=total;r.score=score;
  save();closeModal();render();toast("تم حفظ التعديلات");
}

// ===== إدارة الواجبات والامتحانات (إضافة / تعديل / حذف / حل) =====
let assessTab="manage",assessFilters={q:"",type:"",courseId:""};
function setAssessTab(t){assessTab=t;render()}
function setAssessFilter(k,v){assessFilters[k]=v;render()}
function filterAssessTable(val){
  assessFilters.q=val;
  const wrap=document.getElementById("assessTableWrap");
  if(!wrap){render();return}
  const allowed=wrap.dataset.scope==="teacher"
    ?DB.courses.filter(c=>String(c.teacherId)===String(wrap.dataset.tid)).map(c=>String(c.id))
    :null;
  wrap.innerHTML=renderAssessmentsListHtml(allowed);
}
function renderAssessmentsListHtml(allowedCourseIds=null){
  const list=(DB.assessments||[]).filter(a=>!allowedCourseIds||allowedCourseIds.includes(String(a.courseId)));
  const q=String(assessFilters.q||"").trim().toLowerCase();
  const filtered=list.filter(a=>{
    if(assessFilters.type&&a.type!==assessFilters.type)return false;
    if(assessFilters.courseId&&String(a.courseId)!==String(assessFilters.courseId))return false;
    if(q){
      const cTitle=(course(a.courseId)||{}).title||"";
      if(![a.title,a.description,a.type,cTitle].join(" ").toLowerCase().includes(q))return false;
    }
    return true;
  });
  return `<div class="tbl"><table><thead><tr><th>العنوان</th><th>النوع</th><th>الكورس</th><th>الدرجة</th><th>المحتوى</th><th>موعد التسليم</th><th>إجراءات</th></tr></thead><tbody>
    ${filtered.map(a=>{
      const qCnt=Array.isArray(a.questions)?a.questions.length:0;
      const cTitle=(course(a.courseId)||{}).title||"—";
      const safeLink=a.link&&/^https?:\/\//i.test(a.link)?a.link:"";
      return `<tr>
        <td><b>${esc(a.title)}</b>${a.description?`<br><small class="muted">${esc(String(a.description).slice(0,70))}${String(a.description).length>70?"…":""}</small>`:""}</td>
        <td><span class="badge ${a.type==="امتحان"?"red":"grn"}">${esc(a.type)}</span></td>
        <td>${esc(cTitle)}</td>
        <td>${esc(a.totalPoints||0)}</td>
        <td>${qCnt?`<span class="badge">${qCnt} سؤال</span>`:""}${safeLink?` <a class="badge" href="${esc(safeLink)}" target="_blank" rel="noopener noreferrer">رابط ↗</a>`:(!qCnt?`<span class="muted">تسليم نصي</span>`:"")}</td>
        <td>${esc(a.dueDate||"—")}</td>
        <td>
          <button type="button" class="btn ghost sm" onclick="assessmentModal('${esc(a.id)}')">تعديل</button>
          <button type="button" class="btn red sm" onclick="confirmDelItem('assessments','${esc(a.id)}')">حذف</button>
        </td>
      </tr>`;
    }).join("")||`<tr><td colspan="7" class="muted" style="text-align:center;padding:18px">لا توجد امتحانات أو واجبات مضافة بعد. اضغط «+ إضافة امتحان / واجب» للبدء.</td></tr>`}
  </tbody></table></div>`;
}
function renderAssessmentsPanel(teacherScopeId=""){
  const isTeacherScope=Boolean(teacherScopeId);
  const coursesList=isTeacherScope?DB.courses.filter(c=>String(c.teacherId)===String(teacherScopeId)):DB.courses;
  const allowedIds=isTeacherScope?coursesList.map(c=>String(c.id)):null;
  const assessAll=(DB.assessments||[]).filter(a=>!allowedIds||allowedIds.includes(String(a.courseId)));
  const resAll=(DB.results||[]).filter(r=>!allowedIds||allowedIds.includes(String(r.courseId)));
  const pendingCnt=resAll.filter(r=>r.score==null).length;
  return `<div class="panel">
    <div class="sec-head">
      <div>
        <h2>${isTeacherScope?"واجباتي وامتحاناتي":"الواجبات والامتحانات"}</h2>
        <p class="sub">إضافة وتعديل وحذف الامتحانات والواجبات مع أسئلة اختيار من متعدد أو روابط خارجية، ومراجعة وتصحيح نتائج الطلاب.</p>
      </div>
      <div class="card-actions">
        <button type="button" class="btn green" onclick="assessmentModal('','${esc(teacherScopeId)}')">+ إضافة امتحان / واجب</button>
      </div>
    </div>
    <div class="sub-tabs" role="tablist">
      <button type="button" role="tab" aria-selected="${assessTab==="manage"}" class="sub-tab ${assessTab==="manage"?"on":""}" onclick="setAssessTab('manage')"><span>الواجبات والامتحانات</span><b>${assessAll.length}</b></button>
      <button type="button" role="tab" aria-selected="${assessTab==="results"}" class="sub-tab ${assessTab==="results"?"on":""}" onclick="setAssessTab('results')"><span>نتائج وتسليمات الطلاب</span><b>${resAll.length}${pendingCnt?` (${pendingCnt})`:""}</b></button>
    </div>
    ${assessTab==="manage"?`
      <div class="sub-filters">
        <input type="search" placeholder="بحث بالعنوان أو الوصف أو الكورس..." value="${esc(assessFilters.q)}" oninput="filterAssessTable(this.value)">
        <select onchange="setAssessFilter('type',this.value)" aria-label="تصفية بالنوع">
          <option value="">الكل (امتحان / واجب)</option>
          <option value="امتحان" ${assessFilters.type==="امتحان"?"selected":""}>امتحان</option>
          <option value="واجب" ${assessFilters.type==="واجب"?"selected":""}>واجب</option>
        </select>
        <select onchange="setAssessFilter('courseId',this.value)" aria-label="تصفية بالكورس">
          <option value="">كل الكورسات</option>
          ${coursesList.map(c=>`<option value="${esc(c.id)}" ${String(assessFilters.courseId)===String(c.id)?"selected":""}>${esc(c.title)}</option>`).join("")}
        </select>
      </div>
      <div id="assessTableWrap" data-scope="${isTeacherScope?"teacher":"admin"}" data-tid="${esc(teacherScopeId)}">${renderAssessmentsListHtml(allowedIds)}</div>
    `:`
      <div class="tbl"><table><thead><tr><th>الطالب</th><th>الكورس</th><th>النوع</th><th>العنوان</th><th>النتيجة</th><th>إجراءات</th></tr></thead><tbody>
        ${resAll.map(r=>`<tr>
          <td><b>${esc(r.studentName||(student(r.studentId)||{}).name||"—")}</b></td>
          <td>${esc((course(r.courseId)||{}).title||"—")}</td>
          <td><span class="badge ${r.type==="امتحان"?"red":"grn"}">${esc(r.type||"—")}</span></td>
          <td>${esc(r.title||"—")}</td>
          <td>${r.score==null?`<span class="badge">قيد التصحيح</span>`:`<b>${esc(r.score)} / ${esc(r.total)}</b>`}</td>
          <td><button type="button" class="btn sm" onclick="gradeResult('${esc(r.id)}')">${r.score==null?"تصحيح":"تعديل"}</button> ${guard("admin")?`<button type="button" class="btn red sm" onclick="confirmDelItem('results','${esc(r.id)}')">حذف</button>`:""}</td>
        </tr>`).join("")||`<tr><td colspan="6" class="muted" style="text-align:center;padding:18px">لا توجد تسليمات أو نتائج طلاب بعد.</td></tr>`}
      </tbody></table></div>
    `}
  </div>`;
}
let assessDraftQuestions=[];
function addAssessQuestionRow(){
  const listEl=document.getElementById("assessQList");
  if(!listEl)return;
  const idx=listEl.querySelectorAll(".assess-q-box").length;
  const div=document.createElement("div");
  div.className="assess-q-box";
  div.dataset.idx=String(idx);
  div.innerHTML=assessQuestionBoxHtml(idx,{text:"",options:["","","",""],correct:0});
  listEl.appendChild(div);
}
function removeAssessQuestionRow(btn){
  const box=btn.closest(".assess-q-box");
  if(box)box.remove();
  document.querySelectorAll("#assessQList .assess-q-box").forEach((el,i)=>{
    el.dataset.idx=String(i);
    const num=el.querySelector(".assess-q-num");
    if(num)num.textContent=`سؤال ${i+1}`;
    el.querySelectorAll('input[type="radio"]').forEach(rd=>{rd.name=`aq_correct_${i}`});
  });
}
function assessQuestionBoxHtml(idx,q){
  const opts=[0,1,2,3].map(k=>String((q.options&&q.options[k])||""));
  const correct=Number(q.correct)||0;
  return `<div class="assess-q-head">
      <span class="assess-q-num">سؤال ${idx+1}</span>
      <button type="button" class="btn red sm" onclick="removeAssessQuestionRow(this)">حذف السؤال</button>
    </div>
    <input type="text" class="aq-text" maxlength="500" placeholder="اكتب نص السؤال..." value="${esc(q.text||"")}" style="width:100%">
    <div class="assess-q-opts">
      ${opts.map((opt,k)=>`<div class="assess-opt-row">
        <input type="radio" name="aq_correct_${idx}" value="${k}" ${correct===k?"checked":""} title="تحديد كإجابة صحيحة">
        <input type="text" class="aq-opt" maxlength="200" placeholder="اختيار ${k+1}" value="${esc(opt)}">
      </div>`).join("")}
    </div>
    <small class="muted" style="display:block;margin-top:4px">حدّد الدائرة بجانب الإجابة الصحيحة.</small>`;
}
async function assessmentModal(id="",teacherScopeId=""){
  if(id&&(isCloudAdmin()||hasPermission("manageCourses"))&&window.FRAME_FB?.loadAssessmentAnswers){
    try{const ans=await window.FRAME_FB.loadAssessmentAnswers(id);const ex=(DB.assessments||[]).find(a=>String(a.id)===String(id));
    if(ex&&Array.isArray(ans))ex.questions=(ex.questions||[]).map((q,i)=>({...q,correct:ans[i]??q.correct??0}));}catch(e){}
  }
  const isTeacherScope=Boolean(teacherScopeId);
  const coursesList=isTeacherScope?DB.courses.filter(c=>String(c.teacherId)===String(teacherScopeId)):DB.courses;
  if(!coursesList.length){toast("أضف كورساً أولاً قبل إضافة امتحان أو واجب");return}
  const existing=id?(DB.assessments||[]).find(a=>String(a.id)===String(id)):null;
  const qs=existing&&Array.isArray(existing.questions)?existing.questions:[];
  const initType=existing?.type||"امتحان";
  modal(`<form class="editor-form" data-id="${esc(existing?.id||"")}" onsubmit="event.preventDefault();submitAssessmentForm(this)">
    <h3>${existing?"تعديل "+esc(existing.type):"إضافة امتحان / واجب جديد"}</h3>
    <fieldset>
      <div class="form-grid">
        <label>النوع
          <select name="type" onchange="if(!this.form.dataset.id&&this.form.elements.totalPoints.dataset.touched!=='1')this.form.elements.totalPoints.value=this.value==='واجب'?'10':'20'">
            <option value="امتحان" ${initType==="امتحان"?"selected":""}>امتحان</option>
            <option value="واجب" ${initType==="واجب"?"selected":""}>واجب</option>
          </select>
        </label>
        <label>الكورس
          <select name="courseId" required>
            ${coursesList.map(c=>`<option value="${esc(c.id)}" ${String(existing?.courseId||coursesList[0].id)===String(c.id)?"selected":""}>${esc(c.title)}</option>`).join("")}
          </select>
        </label>
      </div>
      <label>العنوان<input name="title" required maxlength="160" placeholder="مثال: امتحان الفصل الأول" value="${esc(existing?.title||"")}"></label>
      <div class="form-grid">
        <label>الدرجة النهائية<input name="totalPoints" type="number" min="0" max="1000" value="${esc(existing?existing.totalPoints:(initType==="واجب"?10:20))}" oninput="this.dataset.touched='1'"></label>
        <label>موعد التسليم / التاريخ (اختياري)<input name="dueDate" maxlength="80" placeholder="مثال: الجمعة 10 مساءً" value="${esc(existing?.dueDate||"")}"></label>
      </div>
      <label>الوصف والتعليمات (اختياري)<textarea name="description" rows="2" maxlength="3000" placeholder="تفاصيل الامتحان أو الواجب للطلاب">${esc(existing?.description||"")}</textarea></label>
      <label>رابط خارجي اختياري (Google Form / ملف PDF / Drive)<input name="link" type="url" dir="ltr" maxlength="1000" placeholder="https://..." value="${esc(existing?.link||"")}"></label>
      <div style="margin-top:12px">
        <div class="sec-head" style="margin-bottom:6px">
          <b>الأسئلة (اختيار من متعدد — اختياري)</b>
          <button type="button" class="btn sm" onclick="addAssessQuestionRow()">+ إضافة سؤال</button>
        </div>
        <div id="assessQList" class="assess-q-list">
          ${qs.map((q,i)=>`<div class="assess-q-box" data-idx="${i}">${assessQuestionBoxHtml(i,q)}</div>`).join("")}
        </div>
      </div>
      <div class="card-actions" style="margin-top:14px">
        <button type="submit" class="btn green">${existing?"حفظ التعديلات":"إضافة وحفظ"}</button>
        <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
      </div>
    </fieldset>
  </form>`);
}
async function submitAssessmentForm(form){
  const id=form.dataset.id;
  const type=form.elements.type.value==="واجب"?"واجب":"امتحان";
  const courseId=form.elements.courseId.value;
  const title=form.elements.title.value.trim();
  const totalPoints=Math.max(0,Math.min(1000,Number(form.elements.totalPoints.value)||0));
  const dueDate=form.elements.dueDate.value.trim();
  const description=form.elements.description.value.trim();
  const link=form.elements.link.value.trim();
  if(!title){toast("أدخل عنوان الامتحان أو الواجب");return}
  if(link&&!/^https?:\/\//i.test(link)){toast("الرابط يجب أن يبدأ بـ https:// أو http://");return}
  const questions=[...form.querySelectorAll("#assessQList .assess-q-box")].map(box=>{
    const text=box.querySelector(".aq-text")?.value.trim()||"";
    const opts=[...box.querySelectorAll(".aq-opt")].map(el=>el.value.trim()).filter(Boolean);
    const checked=box.querySelector('input[type="radio"]:checked');
    const correct=checked?Math.min(Math.max(0,Number(checked.value)||0),Math.max(0,opts.length-1)):0;
    return {text,options:opts,correct};
  }).filter(q=>q.text&&q.options.length>=2);
  const data={courseId,type,title,totalPoints,dueDate,description,link,questions};
  const btn=form.querySelector('button[type="submit"]');
  if(btn){btn.disabled=true;btn.textContent="جاري الحفظ..."}
  try{
    if(isCloudAdmin()||hasPermission("manageCourses")){
      if(id)await window.FRAME_FB.updateAssessment(id,data);
      else await window.FRAME_FB.createAssessment(data);
      await loadSecondaryPublicIfNeeded(true);
      closeModal();toast(id?"تم حفظ التعديلات":"تمت الإضافة بنجاح");return;
    }
    if(!Array.isArray(DB.assessments))DB.assessments=[];
    if(id){
      const idx=DB.assessments.findIndex(a=>String(a.id)===String(id));
      if(idx>=0)DB.assessments[idx]={...DB.assessments[idx],...data};
    }else{
      DB.assessments.push({id:"a_"+Date.now(),...data});
    }
    save();closeModal();render();toast(id?"تم حفظ التعديلات":"تمت الإضافة بنجاح");
  }catch(e){
    console.error("submitAssessmentForm failed:",e);
    toast(e?.message&&!String(e.message).startsWith("{")?String(e.message):"تعذّر الحفظ — تأكد من نشر قواعد Firestore المحدّثة");
    if(btn){btn.disabled=false;btn.textContent=id?"حفظ التعديلات":"إضافة وحفظ"}
  }
}
function openAssessmentModal(aid){
  const a=(DB.assessments||[]).find(x=>String(x.id)===String(aid));
  if(!a){toast("العنصر غير موجود");return}
  const qs=Array.isArray(a.questions)?a.questions:[];
  const safeLink=a.link&&/^https?:\/\//i.test(a.link)?a.link:"";
  modal(`<form class="editor-form" data-id="${esc(a.id)}" onsubmit="event.preventDefault();submitStudentAssessment(this)">
    <h3>${esc(a.type)}: ${esc(a.title)}</h3>
    ${a.description?`<p class="muted">${esc(a.description)}</p>`:""}
    <div class="badges" style="margin-bottom:8px">
      <span class="badge ${a.type==="امتحان"?"red":"grn"}">${esc(a.type)}</span>
      <span class="badge">${esc(a.totalPoints||0)} درجة</span>
      ${a.dueDate?`<span class="badge">الموعد: ${esc(a.dueDate)}</span>`:""}
    </div>
    ${safeLink?`<p><a class="btn ghost sm" href="${esc(safeLink)}" target="_blank" rel="noopener noreferrer">فتح رابط ${esc(a.type)} ↗</a></p>`:""}
    ${qs.length?qs.map((q,i)=>`<div class="assess-solve-q">
      <p>${i+1}. ${esc(q.text)}</p>
      ${(q.options||[]).map((opt,k)=>`<label><input type="radio" name="sq_${i}" value="${k}" required> <span>${esc(opt)}</span></label>`).join("")}
    </div>`).join(""):`<label>اكتب إجابتك / رابط حلك<textarea name="answer" rows="4" placeholder="اكتب إجابة الواجب هنا..."></textarea></label>`}
    <div class="card-actions" style="margin-top:12px">
      <button type="submit" class="btn green">${a.type==="امتحان"?"تسليم الامتحان":"تسليم الواجب"}</button>
      <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
    </div>
  </form>`);
}
async function submitStudentAssessment(form){
  const a=(DB.assessments||[]).find(x=>String(x.id)===String(form.dataset.id));
  if(!a){closeModal();return}
  const qs=Array.isArray(a.questions)?a.questions:[];
  let total=Number(a.totalPoints)||10,answer="";
  if(qs.length){
    const picks=qs.map((q,i)=>{const r=form.querySelector(`input[name="sq_${i}"]:checked`);return r?Number(r.value):null});
    answer="إجابات الطالب (اختيارات): "+picks.map((v,i)=>(i+1)+") "+(v===null?"—":(qs[i].options?.[v]||v))).join(" | ");
    if(a.type==="امتحان")total=Math.min(20,Math.max(1,qs.length));
  }else{
    answer=form.elements.answer?form.elements.answer.value.trim():"";
  }
  if(isCloudUser()&&cloudState.hasCloudData){
    try{
      await window.FRAME_FB.submitExamOrHw({courseId:a.courseId,type:a.type,title:a.title,total,answer});
      await syncRoleFromCloud();
      closeModal();
      toast("تم التسليم! النتيجة هتظهر بعد مراجعة المدرس");
      return;
    }catch(e){console.error("submitStudentAssessment failed:",e);toast("تعذّر التسليم — تأكد من تفعيل البريد أو قواعد Firestore");return}
  }
  if(session&&session.role==="student")DB.results.push({id:Date.now(),studentId:session.id,studentName:session.name,courseId:a.courseId,type:a.type,title:a.title,score:null,total,answer});
  save();closeModal();render();
  toast("تم التسليم! النتيجة هتظهر بعد مراجعة المدرس");
}
function replyForumModal(id){
  const f=DB.forum.find(x=>String(x.id)===String(id));if(!f)return;
  modal(`<form class="editor-form" data-id="${esc(f.id)}" onsubmit="event.preventDefault();submitReplyForum(this)">
    <h3>تعديل السؤال والرد · ${esc(f.author||"")}</h3>
    <fieldset>
      <label>نص السؤال<textarea name="text" rows="3" maxlength="2000">${esc(f.text||"")}</textarea></label>
      <label>الرد<textarea name="reply" rows="3" maxlength="2000">${esc(f.reply||"")}</textarea></label>
      <div class="card-actions">
        <button class="btn green">حفظ التعديلات</button>
        <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
      </div>
    </fieldset>
  </form>`);
}
async function submitReplyForum(form){
  const id=form.dataset.id,f=DB.forum.find(x=>String(x.id)===String(id));if(!f)return;
  const text=form.elements.text.value.trim(),reply=form.elements.reply.value.trim();
  if(!text){toast("نص السؤال لا يمكن أن يكون فارغًا");return}
  if(isCloudAdmin()){
    try{await window.FRAME_FB.replyForumPost(id,reply,text);await loadSecondaryPublicIfNeeded(true);closeModal();toast("تم حفظ التعديل والرد");return}catch(e){console.error("replyForumPost failed:",e);toast("تعذّر حفظ الرد");return}
  }
  f.text=text;f.reply=reply;save();closeModal();render();toast("تم حفظ التعديل والرد");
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
  b.showDarkToggle=false;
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
    img.onload=async()=>{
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
      if(isCloudAdmin()){
        const branding=SITE().branding,previous=branding.logo;
        try{
          try{
            branding.logo=await window.FRAME_FB.uploadMedia(await (await fetch(safeOut)).blob(),"images");
          }catch(uploadErr){
            console.warn("Storage upload failed for logo, falling back to inline data URL:",uploadErr);
            if(safeOut.length<=150000)branding.logo=safeOut;
            else throw uploadErr;
          }
          await window.FRAME_FB.saveSiteConfig(SITE());
          render();toast("تم تحديث اللوجو");
        }catch(err){console.error("uploadLogo failed:",err);branding.logo=previous;toast("تعذّر حفظ اللوجو في Firebase")}
        return;
      }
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
    <label><input type="checkbox" id="b_ssrh" ${b.showSearchBtn!==false?"checked":""}> إظهار زر البحث</label>
    <label ${preview?"":"hidden"}><input type="checkbox" id="b_sdb" ${b.showDemoButtons!==false?"checked":""}> إظهار أزرار الدخول التجريبي</label>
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
    <label>نص حقوق الملكية</label><input id="f_copy" value="${!preview&&m.footerCopyright?.includes("تجريبية")?"© 2026 "+esc(b.name):esc(m.footerCopyright||"")}">
    <br><br><button class="btn green" onclick="saveFooterSettings()">حفظ نصوص الفوتر</button>
  </div>`;
}
let adminCourseSearch="";
function filterAdminCourses(val){
  adminCourseSearch=val;
  const wrap=document.getElementById("adminCoursesTableWrap");
  if(!wrap){render();return}
  const filteredCourses=adminTeacherFilter?DB.courses.filter(c=>String(c.teacherId)===String(adminTeacherFilter)):DB.courses;
  wrap.innerHTML=renderAdminCoursesRowsHtml(filteredCourses);
}
function renderAdminCoursesRowsHtml(coursesList){
  const q=String(adminCourseSearch||"").trim().toLowerCase();
  const rows=coursesList.filter(c=>{
    if(!q)return true;
    const tObj=teacher(c.teacherId);
    const enrolls=getCourseEnrollmentDetails(c.id);
    const hay=[c.title,c.grade,c.subject,c.pkg,tObj?.name,tObj?.subject,...enrolls.map(e=>e.name)].filter(Boolean).join(" ").toLowerCase();
    return hay.includes(q);
  });
  return `<div class="tbl"><table><thead><tr><th>الكورس</th><th>المدرس / المدرسين</th><th>الطلاب المشتركين</th><th>السعر / الدروس</th><th>إجراءات</th></tr></thead><tbody>
    ${rows.map(c=>{
      const tObj=teacher(c.teacherId);
      const otherSubjectTeachers=(DB.teachers||[]).filter(t=>String(t.id)!==String(c.teacherId)&&c.subject&&t.subject===c.subject);
      const enrolls=getCourseEnrollmentDetails(c.id);
      const totalRev=enrolls.reduce((sum,e)=>sum+e.amount,0);
      return `<tr>
        <td><b>${esc(c.title)}</b><div class="badges" style="margin-top:4px"><span class="badge">${esc(c.grade||"—")}</span>${c.pkg?`<span class="badge">${esc(c.pkg)}</span>`:""}</div></td>
        <td style="min-width:150px">
          ${tObj?`<button type="button" class="badge grn enroll-course-chip" onclick="openAdminTeacherPage('${esc(tObj.id)}')">👨‍🏫 ${esc(tObj.name)}${tObj.subject?` · ${esc(tObj.subject)}`:""}</button>`:`<span class="muted">غير محدد</span>`}
          ${otherSubjectTeachers.length?`<div class="muted" style="font-size:11px;margin-top:4px">مدرسو نفس المادة: ${otherSubjectTeachers.map(t=>`<a href="#" onclick="openAdminTeacherPage('${esc(t.id)}');return false">${esc(t.name)}</a>`).join("، ")}</div>`:""}
        </td>
        <td style="min-width:210px">
          ${enrolls.length?`<div class="stu-enroll-list">
            <div class="badges">
              <span class="badge grn">${enrolls.length} طالب</span>
              ${totalRev>0?`<span class="badge">${esc(totalRev)} جنيه</span>`:""}
            </div>
            <div class="badges">
              ${enrolls.slice(0,3).map(e=>`<span class="badge">${esc(e.name)}${e.amount?` (${esc(e.amount)}ج)`:""}</span>`).join("")}
              ${enrolls.length>3?`<span class="badge">+${enrolls.length-3}</span>`:""}
            </div>
            <button type="button" class="btn ghost sm" onclick="openCourseStudentsModal('${esc(c.id)}')">عرض الطلاب والمدفوعات (${enrolls.length})</button>
          </div>`:`<span class="muted">لا يوجد طلاب مشتركون بعد</span>`}
        </td>
        <td><b>${c.price?esc(c.price)+" جنيه":"مجاني"}</b><br><small class="muted">${(c.lessons||[]).length} درس</small></td>
        <td>
          <div class="card-actions" style="gap:4px">
            <button class="btn green sm" data-cid="${esc(c.id)}" onclick="openCourseLessons(this.dataset.cid)">الدروس</button>
            <button class="btn ghost sm" data-id="${esc(c.id)}" onclick="editCourse(this.dataset.id)">تعديل</button>
            <button class="btn sm" data-id="${esc(c.id)}" onclick="mediaForm(this.dataset.id,-1,true)">غلاف</button>
            ${tObj?`<button class="btn ghost sm" data-tid="${esc(tObj.id)}" onclick="openAdminTeacherPage(this.dataset.tid)">صفحة المدرس</button>`:""}
            <button class="btn red sm" onclick="confirmDelItem('courses','${esc(c.id)}')">حذف</button>
          </div>
        </td>
      </tr>`;
    }).join("")||`<tr><td colspan="5" class="muted" style="text-align:center;padding:18px">لا توجد كورسات مطابقة.</td></tr>`}
  </tbody></table></div>`;
}
function renderAdminCoursesPanel(coursesList){
  return `<div class="panel">
    <div class="sec-head">
      <div><h2>الكورسات</h2><p class="sub">عرض كل كورس مع المدرسين المرتبطين والطلاب المشتركين ومدفوعاتهم.</p></div>
      <button class="btn green sm" onclick="addCourse('${esc(adminTeacherFilter||"")}')">+ إضافة</button>
    </div>
    <div class="sub-filters">
      <input type="search" placeholder="بحث باسم الكورس أو المدرس أو الطالب أو الصف..." value="${esc(adminCourseSearch)}" oninput="filterAdminCourses(this.value)">
    </div>
    <div id="adminCoursesTableWrap">${renderAdminCoursesRowsHtml(coursesList)}</div>
  </div>`;
}
function openCourseStudentsModal(cid){
  const cObj=course(cid);
  if(!cObj){toast("الكورس غير موجود");return}
  const tObj=teacher(cObj.teacherId);
  const enrolls=getCourseEnrollmentDetails(cid);
  const totalRev=enrolls.reduce((sum,e)=>sum+e.amount,0);
  modal(`<div class="pay-card">
    <h3>الطلاب المشتركون · ${esc(cObj.title)}</h3>
    <div class="enroll-detail-grid" style="margin:8px 0">
      <div><small>المدرس</small><b>${esc(tObj?.name||"—")}${tObj?.subject?` · ${esc(tObj.subject)}`:""}</b></div>
      <div><small>عدد الطلاب</small><b>${enrolls.length} طالب</b></div>
      <div><small>إجمالي المدفوعات</small><b>${esc(totalRev)} جنيه</b></div>
    </div>
    <div class="tbl"><table><thead><tr><th>الطالب</th><th>التواصل</th><th>دفع كام</th><th>متى</th><th>الطريقة</th><th>إجراء</th></tr></thead><tbody>
      ${enrolls.map(e=>`<tr>
        <td><b>${esc(e.name)}</b>${e.grade?`<br><small class="muted">${esc(e.grade)}</small>`:""}</td>
        <td dir="ltr">${esc(e.contact||"—")}</td>
        <td><span class="badge ${e.amount?"grn":""}">${e.amount?esc(e.amount)+" جنيه":"مجاني"}</span></td>
        <td><small>${esc(e.dateStr||"—")}</small></td>
        <td>${esc(e.methodLabel||"—")}</td>
        <td><button type="button" class="btn red sm" onclick="closeModal();confirmDelItem('enrollments','${esc(e.enrollmentId)}')">إلغاء الاشتراك</button></td>
      </tr>`).join("")||`<tr><td colspan="6" class="muted" style="text-align:center;padding:16px">لا يوجد طلاب مشتركون في هذا الكورس.</td></tr>`}
    </tbody></table></div>
    <div class="card-actions" style="margin-top:12px">
      <button type="button" class="btn ghost" onclick="closeModal()">إغلاق</button>
    </div>
  </div>`);
}
const CHANGE_TYPE_LABEL={course_update:"تعديل كورس",course_create:"كورس جديد",lesson_add:"إضافة درس / فيديو",lesson_update:"تعديل درس / فيديو",lesson_delete:"حذف درس"};
const CHANGE_STATUS_META={pending:{label:"قيد مراجعة الأدمن",cls:"ylw"},approved:{label:"تمت الموافقة والنشر",cls:"grn"},rejected:{label:"مرفوض",cls:"red"}};

function formatTcDate(ts){
  if(!ts)return "—";
  try{
    const d=ts.toDate?ts.toDate():(ts.seconds?new Date(ts.seconds*1000):new Date(ts));
    return Number.isNaN(d.getTime())?"—":d.toLocaleString("ar-EG",{dateStyle:"medium",timeStyle:"short"});
  }catch{return "—"}
}
function tcSourcePreviewLink(source){
  if(!source||typeof source!=="object"||!source.value)return "";
  const url=source.kind==="youtube"?`https://www.youtube.com/watch?v=${encodeURIComponent(source.value)}`:safeUrl(source.value);
  if(!url)return "";
  const label=source.kind==="youtube"?"معاينة فيديو يوتيوب ↗":source.kind==="pdf"?"فتح ملف PDF ↗":"فتح رابط الفيديو ↗";
  return `<a class="btn ghost sm" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}
function teacherRequestCourseEditModal(cid){
  const c=course(cid);if(!c)return;
  const info=getLoggedInTeacherProfile();
  const me=info.profile;
  if(!me){toast("حسابك غير مرتبط بملف مدرس بعد");return}
  if(String(c.teacherId)!==String(me.id)&&!guard("admin")){toast("مش من صلاحياتك");return}
  modal(`<form class="editor-form" data-cid="${esc(c.id)}" data-tid="${esc(me.id)}" data-tname="${esc(me.name)}" onsubmit="event.preventDefault();submitTeacherCourseEdit(this)">
    <h3>طلب تعديل الكورس · ${esc(c.title)}</h3>
    <p class="sub">سيُرسل التعديل لمراجعة الأدمن ولن يُنشر للطلاب إلا بعد موافقته.</p>
    <fieldset>
      <label>اسم الكورس<input name="title" required maxlength="160" value="${esc(c.title||"")}"></label>
      <div class="form-grid">
        <label>المادة<input name="subject" required maxlength="100" value="${esc(c.subject||me.subject||"")}"></label>
        <label>الصف<select name="grade">${GRADES.map(g=>`<option ${c.grade===g?"selected":""}>${esc(g)}</option>`).join("")}</select></label>
      </div>
      <div class="form-grid">
        <label>السعر (جنيه)<input name="price" type="number" min="0" max="100000" value="${esc(c.price??0)}"></label>
        <label>الباقة<input name="pkg" required maxlength="100" value="${esc(c.pkg||"الباقة الأساسية")}"></label>
      </div>
      <div class="form-grid">
        <label>تاريخ البدء<input name="start" maxlength="80" value="${esc(c.start||"")}"></label>
        <label>تاريخ الانتهاء<input name="end" maxlength="80" value="${esc(c.end||"")}"></label>
      </div>
      <label class="permission-check"><input type="checkbox" name="mandatory" ${c.mandatory?"checked":""}> كورس إلزامي</label>
      <label>وصف الكورس<textarea name="desc" rows="3" maxlength="2000">${esc(c.desc||"")}</textarea></label>
      <div class="card-actions" style="margin-top:12px">
        <button type="submit" class="btn green">إرسال للموافقة</button>
        <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
      </div>
    </fieldset>
    <p role="status"></p>
  </form>`);
}
async function submitTeacherCourseEdit(form){
  const el=form.elements,state=form.querySelector("[role=status]"),group=form.querySelector("fieldset");
  const cid=form.dataset.cid,tid=form.dataset.tid,tname=form.dataset.tname;
  const c=course(cid);if(!c){state.textContent="الكورس غير موجود";return}
  const title=el.title.value.trim(),subject=el.subject.value.trim();
  if(!title||!subject){state.textContent="أدخل اسم الكورس والمادة";return}
  const payload={
    title,subject,grade:el.grade.value,
    price:Math.max(0,Math.min(100000,Number(el.price.value)||0)),
    pkg:el.pkg.value.trim()||"الباقة الأساسية",
    mandatory:Boolean(el.mandatory.checked),
    desc:el.desc.value.trim(),
    start:el.start.value.trim(),
    end:el.end.value.trim()
  };
  const change={teacherId:tid,teacherName:tname,courseId:cid,courseTitle:c.title,changeType:"course_update",lessonId:"",payload,summary:`تعديل بيانات الكورس: ${title}`};
  group.disabled=true;state.textContent="جاري إرسال الطلب للأدمن…";
  try{
    if(isCloudUser()){
      await window.FRAME_FB.submitTeacherChange(change);
      await syncRoleFromCloud();
    }else{
      DB.teacherChanges=[{id:`tc_${Date.now()}`,teacherUid:session?.id||tid,...change,status:"pending",adminNote:"",createdAt:new Date().toISOString()},...(DB.teacherChanges||[])];
      save();render();
    }
    if(form.isConnected)closeModal();
    toast("تم إرسال تعديل الكورس بانتظار موافقة الأدمن");
  }catch(e){
    console.error("submitTeacherCourseEdit failed:",e);
    state.textContent="تعذّر إرسال الطلب. تأكد من تفعيل حسابك ونشر قواعد Firebase.";
  }finally{group.disabled=false}
}
function teacherRequestNewCourseModal(tid){
  const me=teacher(tid)||getLoggedInTeacherProfile().profile;
  if(!me){toast("حسابك غير مرتبط بملف مدرس بعد");return}
  modal(`<form class="editor-form" data-tid="${esc(me.id)}" data-tname="${esc(me.name)}" onsubmit="event.preventDefault();submitTeacherNewCourse(this)">
    <h3>اقتراح كورس جديد</h3>
    <p class="sub">سيظهر الكورس للطلاب بعد موافقة الأدمن.</p>
    <fieldset>
      <label>اسم الكورس<input name="title" required maxlength="160" placeholder="مثال: شرح الفصل الأول فيزياء"></label>
      <div class="form-grid">
        <label>المادة<input name="subject" required maxlength="100" value="${esc(me.subject||"")}"></label>
        <label>الصف<select name="grade">${GRADES.map(g=>`<option ${(me.grades||[])[0]===g?"selected":""}>${esc(g)}</option>`).join("")}</select></label>
      </div>
      <div class="form-grid">
        <label>السعر (جنيه)<input name="price" type="number" min="0" max="100000" value="0"></label>
        <label>الباقة<input name="pkg" required maxlength="100" value="الباقة الأساسية"></label>
      </div>
      <div class="form-grid">
        <label>تاريخ البدء<input name="start" maxlength="80" placeholder="اختياري"></label>
        <label>تاريخ الانتهاء<input name="end" maxlength="80" placeholder="اختياري"></label>
      </div>
      <label class="permission-check"><input type="checkbox" name="mandatory"> كورس إلزامي</label>
      <label>وصف الكورس<textarea name="desc" rows="3" maxlength="2000" placeholder="نبذة عن محتوى الكورس"></textarea></label>
      <div class="card-actions" style="margin-top:12px">
        <button type="submit" class="btn green">إرسال للموافقة</button>
        <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
      </div>
    </fieldset>
    <p role="status"></p>
  </form>`);
}
async function submitTeacherNewCourse(form){
  const el=form.elements,state=form.querySelector("[role=status]"),group=form.querySelector("fieldset");
  const tid=form.dataset.tid,tname=form.dataset.tname;
  const title=el.title.value.trim(),subject=el.subject.value.trim();
  if(!title||!subject){state.textContent="أدخل اسم الكورس والمادة";return}
  const payload={
    title,subject,grade:el.grade.value,
    price:Math.max(0,Math.min(100000,Number(el.price.value)||0)),
    pkg:el.pkg.value.trim()||"الباقة الأساسية",
    mandatory:Boolean(el.mandatory.checked),
    desc:el.desc.value.trim(),
    start:el.start.value.trim(),
    end:el.end.value.trim()
  };
  const change={teacherId:tid,teacherName:tname,courseId:"",courseTitle:title,changeType:"course_create",lessonId:"",payload,summary:`إضافة كورس جديد: ${title} (${payload.price} جنيه)`};
  group.disabled=true;state.textContent="جاري إرسال الطلب للأدمن…";
  try{
    if(isCloudUser()){
      await window.FRAME_FB.submitTeacherChange(change);
      await syncRoleFromCloud();
    }else{
      DB.teacherChanges=[{id:`tc_${Date.now()}`,teacherUid:session?.id||tid,...change,status:"pending",adminNote:"",createdAt:new Date().toISOString()},...(DB.teacherChanges||[])];
      save();render();
    }
    if(form.isConnected)closeModal();
    toast("تم إرسال اقتراح الكورس بانتظار موافقة الأدمن");
  }catch(e){
    console.error("submitTeacherNewCourse failed:",e);
    state.textContent="تعذّر إرسال الطلب. تأكد من تفعيل حسابك ونشر قواعد Firebase.";
  }finally{group.disabled=false}
}
function teacherRequestLessonModal(cid,index=-1){
  const c=course(cid);if(!c)return;
  const info=getLoggedInTeacherProfile();
  const me=info.profile;
  if(!me){toast("حسابك غير مرتبط بملف مدرس بعد");return}
  if(String(c.teacherId)!==String(me.id)&&!guard("admin")){toast("مش من صلاحياتك");return}
  const isEdit=index>=0&&Array.isArray(c.lessons)&&c.lessons[index];
  const lesson=isEdit?c.lessons[index]:null;
  const defKind=isEdit?"keep":"youtube";
  modal(`<form class="editor-form" data-cid="${esc(c.id)}" data-tid="${esc(me.id)}" data-tname="${esc(me.name)}" data-lid="${esc(lesson?.id||"")}" data-edit="${isEdit?"1":"0"}" onsubmit="event.preventDefault();submitTeacherLesson(this)">
    <h3>${isEdit?`طلب تعديل درس · ${esc(lesson.title)}`:`طلب إضافة درس / فيديو · ${esc(c.title)}`}</h3>
    <p class="sub">سيُرسل الدرس لمراجعة الأدمن ويُنشر للطلاب بعد موافقته.</p>
    <fieldset>
      <label>عنوان الدرس<input name="title" required maxlength="160" value="${esc(lesson?.title||"")}" placeholder="مثال: الدرس الأول — مقدمة"></label>
      <label>نوع المحتوى
        <select name="kind" onchange="onTeacherLessonKindChange(this.form)">
          ${isEdit?`<option value="keep" selected>تعديل العنوان فقط (الإبقاء على الفيديو/الملف الحالي)</option>`:""}
          <option value="youtube" ${defKind==="youtube"?"selected":""}>فيديو يوتيوب (رابط أو معرّف)</option>
          <option value="storage_url">رابط فيديو مباشر (Cloudinary / Firebase)</option>
          <option value="pdf_url">ملف PDF (رابط https://)</option>
        </select>
      </label>
      <div id="tlYtWrap" style="${defKind==="youtube"?"":"display:none"}">
        <label>رابط فيديو يوتيوب<input name="youtube" dir="ltr" placeholder="https://www.youtube.com/watch?v=... أو https://youtu.be/..."></label>
      </div>
      <div id="tlVidWrap" style="display:none">
        <label>رابط الفيديو المباشر<input name="videoUrl" dir="ltr" placeholder="https://res.cloudinary.com/.../video/upload/..."></label>
      </div>
      <div id="tlPdfWrap" style="display:none">
        <label>رابط ملف PDF<input name="pdfUrl" dir="ltr" placeholder="https://...file.pdf"></label>
      </div>
      <div class="card-actions" style="margin-top:12px">
        <button type="submit" class="btn green">إرسال للموافقة</button>
        <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
      </div>
    </fieldset>
    <p role="status"></p>
  </form>`);
}
function onTeacherLessonKindChange(form){
  const k=form.elements.kind.value;
  const yt=form.querySelector("#tlYtWrap"),vid=form.querySelector("#tlVidWrap"),pdf=form.querySelector("#tlPdfWrap");
  if(yt)yt.style.display=k==="youtube"?"":"none";
  if(vid)vid.style.display=k==="storage_url"?"":"none";
  if(pdf)pdf.style.display=k==="pdf_url"?"":"none";
}
async function submitTeacherLesson(form){
  const el=form.elements,state=form.querySelector("[role=status]"),group=form.querySelector("fieldset");
  const cid=form.dataset.cid,tid=form.dataset.tid,tname=form.dataset.tname,lid=form.dataset.lid,isEdit=form.dataset.edit==="1";
  const c=course(cid);if(!c){state.textContent="الكورس غير موجود";return}
  const title=el.title.value.trim(),kind=el.kind.value;
  if(!title){state.textContent="أدخل عنوان الدرس";return}
  let source=null;
  if(kind==="youtube"){
    const key=youtubeId(el.youtube.value);
    if(!key){state.textContent="أدخل رابط فيديو يوتيوب صالح";return}
    source={kind:"youtube",value:key};
  }else if(kind==="storage_url"){
    const u=String(el.videoUrl.value||"").trim();
    if(!/^https:\/\/(firebasestorage\.googleapis\.com\/v0\/b\/frame-edu-42b9d\.firebasestorage\.app\/o\/videos%2F|res\.cloudinary\.com\/p62r4twp\/video\/upload\/)/.test(u)){
      state.textContent="أدخل رابط فيديو مباشر صالح من Cloudinary أو Firebase Storage";return;
    }
    source={kind:"storage",value:u};
  }else if(kind==="pdf_url"){
    const u=safePdfUrl(el.pdfUrl.value);
    if(!u){state.textContent="أدخل رابط PDF صالح يبدأ بـ https://";return}
    source={kind:"pdf",value:u};
  }
  const changeType=isEdit?"lesson_update":"lesson_add";
  const payload=source?{title,source}:{title};
  const kindLabel=source?(source.kind==="youtube"?"فيديو يوتيوب":source.kind==="pdf"?"ملف PDF":"فيديو مباشر"):"عنوان فقط";
  const summary=isEdit?`تعديل درس «${title}» (${kindLabel})`:`إضافة درس جديد «${title}» (${kindLabel})`;
  const change={teacherId:tid,teacherName:tname,courseId:cid,courseTitle:c.title,changeType,lessonId:isEdit?lid:"",payload,summary};
  group.disabled=true;state.textContent="جاري إرسال الدرس للأدمن…";
  try{
    if(isCloudUser()){
      await window.FRAME_FB.submitTeacherChange(change);
      await syncRoleFromCloud();
    }else{
      DB.teacherChanges=[{id:`tc_${Date.now()}`,teacherUid:session?.id||tid,...change,status:"pending",adminNote:"",createdAt:new Date().toISOString()},...(DB.teacherChanges||[])];
      save();render();
    }
    if(form.isConnected)closeModal();
    toast("تم إرسال الدرس بانتظار موافقة الأدمن");
  }catch(e){
    console.error("submitTeacherLesson failed:",e);
    state.textContent="تعذّر إرسال الدرس. تأكد من تفعيل حسابك ونشر قواعد Firebase.";
  }finally{group.disabled=false}
}
function teacherRequestDeleteLesson(cid,index){
  const c=course(cid);if(!c||!Array.isArray(c.lessons)||!c.lessons[index])return;
  const info=getLoggedInTeacherProfile();
  const me=info.profile;
  if(!me){toast("حسابك غير مرتبط بملف مدرس بعد");return}
  const l=c.lessons[index];
  modal(`<div class="editor-form">
    <h3>طلب حذف درس</h3>
    <p>سيتم إرسال طلب حذف الدرس <b>«${esc(l.title)}»</b> من كورس <b>«${esc(c.title)}»</b> للأدمن للموافقة.</p>
    <div class="card-actions" style="margin-top:12px">
      <button type="button" class="btn red" onclick="submitTeacherDeleteLesson('${esc(cid)}','${esc(l.id)}','${esc(me.id)}','${esc(me.name)}')">إرسال طلب الحذف</button>
      <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
    </div>
  </div>`);
}
async function submitTeacherDeleteLesson(cid,lid,tid,tname){
  const c=course(cid);if(!c){closeModal();return}
  const l=(c.lessons||[]).find(x=>String(x.id)===String(lid));
  const title=l?l.title:lid;
  const change={teacherId:tid,teacherName:tname,courseId:cid,courseTitle:c.title,changeType:"lesson_delete",lessonId:String(lid),payload:{title},summary:`طلب حذف الدرس «${title}»`};
  try{
    if(isCloudUser()){
      await window.FRAME_FB.submitTeacherChange(change);
      await syncRoleFromCloud();
    }else{
      DB.teacherChanges=[{id:`tc_${Date.now()}`,teacherUid:session?.id||tid,...change,status:"pending",adminNote:"",createdAt:new Date().toISOString()},...(DB.teacherChanges||[])];
      save();render();
    }
    closeModal();
    toast("تم إرسال طلب حذف الدرس للأدمن");
  }catch(e){
    console.error("submitTeacherDeleteLesson failed:",e);
    toast("تعذّر إرسال طلب الحذف");
  }
}
function renderTeacherCoursesTab(me,myCourses,myEnroll,myChanges){
  const canDirect=hasPermission("manageCourses");
  return `<div class="panel">
    <div class="sec-head" style="margin-bottom:12px">
      <div><h2 style="margin:0">كورساتي (${myCourses.length})</h2><p class="sub">يمكنك تعديل بيانات كورساتك وإضافة الدروس والفيديوهات، وتُنشر التعديلات للطلاب بعد موافقة الأدمن.</p></div>
      <button type="button" class="btn green sm" onclick="${canDirect?`addCourse('${esc(me.id)}')`:`teacherRequestNewCourseModal('${esc(me.id)}')`}">${canDirect?"+ إضافة كورس":"+ اقتراح كورس جديد"}</button>
    </div>
    ${myCourses.length?myCourses.map(c=>{
      const stuCount=myEnroll.filter(e=>String(e.courseId)===String(c.id)).length;
      const lessCount=Array.isArray(c.lessons)?c.lessons.length:0;
      const pendCount=myChanges.filter(ch=>String(ch.courseId)===String(c.id)&&ch.status==="pending").length;
      return `<div class="td-course-card">
        <div class="td-course-head">
          <div>
            <h3>${esc(c.title)}</h3>
            <div class="badges">
              <span class="badge">${esc(c.subject||"")}</span>
              <span class="badge">${esc(c.grade||"")}</span>
              <span class="badge grn">${c.price?esc(c.price)+" جنيه":"مجاني"}</span>
              <span class="badge">${lessCount} درس</span>
              <span class="badge">${stuCount} طالب مشترك</span>
              ${pendCount?`<span class="badge ylw">${pendCount} طلب بانتظار الموافقة</span>`:""}
            </div>
          </div>
          <div class="card-actions" style="margin:0">
            <button type="button" class="btn sm" onclick="${canDirect?`editCourse('${esc(c.id)}','${esc(me.id)}')`:`teacherRequestCourseEditModal('${esc(c.id)}')`}">تعديل الكورس</button>
            <button type="button" class="btn ghost sm" onclick="teacherCourseFilter='${esc(c.id)}';teacherSec='lessons';render()">الدروس والفيديوهات</button>
            <button type="button" class="btn ghost sm" onclick="teacherCourseFilter='${esc(c.id)}';teacherSec='students';render()">الطلاب (${stuCount})</button>
          </div>
        </div>
        ${c.desc?`<p class="muted" style="margin:0;font-size:13px">${esc(c.desc)}</p>`:""}
      </div>`;
    }).join(""):`<p class="muted" style="text-align:center;padding:20px">لا توجد كورسات مضافة لك حالياً.</p>`}
  </div>`;
}
function renderTeacherLessonsTab(me,myCourses,myChanges){
  const canDirect=hasPermission("manageLessons");
  if(canDirect)return lessonManager(me.id);
  const filtered=teacherCourseFilter?myCourses.filter(c=>String(c.id)===String(teacherCourseFilter)):myCourses;
  return `<div class="panel">
    <div class="sec-head" style="margin-bottom:10px">
      <div><h2 style="margin:0">دروسي والفيديوهات</h2><p class="sub">أضف دروساً أو فيديوهات يوتيوب أو روابط PDF وستصل للأدمن للموافقة والنشر.</p></div>
    </div>
    ${myCourses.length>1?`<div class="tc-filter-bar">
      <select onchange="teacherCourseFilter=this.value;render()">
        <option value="">كل الكورسات (${myCourses.length})</option>
        ${myCourses.map(c=>`<option value="${esc(c.id)}" ${String(teacherCourseFilter)===String(c.id)?"selected":""}>${esc(c.title)}</option>`).join("")}
      </select>
    </div>`:""}
    ${filtered.length?filtered.map(c=>{
      const lessons=Array.isArray(c.lessons)?c.lessons:[];
      const pendForCourse=myChanges.filter(ch=>String(ch.courseId)===String(c.id)&&ch.status==="pending"&&ch.changeType.startsWith("lesson_"));
      return `<div class="td-course-card">
        <div class="td-course-head">
          <div>
            <h3>${esc(c.title)}</h3>
            <span class="badge">${lessons.length} درس منشور</span>
            ${pendForCourse.length?`<span class="badge ylw">${pendForCourse.length} بانتظار موافقة الأدمن</span>`:""}
          </div>
          <button type="button" class="btn green sm" onclick="teacherRequestLessonModal('${esc(c.id)}',-1)">+ إضافة درس / فيديو</button>
        </div>
        <div>
          ${lessons.length?lessons.map((l,idx)=>`<div class="td-lesson-row">
            <div><b>${idx+1}. ${esc(l.title)}</b> <span class="badge">${l.pdf?"PDF":"فيديو"}</span></div>
            <div class="card-actions" style="margin:0">
              <button type="button" class="btn ghost sm" onclick="teacherRequestLessonModal('${esc(c.id)}',${idx})">تعديل</button>
              <button type="button" class="btn red sm" onclick="teacherRequestDeleteLesson('${esc(c.id)}',${idx})">طلب حذف</button>
            </div>
          </div>`).join(""):`<p class="muted" style="margin:6px 0">لا توجد دروس منشورة في هذا الكورس بعد.</p>`}
        </div>
        ${pendForCourse.length?`<div style="margin-top:6px"><small class="muted"><b>طلبات دروس بانتظار الموافقة:</b></small>${pendForCourse.map(ch=>`<div class="td-lesson-row" style="background:#fffbeb;border-color:#fde68a">
          <div><span class="badge ylw">${esc(CHANGE_TYPE_LABEL[ch.changeType]||ch.changeType)}</span> ${esc(ch.summary||ch.payload?.title||"")}</div>
          ${tcSourcePreviewLink(ch.payload?.source)}
        </div>`).join("")}</div>`:""}
      </div>`;
    }).join(""):`<p class="muted" style="text-align:center;padding:20px">لا توجد كورسات لعرض دروسها.</p>`}
  </div>`;
}
function renderTeacherStudentsTab(myCourses,myEnroll){
  const q=String(teacherStudentSearch||"").trim().toLowerCase();
  const rows=myEnroll
    .filter(e=>!teacherCourseFilter||String(e.courseId)===String(teacherCourseFilter))
    .map(e=>{
      const c=course(e.courseId);
      const stu=student(e.studentId);
      return {
        enrollmentId:e.id,
        studentId:e.studentId,
        name:e.studentName||stu?.name||"طالب",
        grade:stu?.grade||"",
        courseId:e.courseId,
        courseTitle:c?.title||e.courseId,
        dateStr:formatTcDate(e.createdAt),
      };
    })
    .filter(r=>!q||r.name.toLowerCase().includes(q)||r.courseTitle.toLowerCase().includes(q));
  const uniqueStudents=new Set(rows.map(r=>String(r.studentId))).size;
  return `<div class="panel">
    <div class="sec-head" style="margin-bottom:10px">
      <div><h2 style="margin:0">طلابي المشتركين (${uniqueStudents} طالب · ${rows.length} اشتراك)</h2><p class="sub">قائمة الطلاب المشتركين في كورساتك فقط.</p></div>
    </div>
    <div class="tc-filter-bar">
      <input type="search" placeholder="ابحث باسم الطالب أو الكورس…" value="${esc(teacherStudentSearch)}" oninput="teacherStudentSearch=this.value;render()">
      <select onchange="teacherCourseFilter=this.value;render()">
        <option value="">كل الكورسات (${myCourses.length})</option>
        ${myCourses.map(c=>`<option value="${esc(c.id)}" ${String(teacherCourseFilter)===String(c.id)?"selected":""}>${esc(c.title)}</option>`).join("")}
      </select>
      ${teacherCourseFilter||teacherStudentSearch?`<button type="button" class="btn ghost sm" onclick="teacherCourseFilter='';teacherStudentSearch='';render()">مسح الفلتر</button>`:""}
    </div>
    <div class="table-wrap"><table class="tbl"><thead><tr><th>الطالب</th><th>الكورس</th><th>تاريخ الاشتراك</th></tr></thead><tbody>
      ${rows.length?rows.map(r=>`<tr>
        <td><b>${esc(r.name)}</b>${r.grade?`<br><small class="muted">${esc(r.grade)}</small>`:""}</td>
        <td>${esc(r.courseTitle)}</td>
        <td><small>${esc(r.dateStr)}</small></td>
      </tr>`).join(""):`<tr><td colspan="3" class="muted" style="text-align:center;padding:18px">لا يوجد طلاب مطابقون للبحث حالياً.</td></tr>`}
    </tbody></table></div>
  </div>`;
}
function renderTeacherRequestsTab(myChanges){
  const list=[...(myChanges||[])].sort((a,b)=>{
    const at=a.createdAt?.seconds||new Date(a.createdAt||0).getTime()/1000||0;
    const bt=b.createdAt?.seconds||new Date(b.createdAt||0).getTime()/1000||0;
    return bt-at;
  });
  return `<div class="panel">
    <h2 style="margin-top:0">طلبات التعديل والموافقة (${list.length})</h2>
    <p class="sub">هنا تتابع حالة كل تعديل أو درس أرسلته للأدمن.</p>
    ${list.length?list.map(ch=>{
      const st=CHANGE_STATUS_META[ch.status]||CHANGE_STATUS_META.pending;
      return `<div class="tc-card is-${esc(ch.status||"pending")}">
        <div class="tc-head">
          <div class="tc-meta">
            <span class="badge">${esc(CHANGE_TYPE_LABEL[ch.changeType]||ch.changeType)}</span>
            <span class="badge ${st.cls}">${st.label}</span>
            ${ch.courseTitle?`<b>${esc(ch.courseTitle)}</b>`:""}
          </div>
          <small class="muted">${esc(formatTcDate(ch.createdAt))}</small>
        </div>
        <div>${esc(ch.summary||"—")}</div>
        ${tcSourcePreviewLink(ch.payload?.source)}
        ${ch.adminNote?`<div class="tc-note ${ch.status==="rejected"?"is-rejected":""}"><b>ملاحظة الأدمن:</b> ${esc(ch.adminNote)}</div>`:""}
      </div>`;
    }).join(""):`<p class="muted" style="text-align:center;padding:20px">لم ترسل أي طلبات تعديل بعد.</p>`}
  </div>`;
}
function renderTeacherReviewsAdmin(){
  const all=[...(DB.teacherChanges||[])].sort((a,b)=>{
    const ap=a.status==="pending"?0:1,bp=b.status==="pending"?0:1;
    if(ap!==bp)return ap-bp;
    const at=a.createdAt?.seconds||new Date(a.createdAt||0).getTime()/1000||0;
    const bt=b.createdAt?.seconds||new Date(b.createdAt||0).getTime()/1000||0;
    return bt-at;
  });
  const q=String(tcReviewSearch||"").trim().toLowerCase();
  const filtered=all.filter(ch=>{
    if(tcReviewFilter!=="all"&&ch.status!==tcReviewFilter)return false;
    if(!q)return true;
    return String(ch.teacherName||"").toLowerCase().includes(q)||String(ch.courseTitle||"").toLowerCase().includes(q)||String(ch.summary||"").toLowerCase().includes(q);
  });
  const counts={
    all:all.length,
    pending:all.filter(x=>x.status==="pending").length,
    approved:all.filter(x=>x.status==="approved").length,
    rejected:all.filter(x=>x.status==="rejected").length,
  };
  return `<div class="panel">
    <div class="sec-head" style="margin-bottom:10px">
      <div><h2 style="margin:0">مراجعات تعديلات المدرسين</h2><p class="sub">راجع تعديلات الكورسات والدروس والفيديوهات المرسلة من المدرسين ووافق عليها لنشرها مباشرة للطلاب.</p></div>
    </div>
    <div class="tc-filter-bar">
      <button type="button" class="btn sm ${tcReviewFilter==="pending"?"":"ghost"}" onclick="tcReviewFilter='pending';render()">قيد المراجعة (${counts.pending})</button>
      <button type="button" class="btn sm ${tcReviewFilter==="approved"?"":"ghost"}" onclick="tcReviewFilter='approved';render()">تمت الموافقة (${counts.approved})</button>
      <button type="button" class="btn sm ${tcReviewFilter==="rejected"?"":"ghost"}" onclick="tcReviewFilter='rejected';render()">مرفوض (${counts.rejected})</button>
      <button type="button" class="btn sm ${tcReviewFilter==="all"?"":"ghost"}" onclick="tcReviewFilter='all';render()">الكل (${counts.all})</button>
      <input type="search" placeholder="ابحث باسم المدرس أو الكورس…" value="${esc(tcReviewSearch)}" oninput="tcReviewSearch=this.value;render()">
    </div>
    ${filtered.length?filtered.map(ch=>{
      const st=CHANGE_STATUS_META[ch.status]||CHANGE_STATUS_META.pending;
      const p=ch.payload||{};
      const curCourse=ch.courseId?course(ch.courseId):null;
      let detailsHtml="";
      if(ch.changeType==="course_update"||ch.changeType==="course_create"){
        detailsHtml=`<div class="tc-diff">
          <div class="tc-diff-item"><small>اسم الكورس</small><b>${esc(p.title||"—")}</b>${curCourse&&curCourse.title!==p.title?`<small>الحالي: ${esc(curCourse.title)}</small>`:""}</div>
          <div class="tc-diff-item"><small>المادة / الصف</small><span>${esc(p.subject||"—")} — ${esc(p.grade||"—")}</span></div>
          <div class="tc-diff-item"><small>السعر</small><span>${Number(p.price)||0} جنيه</span>${curCourse&&Number(curCourse.price)!==Number(p.price)?`<small>الحالي: ${curCourse.price} جنيه</small>`:""}</div>
          <div class="tc-diff-item"><small>الباقة</small><span>${esc(p.pkg||"—")}</span></div>
          ${p.desc?`<div class="tc-diff-item" style="grid-column:1/-1"><small>الوصف المقترح</small><span>${esc(p.desc)}</span></div>`:""}
        </div>`;
      }else if(ch.changeType==="lesson_add"||ch.changeType==="lesson_update"){
        detailsHtml=`<div class="tc-diff">
          <div class="tc-diff-item"><small>عنوان الدرس</small><b>${esc(p.title||"—")}</b></div>
          <div class="tc-diff-item"><small>المحتوى</small>${tcSourcePreviewLink(p.source)||"<span>تعديل العنوان فقط</span>"}</div>
        </div>`;
      }else if(ch.changeType==="lesson_delete"){
        detailsHtml=`<div class="tc-note is-rejected">المدرس يطلب حذف الدرس: <b>«${esc(p.title||ch.lessonId)}»</b></div>`;
      }
      return `<div class="tc-card is-${esc(ch.status||"pending")}">
        <div class="tc-head">
          <div class="tc-meta">
            <span class="badge">${esc(CHANGE_TYPE_LABEL[ch.changeType]||ch.changeType)}</span>
            <span class="badge ${st.cls}">${st.label}</span>
            <b>المدرس: ${esc(ch.teacherName||"—")}</b>
            ${ch.courseTitle?`<span class="muted">· ${esc(ch.courseTitle)}</span>`:""}
          </div>
          <small class="muted">${esc(formatTcDate(ch.createdAt))}</small>
        </div>
        ${detailsHtml}
        ${ch.adminNote?`<div class="tc-note ${ch.status==="rejected"?"is-rejected":""}"><b>ملاحظة الأدمن:</b> ${esc(ch.adminNote)}</div>`:""}
        ${ch.status==="pending"?`<div class="card-actions" style="margin:0">
          <button type="button" class="btn green sm" onclick="approveTeacherChange('${esc(ch.id)}',this)">✓ موافقة وتطبيق</button>
          <button type="button" class="btn red sm" onclick="openRejectTeacherChangeModal('${esc(ch.id)}')">✕ رفض (مع سبب)</button>
        </div>`:""}
      </div>`;
    }).join(""):`<p class="muted" style="text-align:center;padding:22px">لا توجد طلبات في هذا التصنيف حالياً.</p>`}
  </div>`;
}
async function approveTeacherChange(id,btn){
  if(!guard("admin")){toast("مش من صلاحياتك");return}
  if(btn){btn.disabled=true;btn.textContent="جاري التطبيق…"}
  try{
    if(isCloudUser()){
      await window.FRAME_FB.reviewTeacherChange(id,true,"");
      await Promise.all([syncPublicFromCloud(),syncRoleFromCloud()]);
    }else{
      const ch=(DB.teacherChanges||[]).find(x=>String(x.id)===String(id));
      if(ch){
        const p=ch.payload||{};
        if(ch.changeType==="course_update"){const c=course(ch.courseId);if(c)Object.assign(c,p)}
        else if(ch.changeType==="course_create"){DB.courses.push({id:`c_${Date.now()}`,teacherId:ch.teacherId,lessons:[],...p})}
        else if(ch.changeType==="lesson_add"){const c=course(ch.courseId);if(c){c.lessons=[...(c.lessons||[]),{id:Date.now(),title:p.title,parts:[p.source?.kind==="pdf"?"PDF":"شرح"],video:p.source?.kind!=="pdf",pdf:p.source?.kind==="pdf"}]}}
        else if(ch.changeType==="lesson_update"){const c=course(ch.courseId);const l=c&&(c.lessons||[]).find(x=>String(x.id)===String(ch.lessonId));if(l)l.title=p.title}
        else if(ch.changeType==="lesson_delete"){const c=course(ch.courseId);if(c)c.lessons=(c.lessons||[]).filter(x=>String(x.id)!==String(ch.lessonId))}
        ch.status="approved";save();render();
      }
    }
    toast("تمت الموافقة وتطبيق التعديل بنجاح ✓");
  }catch(e){
    console.error("approveTeacherChange failed:",e);
    toast("تعذّر تطبيق التعديل. راجع صلاحياتك وبيانات الطلب.");
    if(btn){btn.disabled=false;btn.textContent="✓ موافقة وتطبيق"}
  }
}
function openRejectTeacherChangeModal(id){
  const ch=(DB.teacherChanges||[]).find(x=>String(x.id)===String(id));
  if(!ch)return;
  modal(`<form class="editor-form" data-id="${esc(ch.id)}" onsubmit="event.preventDefault();submitRejectTeacherChange(this)">
    <h3>رفض طلب التعديل</h3>
    <p class="sub">${esc(ch.teacherName||"")} — ${esc(ch.summary||"")}</p>
    <label>سبب الرفض (يظهر للمدرس)<textarea name="note" rows="3" maxlength="500" placeholder="اكتب السبب أو التعديل المطلوب قبل الإرسال مرة أخرى"></textarea></label>
    <div class="card-actions" style="margin-top:12px">
      <button type="submit" class="btn red">تأكيد الرفض</button>
      <button type="button" class="btn ghost" onclick="closeModal()">إلغاء</button>
    </div>
  </form>`);
}
async function submitRejectTeacherChange(form){
  const id=form.dataset.id,note=form.elements.note.value.trim();
  const btn=form.querySelector('button[type="submit"]');
  if(btn){btn.disabled=true;btn.textContent="جاري الحفظ…"}
  try{
    if(isCloudUser()){
      await window.FRAME_FB.reviewTeacherChange(id,false,note);
      await syncRoleFromCloud();
    }else{
      const ch=(DB.teacherChanges||[]).find(x=>String(x.id)===String(id));
      if(ch){ch.status="rejected";ch.adminNote=note;save();render()}
    }
    closeModal();
    toast("تم رفض الطلب وإرسال الملاحظة للمدرس");
  }catch(e){
    console.error("submitRejectTeacherChange failed:",e);
    toast("تعذّر رفض الطلب");
    if(btn){btn.disabled=false;btn.textContent="تأكيد الرفض"}
  }
}

function adminPage(){if(!preview&&!isCloudAdmin())return googleAccount();if(!guard("admin"))return `<div class="wrap"><div class="panel"><h1>لوحة تحكم الأدمن</h1><p>الصفحة دي للأدمن بس.</p><button class="btn" onclick="demoLogin('admin')">دخول أدمن تجريبي</button></div></div>`;
const pendTcCount=(DB.teacherChanges||[]).filter(c=>c.status==="pending").length;
const secs=[["overview","نظرة عامة"],["homeBuilder","الصفحة الرئيسية والودجات"],["branding","الهوية واللوجو والألوان"],["menus","القوائم والهيدر والفوتر"],["members","الأعضاء والصلاحيات"],["students","المشتركين"],["teachers","المدرسين"],["subjects","المواد والصفوف"],["courses","الكورسات والباقات"],["lessons","الدروس"],["teacherReviews",`مراجعات المدرسين${pendTcCount?` (${pendTcCount})`:""}`],["enrollments","الاشتراكات وطلبات الدفع"],["paymentSettings","إعدادات الدفع"],["results","الواجبات والامتحانات"],["forum","المنتدى"],["sessions","الجلسات المباشرة"],["join","طلبات الانضمام"],["support","تذاكر الدعم"],["settings","إعدادات ونسخ احتياطي"]];
let body="";
if(adminSec==="overview")body=overviewCards([["مشترك",DB.students.length],["مدرس",DB.teachers.length],["كورس",DB.courses.length],["اشتراك",DB.enrollments.length],["طلب دفع معلّق",(DB.requests||[]).filter(r=>(r.paymentStatus||"pending_verification")==="pending_verification").length],["مراجعة مدرس معلّقة",pendTcCount],["تذكرة دعم",DB.support.filter(s=>s.status==="مفتوحة").length]])
+`<div class="panel"><h3>إدارة المنصة</h3><p>${preview?"معاينة محلية":"الإدارة بحساب جوجل"}</p><div class="card-actions"><button class="btn" onclick="adminSec='students';render()">المشتركين</button><button class="btn" onclick="adminSec='teachers';selectedAdminTeacherId='';render()">المدرسين</button><button class="btn" onclick="adminSec='courses';render()">الكورسات والباقات</button><button class="btn" onclick="adminSec='lessons';render()">الدروس والفيديوهات</button><button class="btn ${pendTcCount?"green":""}" onclick="adminSec='teacherReviews';render()">مراجعات المدرسين${pendTcCount?` (${pendTcCount})`:""}</button><button class="btn" onclick="adminSec='paymentSettings';render()">إعدادات الدفع</button><button class="btn" onclick="adminSec='enrollments';render()">مراجعة طلبات الدفع</button>${isCloudAdmin()?`<button class="btn green" id="seedBtn" onclick="seedCloudNow()">تعبئة محتوى تجريبي</button>`:""}</div></div>`;
if(adminSec==="homeBuilder")body=renderHomeBuilder();
if(adminSec==="branding")body=renderBrandingEditor();
if(adminSec==="menus")body=renderMenusEditor();
if(adminSec==="members")body=membersPage();
if(adminSec==="students")body=renderSubscribersPage();
if(adminSec==="teachers")body=selectedAdminTeacherId?renderAdminTeacherDetail(selectedAdminTeacherId):crudTable("المدرسين",DB.teachers,[["الاسم",r=>r.name],["المادة",r=>r.subject],["الصفوف",r=>(r.grades||[]).join("، ")],["الكورسات",r=>DB.courses.filter(c=>String(c.teacherId)===String(r.id)).length],["الدروس",r=>DB.courses.filter(c=>String(c.teacherId)===String(r.id)).reduce((a,c)=>a+(Array.isArray(c.lessons)?c.lessons.length:0),0)]],"addTeacher()","teachers");
if(adminSec==="subjects")body=crudTable("المواد",DB.subjects,[["المادة",r=>r.name],["الصف",r=>r.grade],["الكورسات",r=>DB.courses.filter(c=>c.subject===r.name&&c.grade===r.grade).length],["المدرسين",r=>DB.teachers.filter(t=>t.subject===r.name).length]],"addSubject()","subjects");
if(adminSec==="courses"){
  const filteredCourses=adminTeacherFilter?DB.courses.filter(c=>String(c.teacherId)===String(adminTeacherFilter)):DB.courses;
  body=teacherFilterBar(adminTeacherFilter,filteredCourses.length)+renderAdminCoursesPanel(filteredCourses);
}
if(adminSec==="lessons")body=lessonManager();
if(adminSec==="teacherReviews")body=renderTeacherReviewsAdmin();
if(adminSec==="enrollments")body=((preview||hasPermission("manageEnrollments"))?pendingPanel():"")+renderEnrollmentsPanel();
if(adminSec==="paymentSettings")body=renderPaymentSettingsAdmin();
if(adminSec==="results")body=renderAssessmentsPanel("");
if(adminSec==="forum")body=crudTable("المنتدى",DB.forum,[["الكورس",r=>(course(r.courseId)||{}).title],["الكاتب",r=>r.author],["النص",r=>r.text],["الرد",r=>r.reply||"—"]],null,"forum");
if(adminSec==="sessions")body=crudTable("الجلسات المباشرة",DB.sessions,[["العنوان",r=>r.title],["الكورس",r=>(course(r.courseId)||{}).title],["الموعد",r=>r.when]],`addSession(${esc(JSON.stringify(DB.courses.map(c=>String(c.id))))})`,"sessions");
if(adminSec==="join")body=crudTable("طلبات الانضمام",DB.join,[["الاسم",r=>r.name],["الموبايل",r=>r.phone||"—"],["الوظيفة",r=>r.job],["الحالة",r=>r.status]],null,"join",r=>`${r.status!=="مقبول"?`<button class="btn green sm" onclick="acceptJoinRequest('${esc(r.id)}')">قبول</button> `:""}${r.status!=="مرفوض"?`<button class="btn ghost sm" onclick="setStatus('join','${esc(r.id)}','مرفوض')">رفض</button> `:""}`);
if(adminSec==="support")body=renderSupportTicketsAdmin();
if(adminSec==="settings")body=`<div class="panel editor-form"><h2>الإعدادات العامة والنسخ الاحتياطي</h2>
<p class="muted">لتغيير اللوجو والألوان والنصوص الكاملة والوصف استخدم قسم <b>الهوية واللوجو والألوان</b>.</p>
<div class="card-actions"><button class="btn green" onclick="exportBackup()">⬇ تصدير نسخة احتياطية (JSON)</button>
<label class="btn ghost" style="margin:0;cursor:pointer">⬆ استيراد نسخة احتياطية<input type="file" accept="application/json" style="display:none" onchange="importBackup(this)"></label>
<button class="btn red" onclick="localStorage.removeItem('frame_v1');localStorage.removeItem('noor_v1');location.reload()">إعادة ضبط المصنع (محلي)</button></div></div>`;
return `<div class="wrap"><h1>لوحة تحكم الأدمن</h1><div class="admin"><aside class="side">${secs.filter(s=>preview||!["settings","sessions"].includes(s[0])).map(s=>`<button class="${adminSec===s[0]?"on":""}" onclick="adminSec='${s[0]}';if('${s[0]}'==='teachers')selectedAdminTeacherId='';render()">${s[1]}</button>`).join("")}</aside><div>${body}</div></div></div>`}
function teacherPanel(){if(!preview&&!isCloudUser())return googleAccount();if(!guard("teacher"))return `<div class="wrap"><div class="panel"><h1>لوحة تحكم المدرس</h1><p>الصفحة دي للمدرسين بس، وكل مدرس يشوف محتواه فقط.</p><button class="btn" onclick="demoLogin('teacher')">دخول مدرس تجريبي</button></div></div>`;
const {profile:matchedTeacher,isLinked}=getLoggedInTeacherProfile();
const me=matchedTeacher||{id:session.id,name:session.name,subject:"",bio:"",grades:[],tracks:[]};
const myCourses=DB.courses.filter(c=>String(c.teacherId)===String(me.id));
const myIds=myCourses.map(c=>String(c.id));
const myEnroll=DB.enrollments.filter(e=>myIds.includes(String(e.courseId)));
const uniqueStuCount=new Set(myEnroll.map(e=>String(e.studentId))).size;
const myChanges=(DB.teacherChanges||[]).filter(ch=>String(ch.teacherUid)===String(session.id)||String(ch.teacherId)===String(me.id));
const pendCount=myChanges.filter(ch=>ch.status==="pending").length;
const myStudents=[...new Set(myEnroll.map(e=>String(e.studentId)))].map(sid=>student(sid)||{id:sid,name:(myEnroll.find(e=>String(e.studentId)===sid)||{}).studentName||"طالب",grade:"",points:0});
const secs=[["overview","نظرة عامة"],["courses","كورساتي"],["lessons","دروسي والفيديوهات"],["students","طلابي"],["requests",`طلبات التعديل${pendCount?` (${pendCount})`:""}`],["results","واجباتي وامتحاناتي"],["points","نقاط طلابي"],["forum","منتدى كورساتي"],["sessions","جلساتي المباشرة"],["profile","ملفي"]];
const unlinkedNotice=(!preview&&!isLinked&&!isCloudAdmin())?`<div class="td-unlinked"><b>تنبيه:</b> حسابك غير مرتبط بملف مدرس بعد. اطلب من الأدمن ربط حسابك من قسم <b>المدرسين ← تعديل البيانات ← حساب الدخول المرتبط</b> لتظهر لك كورساتك وطلابك.</div>`:"";
let body="";
if(teacherSec==="overview")body=unlinkedNotice+overviewCards([["كورساتي",myCourses.length],["دروسي",myCourses.reduce((a,c)=>a+(Array.isArray(c.lessons)?c.lessons.length:0),0)],["طلابي",uniqueStuCount],["اشتراكات",myEnroll.length],["طلبات معلّقة",pendCount]])+(preview?`<div class="panel"><h3>تبديل الأدوار للتجربة</h3><button class="btn sm" onclick="switchRole('admin')">ادخل كأدمن</button></div>`:"")+renderTeacherCoursesTab(me,myCourses,myEnroll,myChanges);
if(teacherSec==="courses")body=unlinkedNotice+renderTeacherCoursesTab(me,myCourses,myEnroll,myChanges);
if(teacherSec==="lessons")body=unlinkedNotice+renderTeacherLessonsTab(me,myCourses,myChanges);
if(teacherSec==="students")body=unlinkedNotice+renderTeacherStudentsTab(myCourses,myEnroll);
if(teacherSec==="requests")body=renderTeacherRequestsTab(myChanges);
if(teacherSec==="results")body=renderAssessmentsPanel(String(me.id));
if(teacherSec==="points")body=crudTable("نقاط طلابي",[...myStudents].sort((a,b)=>(b.points||0)-(a.points||0)),[["الطالب",r=>r.name],["النقاط",r=>r.points||0]],null,null);
if(teacherSec==="forum")body=crudTable("منتدى كورساتي",DB.forum.filter(f=>myIds.includes(String(f.courseId))),[["الكورس",r=>(course(r.courseId)||{}).title],["الكاتب",r=>r.author],["النص",r=>r.text],["الرد",r=>r.reply||"—"]],null,"forum");
if(teacherSec==="sessions")body=crudTable("جلساتي المباشرة",DB.sessions.filter(s=>myIds.includes(String(s.courseId))),[["العنوان",r=>r.title],["الكورس",r=>(course(r.courseId)||{}).title],["الموعد",r=>r.when]],`addSession(${esc(JSON.stringify(myIds.map(String)))})`,"sessions");
if(teacherSec==="profile")body=`<div class="panel teacher-editor-panel">${teacherEditor(me)}</div>`;
return `<div class="wrap"><h1>لوحة تحكم المدرس — ${esc(me.name)}</h1><p class="sub">تابع كورساتك وطلابك، واقترح تعديلات أو دروس وفيديوهات تُنشر بعد موافقة الأدمن.</p><div class="admin"><aside class="side">${secs.map(s=>`<button class="${teacherSec===s[0]?"on":""}" onclick="teacherSec='${s[0]}';render()">${s[1]}</button>`).join("")}</aside><div>${body}</div></div></div>`}
function footer(){const b=SITE().branding,m=SITE().menus;
return `<footer><div class="wrap foot-grid"><div><a class="logo" href="#" onclick="go('home');return false">${renderLogoMark(true)}<span class="logo-text">${esc(b.name)}<small>${esc(b.tagline)}</small></span></a><p>${esc(m.footerDesc||"")}</p><p>${esc(m.footerCopyright||"")}</p>${renderPwaInstallBtn("footer")}</div>
<div><h4>${esc(m.footerPagesTitle||"الصفحات")}</h4>${(m.footerPages||[]).map(l=>`<p>${navLinkHtml(l.label,l.target,l.url)}</p>`).join("")}</div>
<div><h4>${esc(m.footerSocialTitle||"تابعنا")}</h4>${(m.footerSocial||[]).filter(s=>preview||safeUrl(s.url)).map(s=>{const u=safeUrl(s.url);return `<p>${u?`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a>`:`<a href="#" onclick="toast('روابط السوشيال تجريبية');return false">${esc(s.label)}</a>`}</p>`}).join("")}</div></div><nav class="mobile-nav" aria-label="التنقل السريع">
<button class="mobile-nav-active" onclick="go('home')"><span>⌂</span><small>الرئيسية</small></button><button onclick="openCatalog()"><span>⌘</span><small>الكورسات</small></button><button onclick="openCatalog(true)"><span>♡</span><small>المفضلة</small></button><button onclick="${session?'go(\'student\')':'go(\'login\')'}"><span>◎</span><small>حسابي</small></button></nav></footer>`}
const pwaState={
  prompt:null,
  installed:typeof window!=="undefined"&&Boolean(window.matchMedia?.("(display-mode: standalone)").matches||window.navigator?.standalone===true),
  ios:typeof navigator!=="undefined"&&(/iphone|ipad|ipod/i.test(navigator.userAgent||"")||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)),
  android:typeof navigator!=="undefined"&&/android/i.test(navigator.userAgent||""),
  online:typeof navigator!=="undefined"?navigator.onLine:true,
  dismissed:(()=>{try{return sessionStorage.getItem("frame_pwa_dismissed")==="1"}catch{return false}})(),
};
function pwaDownloadSvg(){
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 19h16"/></svg>`;
}
function renderPwaInstallBtn(where){
  if(pwaState.installed)return "";
  const label=pwaState.ios?"تثبيت على آيفون":"تثبيت التطبيق";
  const cls=where==="footer"?"btn green sm pwa-footer-btn pwa-icon-only":"btn ghost sm pwa-hdr-btn pwa-icon-only";
  return `<button type="button" class="${cls}" aria-label="${label}" title="${label}" onclick="triggerPwaInstall()">${pwaDownloadSvg()}</button>`;
}
function renderPwaBanner(){
  if(pwaState.installed||pwaState.dismissed)return "";
  const sub=pwaState.ios?"أضف فريم إلى الشاشة الرئيسية للوصول السريع":"ثبّت تطبيق فريم على جهازك كتطبيق حقيقي";
  return `<div class="pwa-install-banner" role="region" aria-label="تثبيت التطبيق">
    <img src="/pwa-192x192.png" alt="فريم" width="38" height="38">
    <div class="pwa-ib-text"><b>تطبيق فريم</b><small>${sub}</small></div>
    <button type="button" class="btn green sm" onclick="triggerPwaInstall()">تثبيت</button>
    <button type="button" class="pwa-ib-close" aria-label="إغلاق" onclick="dismissPwaBanner()">×</button>
  </div>`;
}
function renderOfflineBar(){
  if(pwaState.online)return "";
  return `<div class="pwa-offline-bar" role="status"><span class="pwa-dot"></span>أنت غير متصل بالإنترنت — يتم عرض البيانات المحفوظة مؤقتًا</div>`;
}
function dismissPwaBanner(){
  pwaState.dismissed=true;
  try{sessionStorage.setItem("frame_pwa_dismissed","1")}catch{}
  render();
}
function showPwaInstallGuide(){
  const shareSvg=`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle"><path d="M12 16V3"/><path d="m7 8 5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>`;
  const iosBlock=`<div class="pwa-guide-card">
    <h4>لآيفون وآيباد (Safari)</h4>
    <ol class="pwa-guide-steps">
      <li>افتح الموقع من متصفح <b>Safari</b>.</li>
      <li>اضغط على أيقونة <b>المشاركة (Share)</b> ${shareSvg} أسفل الشاشة.</li>
      <li>اختر <b>«إضافة إلى الشاشة الرئيسية» (Add to Home Screen)</b> ثم اضغط <b>إضافة</b>.</li>
    </ol>
  </div>`;
  const androidBlock=`<div class="pwa-guide-card">
    <h4>لأندرويد (Chrome / Samsung)</h4>
    <ol class="pwa-guide-steps">
      <li>اضغط على قائمة المتصفح <b>(⋮)</b> أعلى الشاشة.</li>
      <li>اختر <b>«تثبيت التطبيق»</b> أو <b>«الإضافة إلى الشاشة الرئيسية»</b>.</li>
      <li>اضغط <b>تثبيت</b> ليظهر تطبيق <b>فريم</b> على شاشة جهازك.</li>
    </ol>
  </div>`;
  modal(`<div class="pwa-guide-box">
    <div class="pwa-guide-head">
      <img src="/pwa-192x192.png" alt="فريم" width="52" height="52">
      <div><h3 style="margin:0">تثبيت تطبيق فريم</h3><small class="muted">يشتغل بسرعة ومن غير شريط المتصفح</small></div>
    </div>
    ${pwaState.ios?iosBlock+androidBlock:androidBlock+iosBlock}
    <button type="button" class="btn green" style="width:100%;justify-content:center;margin-top:12px" onclick="closeModal()">تمام</button>
  </div>`);
}
async function triggerPwaInstall(){
  if(pwaState.installed){toast("التطبيق مثبّت بالفعل");return}
  if(pwaState.prompt){
    try{
      const p=pwaState.prompt;
      pwaState.prompt=null;
      await p.prompt();
      const choice=await p.userChoice;
      if(choice&&choice.outcome==="accepted"){
        pwaState.installed=true;
        pwaState.dismissed=true;
        toast("تم تثبيت تطبيق فريم بنجاح!");
      }
      render();
      return;
    }catch{}
  }
  showPwaInstallGuide();
}
if(typeof window!=="undefined"){
  window.addEventListener("beforeinstallprompt",e=>{
    e.preventDefault();
    pwaState.prompt=e;
    render();
  });
  window.addEventListener("appinstalled",()=>{
    pwaState.installed=true;
    pwaState.prompt=null;
    pwaState.dismissed=true;
    toast("تم تثبيت تطبيق فريم بنجاح!");
    render();
  });
  window.addEventListener("online",()=>{pwaState.online=true;render()});
  window.addEventListener("offline",()=>{pwaState.online=false;render()});
  if("serviceWorker" in navigator){
    window.addEventListener("load",()=>{
      navigator.serviceWorker.register("/sw.js",{scope:"/"}).catch(()=>{});
    });
  }
}
function render(){document.body.classList.remove("dark");try{localStorage.removeItem("frame_dark")}catch{}applySiteTheme();
const pages={home:()=>home(),courses:()=>coursesPage(),teacher:()=>teacherPage(view.id),subject:()=>subjectPage(view.id),course:()=>coursePage(view.id),login:loginPage,register:registerPage,join:joinPage,student:studentPage,admin:adminPage,teacherPanel:teacherPanel};
$("#app").innerHTML=renderOfflineBar()+header()+(pages[view.name]||home)()+footer()+renderPwaBanner()}
$("#supportBtn").onclick=supportModal;
let fastPublicDone=false;
async function loadFastPublic(){
  if(preview)return false;
  try{
    const r=await fetch("/api/public");
    if(!r.ok)return false;
    const data=await r.json();
    if(!data||typeof data!=="object")return false;
    fastPublicDone=true;
    cloudState.loaded=true;cloudState.failed=false;
    if(data.site){
      DB.site=data.site;ensureSite(DB);
      cloudState.hasCloudData=true;cloudState.hasSiteConfig=true;
    }
    if(Array.isArray(data.teachers))DB.teachers=data.teachers;
    if(Array.isArray(data.subjects))DB.subjects=data.subjects;
    if(Array.isArray(data.courses))DB.courses=data.courses;
    cloudState.hasCloudData=Boolean(data.site||DB.teachers.length||DB.courses.length);
    writePublicCache();
    render();
    return true;
  }catch{return false}
}
window.addEventListener("frame-fb-ready",()=>{
  if(!fastPublicDone)syncPublicFromCloud();
  else setTimeout(()=>loadSecondaryPublicIfNeeded(false),400);
});
window.addEventListener("frame-auth-changed",e=>{
  const d=e.detail||{};
  if(d.user&&d.profile){
    const verified=Boolean(d.user.emailVerified);
    const role=d.isAdmin?"admin":(d.profile.role||"student");
    try{localStorage.setItem(AUTH_HINT_KEY,"1")}catch{}
    session={auth:"google",role,id:d.user.uid,name:d.profile.name||d.user.displayName||"مستخدم",grade:d.profile.grade||"الثالث الثانوي",points:d.profile.points||0,email:d.user.email||"",emailVerified:verified};
    if(d.profileError&&verified)toast("تم الدخول لكن تعذّرت مزامنة الملف الشخصي مع قاعدة البيانات");
    if(view.name==="login"||view.name==="register")go(role==="admin"?"admin":role==="teacher"?"teacherPanel":"student");
    else render();
    if(!cloudState.loaded)syncPublicFromCloud();
    else loadSecondaryPublicIfNeeded(false);
    syncRoleFromCloud();
    if(role==="student")startStudentLiveSync();
  }else{
    try{localStorage.removeItem(AUTH_HINT_KEY)}catch{}
    if(session&&session.auth==="google"){
      session=null;clearPrivateData();render();
    }
  }
});
if(window.FRAME_FB&&window.FRAME_FB.ready&&!fastPublicDone)syncPublicFromCloud();
render();

function clearPrivateData(){
  if(window.FRAME_FB?.stopStudentUpdates)window.FRAME_FB.stopStudentUpdates();
  studentLiveActiveFor="";
  lastTeacherEnrollSync="";
  for(const key of ["students","results","assessments","support","join","enrollments","requests","teacherChanges"])DB[key]=[];
  paymentSettingsLoaded=false;paymentSettingsState=null;
  closeModal();
}
if(!preview){
  loadFastPublic();
  setTimeout(()=>{if(!cloudState.loaded){cloudState.failed=true;render()}},12000);
  if(hasSavedFirebaseAuth()){
    ensureCloudReady();
  }else{
    const defer=()=>{if(typeof requestIdleCallback==="function")requestIdleCallback(()=>ensureCloudReady(),{timeout:3500});else setTimeout(()=>ensureCloudReady(),2200)};
    if(document.readyState==="complete")defer();else window.addEventListener("load",defer,{once:true});
  }
}
