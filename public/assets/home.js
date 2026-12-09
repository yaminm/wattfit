
(function(){
 const by=id=>document.getElementById(id);
 const slider=by('homeConsumption'),rate=.6352;
 function update(){
  const k=Number(slider.value),x=manualComparison(k,1,rate,'',false,false,false,''),best=x.rows[0];
  by('homeKwh').textContent=fmt(k)+' קוט״ש';
  if(!best)return;
  by('homeSaving').textContent=money(best.s);
  by('homePlan').textContent=best.p[0]+' · '+best.p[1]+' · '+best.p[2]+'%';
  by('homeFull').textContent=money(x.base);by('homeDiscounted').textContent=money(x.base-best.s);
  by('homeBar').style.width=Math.max(0,Math.min(100,(x.base-best.s)/x.base*100))+'%';
  by('homeAssumptions').textContent='לפי '+rate+' ₪ לקוט״ש וצריכה חודשית קבועה. ללא תשלומים קבועים, מסלולי שעות או זכאות מיוחדת.';
 }
 slider.addEventListener('input',update);update();
 for(const name of new Set(plans.map(p=>p[0]))){const el=document.createElement('span');el.textContent=name;by('homeProviders').append(el)}
 
 const routes=PDF_INTAKE_ENABLED?['upload','pdfEntry','manualEntry']:['upload','manualEntry'];
 const pdfChoice=document.querySelector('[data-intake="pdfEntry"]');
 pdfChoice.hidden=!PDF_INTAKE_ENABLED;
 document.querySelector('.entry-choices').dataset.columns=String(routes.length);
 function selectIntake(id,scroll=false){
  if(!routes.includes(id))return;
  for(const route of routes){const panel=by(route);panel.hidden=route!==id;if(panel.tagName==='DETAILS')panel.open=route===id}
  document.querySelectorAll('[data-intake]').forEach(a=>{if(a.dataset.intake===id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
  document.querySelectorAll('[data-help]').forEach(x=>x.hidden=x.dataset.help!==id);
  if(id!=='upload')by('guide').open=false;
  if(scroll){
   const compact=window.matchMedia('(max-width:600px)').matches;
   // A source change should not jump past the source choices on a phone.
   const target=compact&&scroll==='choice'?by('startCheck'):by(id);
   if(compact&&scroll==='choice'){
    const rect=target.getBoundingClientRect();
    if(rect.top<0||rect.bottom>window.innerHeight)target.scrollIntoView({block:'start',behavior:'instant'});
   }else target.scrollIntoView({block:compact?'start':'nearest',behavior:compact?'instant':'smooth'});
  }
 }
 window.selectIntake=selectIntake;
 document.querySelectorAll('[data-intake],[data-intake-link]').forEach(a=>a.addEventListener('click',ev=>{ev.preventDefault();selectIntake(a.dataset.intake||a.dataset.intakeLink,a.dataset.intake?'choice':true)}));
 const fromHash=()=>{const id=location.hash.slice(1);if(routes.includes(id))selectIntake(id);else if(id==='guide'||id==='pdfEntry')selectIntake('upload')};
 window.addEventListener('hashchange',fromHash);selectIntake('upload');fromHash();
 document.querySelectorAll('a[href="#guide"]').forEach(a=>a.addEventListener('click',()=>selectIntake('upload')));
 for(const id of ['guideNext','skipGuide'])by(id).addEventListener('click',()=>{if(!by('guide').open)selectIntake('upload')});
 for(const id of ['demo','homeDemo'])by(id).addEventListener('click',()=>selectIntake('upload'),true);
 by('newCheck').addEventListener('click',()=>{selectIntake('upload');by('reset').click()});

 by('homeDemo').addEventListener('click',()=>by('demo').click());
 if(location.hash==='#demo-report')by('demo').click();
 by('homeUseEstimate').addEventListener('click',()=>{selectIntake('manualEntry');by('manualKwh').value=slider.value;by('manualMonths').value='1';by('manualForm').requestSubmit();by('manualResult').scrollIntoView({block:'start',behavior:'smooth'})});
 
})();

function drawOverview(u,d){
 const root=$('overviewChart'),rank=$('overviewRank');root.replaceChildren();rank.replaceChildren();
 $('reportMode').textContent=window.wattDemo?'נתוני דוגמה':'נתוני המונה';
 $('reportBefore').textContent=money(d.base);
 $('reportAfter').textContent=money(d.base-d.best.s);
 // Yellow rewards are not an invoice reduction. The figure is a net equivalent.
 document.querySelector('.report-equation-label').textContent=d.best.y?'עלות צריכה לאחר שווי הצבירה המשוער, לא סכום חשבונית':'עלות רכיב הצריכה לפני ואחרי ההטבה, כולל דמי תפעול שנוכו מהחיסכון';
 const peak=Math.max(0,...u.hourAverage.filter(x=>x!==null));
 u.hourAverage.forEach((v,h)=>{const col=document.createElement('div'),bar=document.createElement('i');col.className='overview-column';bar.style.height=(v!==null&&peak?v/peak*100:0)+'%';if(h===u.peakHour)col.classList.add('peak');if(v===null)col.classList.add('missing-hour');col.title=String(h).padStart(2,'0')+':00 · '+(v===null?'אין נתונים':v.toFixed(2)+' קוט״ש בממוצע');col.setAttribute('aria-label',col.title);col.append(bar);root.append(col)});
 $('overviewInsight').textContent=u.peakHour===null?'אין מספיק נתונים לפי שעה.':'שעת הצריכה הממוצעת הגבוהה ביותר: '+String(u.peakHour).padStart(2,'0')+':00 · '+u.hourAverage[u.peakHour].toFixed(2)+' קוט״ש.';
 const top=d.results.slice(0,3),max=Math.max(1,...top.map(x=>x.s));
 top.forEach((x,index)=>{const item=document.createElement('div'),line=document.createElement('div'),name=document.createElement('span'),value=document.createElement('strong'),track=document.createElement('div'),fill=document.createElement('i');item.className='snapshot-plan';line.className='snapshot-plan-label';name.textContent=x.p[0]+' · '+x.p[1];value.textContent=money(x.s);line.append(name,value);track.className='snapshot-plan-track';fill.style.width=Math.max(0,x.s/max*100)+'%';if(index===0)track.classList.add('first');track.append(fill);item.append(line,track);rank.append(item)});
}
