
(function(){
 const by=id=>document.getElementById(id);
 function cell(tr,value){const td=document.createElement('td');td.textContent=value;tr.append(td);return td}
 function link(td,url){if(!url)return;const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.textContent=' · מקור ↗';td.append(a)}
 function run(){
  by('manualError').hidden=true;by('manualResult').hidden=true;
  try{
   for(const id of ['manualCurrent','manualCustom'])if(by(id).value.trim()!==''&&validPercent(by(id).value)===null)throw Error('אחוז ההנחה צריך להיות בין 0 ל־100.');
   const x=manualComparison(+by('manualKwh').value,+by('manualMonths').value,+by('manualRate').value,by('manualCurrent').value,by('manualGas').checked,by('manualHot').checked,by('manualReview').checked,by('manualCustom').value);
   by('manualHeadline').textContent='צריכה שנתית משוערת: '+fmt(x.yearly)+' קוט״ש';by('manualBase').textContent='עלות צריכה לפני הנחה: '+money(x.base);
   const root=by('manualRows');root.replaceChildren();
   for(const v of x.rows){const tr=document.createElement('tr'),td=cell(tr,v.p[0]+' · '+v.p[1]),status=document.createElement('small');status.textContent=v.status==='personal'?'הצעה אישית':evidenceText(v.p)+(catalogRecord(v.p)?.monthlyFee?' · דמי תפעול '+catalogRecord(v.p).monthlyFee+' ₪ לחודש נוכו':'');status.style.display='block';td.append(status);if(v.p[0]==='פזגז'){const note=document.createElement('small');note.textContent=catalogRecord(v.p).notes;td.append(note)}link(td,v.url);cell(tr,v.p[2]+'%');cell(tr,money(v.s));cell(tr,x.current===null?'—':money(v.s-x.current));root.append(tr)}
   by('manualResult').hidden=false;
  }catch(err){by('manualError').textContent=err.message;by('manualError').hidden=false}
 }
 by('manualForm').onsubmit=ev=>{ev.preventDefault();run()};
 by('manualForm').addEventListener('input',()=>{if(!by('manualResult').hidden)run()});
 const root=by('catalogRows');for(const p of [...plans,['פזגז','Yellow – צבירה משוערת',10,'all']]){const tr=document.createElement('tr');cell(tr,p[0]+' · '+p[1]);cell(tr,p[2]+'% · '+(p[1].startsWith('Yellow')?'צבירה':desc[p[3]]));cell(tr,p[3]==='all'?'כל סוגי המונים (בכפוף לתנאים)':'מונה חכם');link(cell(tr,evidenceText(p)+(catalogRecord(p)?.monthlyFee?' · '+catalogRecord(p).monthlyFee+' ₪ לחודש':'')+' · '+(catalogRecord(p)?.notes||'')),catalogRecord(p)?.source||providerSources[p[0]]);root.append(tr)}
 document.querySelectorAll('a[href="#catalog"]').forEach(a=>a.addEventListener('click',()=>by('catalog').open=true));if(location.hash==='#catalog')by('catalog').open=true;
})();
