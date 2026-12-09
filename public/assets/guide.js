// Compact, accessible tutorial. Only the active step contributes to height.
(()=>{
 const get=id=>document.getElementById(id),g=get('guide'),slides=[...document.querySelectorAll('.gslide')],prev=get('guidePrev'),next=get('guideNext'),steps=get('guideDots');
 const names=['מצב צריכה עדכני','״לפי תקופה״','״למייל שלך״','״שלחו לי״','הורדת CSV'];
 let step=0;
 const show=n=>{
  step=Math.max(0,Math.min(slides.length-1,n));
  slides.forEach((s,i)=>{const inactive=i!==step;s.hidden=inactive;s.inert=inactive;s.setAttribute('aria-hidden',String(inactive))});
  [...steps.children].forEach((d,i)=>{if(i===step)d.setAttribute('aria-current','step');else d.removeAttribute('aria-current')});
  get('stepCount').textContent='שלב '+(step+1)+' מתוך '+slides.length;
  prev.disabled=step===0;next.textContent=step===slides.length-1?'להעלאת הקובץ ←':'הבא ←';
 };
 names.forEach((name,i)=>{const b=document.createElement('button');b.type='button';b.textContent=(i+1)+'. '+name;b.setAttribute('aria-label','שלב '+(i+1)+': '+name);b.onclick=()=>show(i);steps.append(b)});
 const finish=()=>{g.open=false;if(window.selectIntake)window.selectIntake('upload');get('dropzone').scrollIntoView({behavior:'instant',block:'start'});document.querySelector('.file-button')?.focus({preventScroll:true})};
 prev.onclick=()=>show(step-1);next.onclick=()=>step===slides.length-1?finish():show(step+1);get('skipGuide').onclick=finish;
 document.querySelectorAll('a[href="#guide"]').forEach(a=>a.addEventListener('click',()=>{g.open=true}));
 if(location.hash==='#guide')g.open=true;window.addEventListener('hashchange',()=>{if(location.hash==='#guide')g.open=true});
 steps.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'&&step<slides.length-1){e.preventDefault();show(step+1);steps.children[step].focus()}else if(e.key==='ArrowRight'&&step>0){e.preventDefault();show(step-1);steps.children[step].focus()}});
 show(0);
})();
