
let currentAdvanced=null;
function drawAdvanced(){
 const d=window.wattResults;if(!d)return;const selected=detailedUsage(d.r),history=detailedUsage(rows);
 currentAdvanced={selected,history};const root=$('advancedUsage');root.replaceChildren();
 $('coverageAdvanced').textContent=selected.fullDays+' מתוך '+selected.observedDays+' ימים עם מדידות הם ימים מלאים לפי מרווח '+(selected.step??'לא מזוהה')+' דקות. נתונים חלקיים לא נכללים במדדי התובנות.';
 usageMetric(root,'צריכת לילה טיפוסית',selected.nightKw===null?'—':oneDecimal(selected.nightKw)+' קילוואט','חציון הספק נמדד ב־02:00–05:00; לא זיהוי מכשירים');
 const names={winter:'חורף',spring:'אביב',summer:'קיץ',autumn:'סתיו'};
 for(const s of selected.seasons)usageMetric(root,names[s.key],oneDecimal(s.average)+' קוט״ש ליום',s.days+' ימים מלאים');
 const table=(id,headers,entries,empty)=>{const root=$(id);root.replaceChildren();if(!entries.length){const p=document.createElement('p');p.className='muted';p.textContent=empty;root.append(p);return}const t=document.createElement('table');t.className='plans-table';const head=document.createElement('thead'),tr=document.createElement('tr');for(const v of headers){const th=document.createElement('th');th.textContent=v;tr.append(th)}head.append(tr);t.append(head);const body=document.createElement('tbody');for(const values of entries){const row=document.createElement('tr');for(const v of values){const td=document.createElement('td');td.textContent=v;row.append(td)}body.append(row)}t.append(body);root.append(t)};
 const selectedMonths=new Set(d.r.map(x=>monthKey(x.d)));
 table('yoyUsage',['חודש','קוט״ש השנה','אשתקד','שינוי'],history.yoy.filter(x=>selectedMonths.has(x.month)).map(x=>[x.month,fmt(x.total),fmt(x.previous),(x.pct>=0?'+':'')+oneDecimal(x.pct)+'%']),'נדרשים שני חודשים קלנדריים מלאים מקבילים בקובץ.');
 const selectedDates=new Set(d.r.map(x=>dateStr(x.d)));
 table('anomalyUsage',['תאריך','קוט״ש','חציון קודם','חריגה'],history.anomalies.filter(x=>selectedDates.has(x.date)).map(x=>[x.date,oneDecimal(x.value),oneDecimal(x.baseline),'+'+Math.round(x.pct)+'%']),'לא נמצאו חריגות לפי כלל זה, או שאין מספיק ימים מלאים להשוואה.');
 const list=$('shiftPlan'),prior=list.value;list.replaceChildren();
 const candidates=d.results.filter(x=>!x.custom&&!x.y&&x.p[3]!=='all'&&x.p[2]>0);
 candidates.forEach(x=>list.add(new Option(x.p[0]+' · '+x.p[1],planKey(x))));
 if(candidates.some(x=>planKey(x)===prior))list.value=prior;else if(candidates.length)list.value=planKey(candidates[0]);
 drawShift();drawForecast();
}
function drawShift(){
 const d=window.wattResults,root=$('shiftResult');root.replaceChildren();if(!d)return;
 const x=d.results.find(x=>!x.custom&&!x.y&&x.p[3]!=='all'&&planKey(x)===$('shiftPlan').value),shift=Number($('shiftKwh').value);
 if(!x||!Number.isFinite(shift)||shift<0||$('shiftKwh').value.trim()===''){$('shiftNote').textContent='בחרו מסלול לפי שעות והזינו כמות לא שלילית.';return}
 const eligible=sum(d.r.filter(r=>planEligible(r.d,x.p))),fixed=Math.max(0,...d.results.filter(v=>!v.y&&!v.custom&&v.p[3]==='all').map(v=>v.s));
 const a=shiftScenario({total:d.total,eligible,rate:d.base/d.total,percent:x.p[2],shift,bestFixed:fixed});
 usageMetric(root,'חיסכון כיום',money(a.before));usageMetric(root,'לאחר העברה',money(a.after));usageMetric(root,'תוספת משוערת',money(a.additional));
 $('shiftNote').textContent='הועברו '+oneDecimal(a.moved)+' קוט״ש מתוך הצריכה מחוץ לחלון. '+(a.possible?'כדי להשתוות למסלול הקבוע המוביל נדרשת העברה של כ־'+oneDecimal(a.needed)+' קוט״ש.':'גם העברת כל הצריכה לא תשתווה למסלול הקבוע המוביל.')+' החישוב משתמש במודל ההנחה של המסלול. הוא אינו כולל תקרות, ואינו מבטיח שניתן להעביר את הצריכה בפועל.';
}
$('shiftPlan').onchange=drawShift;$('shiftKwh').oninput=drawShift;
