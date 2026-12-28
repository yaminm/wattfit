// Compact, accessible tutorial. Only the active step contributes to height.
(()=>{
 const get=id=>document.getElementById(id),g=get('guide'),slides=[...document.querySelectorAll('.gslide')],prev=get('guidePrev'),next=get('guideNext'),steps=get('guideDots');
 const names=['התחברות','בחירת תקופה','בקשת קובץ','שליחה למייל','הורדה'];
 let step=0,timer;
 const play=get('playGuide'),recap=get('guideRecap');
 const stop=()=>{clearInterval(timer);timer=null;if(play)play.textContent='▶ הדגמה אוטומטית'};
 const save=value=>{try{localStorage.setItem('wattfit.guide',JSON.stringify({value,time:Date.now()}))}catch{}};
 const summarize=()=>{
  stop();g.classList.add('recap');recap.hidden=false;recap.focus({preventScroll:true});
  g.scrollIntoView({block:'start',behavior:'instant'});
 };
 const show=(n,auto=false)=>{
  if(!auto)stop();
  step=Math.max(0,Math.min(slides.length-1,n));
  try{sessionStorage.setItem('wattfit.step',String(step))}catch{}
  slides.forEach((s,i)=>{const inactive=i!==step;s.hidden=inactive;s.inert=inactive;s.setAttribute('aria-hidden',String(inactive))});
  [...steps.children].forEach((d,i)=>{if(i===step)d.setAttribute('aria-current','step');else d.removeAttribute('aria-current')});
  get('stepCount').textContent='שלב '+(step+1)+' מתוך '+slides.length;
  prev.disabled=step===0;next.textContent=step===slides.length-1?'לסיכום ←':'הבא ←';
 };
 names.forEach((name,i)=>{const b=document.createElement('button');b.type='button';b.textContent=(i+1)+'. '+name;b.setAttribute('aria-label','שלב '+(i+1)+': '+name);b.onclick=()=>show(i);steps.append(b)});
 const finish=()=>{stop();history.replaceState(null,"","#upload");g.open=false;if(window.selectIntake)window.selectIntake('upload');get('upload').scrollIntoView({behavior:'instant',block:'start'});document.querySelector('.file-button')?.focus({preventScroll:true})};
 prev.onclick=()=>show(step-1);next.onclick=()=>step===slides.length-1?summarize():show(step+1);get('skipGuide').onclick=finish;
 document.querySelectorAll('a[href="#guide"]').forEach(a=>a.addEventListener('click',()=>{g.open=true}));
 if(location.hash==='#guide')g.open=true;window.addEventListener('hashchange',()=>{if(location.hash==='#guide')g.open=true});
 steps.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'&&step<slides.length-1){e.preventDefault();show(step+1);steps.children[step].focus()}else if(e.key==='ArrowRight'&&step>0){e.preventDefault();show(step-1);steps.children[step].focus()}});
 let initial=0;
 try{initial=Number(sessionStorage.getItem('wattfit.step'))||0}catch{}
 show(initial);
 if(!play)return;
 const targets=['.iec-heading','.focus','.iec-mailrow','.iec-orange','.file-preview'];
 slides.forEach((slide,i)=>{
  const target=slide.querySelector(targets[i]);
  target.classList.add('practice-target');
  target.tabIndex=0;target.setAttribute('role','button');
  target.setAttribute('aria-label','תרגול: '+target.textContent.trim());
  target.onclick=()=>{
   next.click();
   if(recap.hidden){
    slides[step].querySelector('.practice-target').focus({preventScroll:true});
    get('guideDots').scrollIntoView({block:'start',behavior:'instant'});
   }
  };
  target.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();target.click()}};
 });
 play.onclick=()=>{
  if(timer){stop();return}
  play.textContent='Ⅱ עצירה';
  timer=setInterval(()=>step===slides.length-1?summarize():show(step+1,true),4500);
 };
 get('summaryGuide').onclick=summarize;
 get('retryGuide').onclick=()=>{
  g.classList.remove('recap');recap.hidden=true;show(0);save(null);
  get('guideReturn').hidden=true;get('coffee').hidden=true;
  play.focus();g.scrollIntoView({block:'start'});
 };
 get('quickIEC').onclick=()=>{save('sent');get('guideReturn').hidden=false};
 get('waitingFile').onclick=()=>{save('waiting');get('coffee').hidden=false};
 get('gotFile').onclick=finish;
 g.addEventListener('toggle',()=>{if(!g.open)stop()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 get('file').addEventListener('change',()=>save(null));
 try{
  const state=JSON.parse(localStorage.getItem('wattfit.guide'));
  if(state?.value && Date.now()-state.time<86400000 && (!location.hash||location.hash==='#guide')){
   g.open=true;get('guideReturn').hidden=false;get('coffee').hidden=state.value!=='waiting';
   requestAnimationFrame(summarize);
  }
 }catch{}
})();
