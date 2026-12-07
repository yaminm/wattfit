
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
 document.querySelectorAll('[data-open-details]').forEach(a=>a.addEventListener('click',()=>{by(a.dataset.openDetails).open=true}));
 by('homeDemo').addEventListener('click',()=>by('demo').click());
})();
