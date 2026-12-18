const subjects=[
 {name:"الكيمياء",icon:"🧪",desc:"تدرب على المفاهيم والتفاعلات",questions:[
  {q:"ما العدد الذري لعنصر الكربون؟",a:["4","6","8","12"],correct:1,why:"العدد الذري للكربون هو 6، أي أن نواته تحتوي على 6 بروتونات."},
  {q:"أي الروابط التالية تُمثّل رابطة تساهمية مزدوجة؟",a:["H—H","O=O","NaCl","Ne"],correct:1,why:"الرابطة المزدوجة تتضمن زوجين مشتركين من الإلكترونات."},
  {q:"ما وحدة قياس التركيز المولاري؟",a:["g","mol/L","mL","kg"],correct:1,why:"المولارية هي عدد مولات المذاب لكل لتر من المحلول."}
 ]},
 {name:"الفيزياء",icon:"⚛️",desc:"افهم القوانين وحل المسائل",questions:[
  {q:"ما وحدة قياس الشغل في النظام الدولي؟",a:["نيوتن","واط","جول","متر"],correct:2,why:"يقاس الشغل بوحدة الجول."},
  {q:"في حركة المقذوفات بإهمال مقاومة الهواء، أي المركبات ثابتة؟",a:["المركبة الأفقية للسرعة","المركبة الرأسية","كلتاهما تتغيران","لا شيء"],correct:0,why:"تبقى المركبة الأفقية للسرعة ثابتة لأن التسارع الأفقي يساوي صفراً."},
  {q:"ما تسارع الجاذبية قرب سطح الأرض تقريباً؟",a:["2.8 m/s²","9.8 m/s²","15 m/s²"," zero"],correct:1,why:"تبلغ قيمة تسارع الجاذبية تقريباً 9.8 متر لكل ثانية مربعة."}
 ]},
 {name:"الرياضيات",icon:"📐",desc:"اختبر مهاراتك خطوة بخطوة",questions:[
  {q:"ما قيمة |−7|؟",a:["−7","0","7","14"],correct:2,why:"القيمة المطلقة تمثل البعد عن الصفر، لذلك |−7| = 7."},
  {q:"ما قيمة sin(30°)؟",a:["0","1/2","√2/2","1"],correct:1,why:"القيمة المثلثية المعروفة لجيب 30 درجة هي نصف."},
  {q:"إذا كان f(x)=2x+1، فما f(3)؟",a:["5","6","7","8"],correct:2,why:"نعوض x=3: 2×3+1=7."}
 ]},
 {name:"الأحياء",icon:"🧬",desc:"راجع أجهزة الجسم والخلية",questions:[
  {q:"ما الوحدة الأساسية في بناء الكائن الحي؟",a:["النسيج","العضو","الخلية","الجهاز"],correct:2,why:"الخلية هي الوحدة التركيبية والوظيفية الأساسية للكائنات الحية."},
  {q:"أي عضلة توجد في جدار الأمعاء؟",a:["هيكلية","ملساء","قلبية","إرادية"],correct:1,why:"تحتوي جدران الأمعاء على عضلات ملساء لا إرادية."}
 ]},
 {name:"اللغة العربية",icon:"✍️",desc:"النحو والبلاغة والأدب",questions:[
  {q:"ما نوع كلمة «هذا»؟",a:["اسم إشارة","اسم موصول","ضمير","حرف"],correct:0,why:"هذا اسم إشارة للمفرد المذكر القريب."},
  {q:"أي مما يلي يُعد فعلاً مضارعاً؟",a:["كتب","اكتب","يكتب","كاتب"],correct:2,why:"يكتب فعل مضارع."}
 ]},
 {name:"اللغة الإنجليزية",icon:"🔤",desc:"قواعد ومفردات وتدريب",questions:[
  {q:"Choose the correct pronoun: Sara is a student. ___ is clever.",a:["He","She","They","It"],correct:1,why:"نستخدم She للإشارة إلى Sara."},
  {q:"What is the past form of 'go'?",a:["goed","gone","went","going"],correct:2,why:"الماضي البسيط من go هو went."}
 ]},
 {name:"التكنولوجيا",icon:"💻",desc:"مهارات رقمية ومفاهيم تقنية",questions:[
  {q:"ماذا تعني HTML؟",a:["لغة ترميز النص التشعبي","نظام تشغيل","قاعدة بيانات","لغة لتصميم الصور"],correct:0,why:"HTML هي لغة ترميز تُستخدم لبناء هيكل صفحات الويب."}
 ]},
 {name:"التربية الإسلامية",icon:"📖",desc:"مراجعة المفاهيم والدروس",questions:[
  {q:"كم عدد أركان الإسلام؟",a:["أربعة","خمسة","ستة","سبعة"],correct:1,why:"أركان الإسلام خمسة."}
 ]}
];
const $=s=>document.querySelector(s);
let current=null,index=0,score=0,chosen=null,answered=false;
const grid=$("#subjectGrid");
subjects.forEach((s,i)=>{const b=document.createElement("button");b.className="subject-card";b.innerHTML=`<span class="subject-emoji">${s.icon}</span><strong>${s.name}</strong><small>${s.questions.length} أسئلة تدريبية</small>`;b.addEventListener("click",()=>startQuiz(i));grid.appendChild(b)});
function stats(){const n=Number(localStorage.getItem("mut_quizzes")||0),best=localStorage.getItem("mut_best");$("#quizCount").textContent=n;$("#bestScore").textContent=best===null?"—":best+"%"}
function startQuiz(i){current=subjects[i];index=0;score=0;$("#quizDialog").showModal();renderQuestion()}
function renderQuestion(){
 const q=current.questions[index];chosen=null;answered=false;
 $("#quizContent").innerHTML=`<p class="eyebrow">${current.name} · السؤال ${index+1} من ${current.questions.length}</p><h2 class="quiz-title">اختبر معلوماتك</h2><div class="question">${q.q}</div><div class="answers">${q.a.map((a,i)=>`<button class="answer" data-i="${i}">${["أ","ب","ج","د"][i]}. ${a}</button>`).join("")}</div><div id="feedback"></div><div class="quiz-actions"><span class="muted">النتيجة: ${score}</span><button id="nextBtn" disabled>${index===current.questions.length-1?"إنهاء الاختبار":"السؤال التالي"}</button></div>`;
 document.querySelectorAll(".answer").forEach(b=>b.addEventListener("click",()=>choose(Number(b.dataset.i))));
 $("#nextBtn").addEventListener("click",nextQuestion);
}
function choose(i){if(answered)return;answered=true;chosen=i;const q=current.questions[index];if(i===q.correct)score++;document.querySelectorAll(".answer").forEach((b,n)=>{b.disabled=true;if(n===q.correct)b.classList.add("correct");else if(n===i)b.classList.add("wrong")});$("#feedback").innerHTML=`<div class="feedback">${i===q.correct?"إجابة صحيحة! أحسنت.":"ليست الإجابة الصحيحة."} ${q.why}</div>`;$("#nextBtn").disabled=false;$("#quizContent .quiz-actions .muted").textContent=`النتيجة: ${score}`}
function nextQuestion(){if(index<current.questions.length-1){index++;renderQuestion();return}const pct=Math.round(score/current.questions.length*100);const n=Number(localStorage.getItem("mut_quizzes")||0)+1;localStorage.setItem("mut_quizzes",n);const old=Number(localStorage.getItem("mut_best")||0);localStorage.setItem("mut_best",Math.max(old,pct));stats();$("#quizContent").innerHTML=`<div style="text-align:center;padding:28px 5px"><div style="font-size:48px">🏆</div><p class="eyebrow">انتهى الاختبار</p><h2 class="quiz-title">${current.name}</h2><div style="font-size:42px;font-weight:800;color:#4338ca">${pct}%</div><p class="muted">أجبت إجابة صحيحة عن ${score} من ${current.questions.length} أسئلة.</p><button class="primary-btn compact" id="finishBtn">العودة للمواد</button></div>`;$("#finishBtn").addEventListener("click",()=>$("#quizDialog").close())}
const taskForm=$("#taskForm"),taskInput=$("#taskInput"),taskList=$("#taskList");
let tasks=JSON.parse(localStorage.getItem("mut_tasks")||"[]");
function saveTasks(){localStorage.setItem("mut_tasks",JSON.stringify(tasks));renderTasks()}
function renderTasks(){taskList.innerHTML="";tasks.forEach((t,i)=>{const li=document.createElement("li");li.className=t.done?"done":"";const cb=document.createElement("input");cb.type="checkbox";cb.checked=t.done;cb.addEventListener("change",()=>{tasks[i].done=cb.checked;saveTasks()});const span=document.createElement("span");span.textContent=t.text;li.append(cb,span);taskList.append(li)})}
taskForm.addEventListener("submit",e=>{e.preventDefault();const text=taskInput.value.trim();if(!text)return;tasks.push({text,done:false});taskInput.value="";saveTasks()});
stats();renderTasks();$("#year").textContent=new Date().getFullYear();
let deferredPrompt;const installBtn=$("#installBtn");
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;installBtn.hidden=false});
installBtn.addEventListener("click",async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;installBtn.hidden=true});
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(console.error))}


// تسجيل الطلاب عبر Supabase Auth (المفتاح المستخدم Publishable Key عام ومخصص للمتصفح).
(function setupStudentAuth(){
 const panel=document.querySelector('#authPanel');
 const openBtn=document.querySelector('#authOpenBtn');
 const closeBtn=document.querySelector('#authCloseBtn');
 const logoutBtn=document.querySelector('#authLogoutBtn');
 const form=document.querySelector('#authForm');
 const emailInput=document.querySelector('#authEmail');
 const passwordInput=document.querySelector('#authPassword');
 const submitBtn=document.querySelector('#authSubmitBtn');
 const modeBtn=document.querySelector('#authModeBtn');
 const message=document.querySelector('#authMessage');
 const userLabel=document.querySelector('#authUser');
 const hint=document.querySelector('#authHint');
 if(!window.supabase || !window.MUTAFAWIQ_SUPABASE_URL || !window.MUTAFAWIQ_SUPABASE_KEY){
   if(openBtn) openBtn.addEventListener('click',()=>{panel.hidden=false;message.textContent='تعذر تحميل خدمة الحسابات. تحقق من اتصال الإنترنت ثم حدّث الصفحة.';});
   return;
 }
 const client=window.supabase.createClient(window.MUTAFAWIQ_SUPABASE_URL,window.MUTAFAWIQ_SUPABASE_KEY);
 let mode='login';
 function showMessage(text,kind='info'){message.textContent=text;message.style.color=kind==='error'?'#b42318':kind==='success'?'#187443':'#4d5570';}
 function setMode(next){mode=next;const signup=mode==='signup';submitBtn.textContent=signup?'إنشاء الحساب':'تسجيل الدخول';modeBtn.textContent=signup?'لديك حساب؟ سجّل الدخول':'ليس لديك حساب؟ أنشئ حساباً جديداً';hint.textContent=signup?'أدخل بريدك الإلكتروني وأنشئ كلمة مرور من 8 أحرف على الأقل.':'سجّل الدخول لمتابعة حسابك الدراسي.';passwordInput.autocomplete=signup?'new-password':'current-password';showMessage('');}
 function setUser(user){const signedIn=!!user;openBtn.hidden=signedIn;logoutBtn.hidden=!signedIn;userLabel.hidden=!signedIn;userLabel.textContent=signedIn?(user.email||'حساب الطالب'):'';if(signedIn){panel.hidden=true;}}
 openBtn.addEventListener('click',()=>{panel.hidden=false;emailInput.focus();});
 closeBtn.addEventListener('click',()=>{panel.hidden=true;});
 modeBtn.addEventListener('click',()=>setMode(mode==='login'?'signup':'login'));
 form.addEventListener('submit',async e=>{
   e.preventDefault();submitBtn.disabled=true;submitBtn.textContent='جارٍ التنفيذ...';showMessage('');
   const email=emailInput.value.trim();const password=passwordInput.value;
   try{
     if(mode==='signup'){
       const {data,error}=await client.auth.signUp({email,password,options:{emailRedirectTo:location.origin+location.pathname}});
       if(error) throw error;
       if(data.session){showMessage('تم إنشاء الحساب وتسجيل الدخول بنجاح.','success');setUser(data.user);}
       else showMessage('تم إنشاء الحساب. افتح بريدك الإلكتروني واضغط رابط التأكيد، ثم ارجع وسجّل الدخول.','success');
     }else{
       const {data,error}=await client.auth.signInWithPassword({email,password});
       if(error) throw error;
       showMessage('تم تسجيل الدخول بنجاح.','success');setUser(data.user);
     }
   }catch(err){showMessage(err.message||'حدث خطأ. حاول مرة أخرى.','error');}
   finally{submitBtn.disabled=false;submitBtn.textContent=mode==='signup'?'إنشاء الحساب':'تسجيل الدخول';}
 });
 logoutBtn.addEventListener('click',async()=>{logoutBtn.disabled=true;const {error}=await client.auth.signOut();logoutBtn.disabled=false;if(error)showMessage(error.message,'error');else{setUser(null);panel.hidden=false;setMode('login');showMessage('تم تسجيل الخروج.','success');}});
 client.auth.getSession().then(({data})=>setUser(data.session?.user||null));
 client.auth.onAuthStateChange((_event,session)=>setUser(session?.user||null));
 setMode('login');
})();
