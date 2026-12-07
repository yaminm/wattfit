// Presentation only. Keep the report navigation anchored across panels of different heights.
(function(){
 const tabs=[...document.querySelectorAll('[data-panel]')],nav=document.querySelector('.result-tabs');
 function select(id,mode='none'){
  if(!tabs.some(t=>t.dataset.panel===id))return;
  const before=nav.getBoundingClientRect().top;
  if(mode!=='none')window.scrollTo({top:window.scrollY,behavior:'instant'});
  const visible=nav.getClientRects().length>0;
  for(const t of tabs){
   const active=t.dataset.panel===id;
   t.setAttribute('aria-pressed',String(active));
   document.getElementById(t.dataset.panel).hidden=!active;
  }
  if(!visible)return;
  // Force the new panel layout before measuring; no delayed or competing smooth scroll.
  const after=nav.getBoundingClientRect().top;
  if(mode==='preserve')window.scrollTo({top:Math.max(0,window.scrollY+after-before),behavior:'instant'});
  if(mode==='navigate')window.scrollTo({top:Math.max(0,window.scrollY+after-16),behavior:'instant'});
 }
 tabs.forEach(t=>{t.setAttribute('aria-controls',t.dataset.panel);t.addEventListener('click',()=>select(t.dataset.panel,'preserve'))});
 const reset=document.getElementById('reset'),old=reset.onclick;reset.onclick=()=>{old();select('compare')};
 document.querySelectorAll('a[href="#guide"]').forEach(a=>a.addEventListener('click',()=>{document.getElementById('guide').open=true}));
 document.getElementById('openUsage').addEventListener('click',()=>select('usagePanel','navigate'));
 document.getElementById('openRanking').addEventListener('click',()=>select('compare','navigate'));
 const settings=document.getElementById('reportSettings');
 document.getElementById('editCurrentPlan').addEventListener('click',()=>{
  settings.open=true;settings.scrollIntoView({block:'start',behavior:'instant'});
  document.getElementById('currentPlan').focus({preventScroll:true});
 });
 document.getElementById('closeSettings').addEventListener('click',()=>{
  if(document.getElementById('output').dataset.invalid)return;
  settings.open=false;settings.querySelector('summary').focus({preventScroll:true});
  settings.scrollIntoView({block:'nearest',behavior:'instant'});
 });
 document.querySelectorAll('a[href="#householdTools"],a[href="#method"]').forEach(a=>a.addEventListener('click',()=>{document.querySelector(a.getAttribute('href')).open=true}));
 if(['#householdTools','#method'].includes(location.hash))document.querySelector(location.hash).open=true;
 select('compare');
})();
