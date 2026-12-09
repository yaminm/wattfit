
let lastUsageStats=null;
const oneDecimal=n=>n.toLocaleString('he-IL',{maximumFractionDigits:1,minimumFractionDigits:1});
const dayNames=['ראשון','שני','שלישי','רביעי','חמישי','שישי','שבת'];
function usageMetric(container,label,value,hint){const el=document.createElement('div'),l=document.createElement('small'),v=document.createElement('strong');l.textContent=label;v.textContent=value;el.append(l,v);if(hint){const sub=document.createElement('small');sub.textContent=hint;el.append(sub)}container.append(el)}
function drawInsights(){
 const data=window.wattResults;if(!data)return;const u=usageStats(data.r);lastUsageStats=u;drawOverview(u,data);
 const summary=$('usageSummary');summary.replaceChildren();
 usageMetric(summary,'ממוצע יומי',oneDecimal(u.averageDay)+' קוט״ש');
 usageMetric(summary,'ממוצע חודשי',fmt(u.averageMonth)+' קוט״ש');
 usageMetric(summary,'צריכת שישי–שבת',Math.round(u.weekendShare*100)+'%');
 const metrics=$('usageMetrics');metrics.replaceChildren();
 usageMetric(metrics,'סה״כ צריכה',fmt(u.total)+' קוט״ש',u.days.size+' ימים עם נתונים');
 usageMetric(metrics,'ממוצע יומי',oneDecimal(u.averageDay)+' קוט״ש',money(u.averageDay*(data.base/data.total))+' ליום לפני הנחה · ימים עם נתונים');
 usageMetric(metrics,'ממוצע חודשי',fmt(u.averageMonth)+' קוט״ש','חודשים עם נתונים, כולל חלקיים');
 usageMetric(metrics,'יום שיא',oneDecimal(u.peakDay[1])+' קוט״ש',u.peakDay[0]);
 usageMetric(metrics,'חודש שיא',fmt(u.peakMonth[1])+' קוט״ש',u.peakMonth[0]);
 usageMetric(metrics,'שעת צריכה ממוצעת גבוהה ביותר',String(u.peakHour).padStart(2,'0')+':00',oneDecimal(u.hourAverage[u.peakHour])+' קוט״ש');
 const hours=$('hours');hours.replaceChildren();const max=Math.max(...u.hourAverage.filter(x=>x!==null),0);
 u.hourAverage.forEach((v,i)=>{const el=document.createElement('div');el.style.height=(v!==null&&max?v/max*100:0)+'%';el.title=String(i).padStart(2,'0')+':00 · '+(v===null?'אין נתונים':oneDecimal(v)+' קוט״ש בממוצע');el.setAttribute('aria-label',el.title);hours.append(el)});
 const w=$('weekdayChart');w.replaceChildren();const wm=Math.max(...u.weekdayAverage.filter(x=>x!==null),0);
 u.weekdayAverage.forEach((v,i)=>{const row=document.createElement('div'),label=document.createElement('span'),bar=document.createElement('div'),fill=document.createElement('i'),val=document.createElement('strong');label.textContent=dayNames[i];bar.className='bar';fill.style.width=(v!==null&&wm?v/wm*100:0)+'%';bar.append(fill);val.textContent=v===null?'—':oneDecimal(v);row.append(label,bar,val);w.append(row)});
 const select=$('dailyMonth'),prior=select.value;select.replaceChildren();[...u.months.keys()].reverse().forEach(m=>select.add(new Option(m,m)));select.value=u.months.has(prior)?prior:[...u.months.keys()].at(-1);drawDaily();drawAdvanced();
}
function drawDaily(){
 const u=lastUsageStats;if(!u)return;const m=$('dailyMonth').value;const vals=[...u.days].filter(([date])=>date.startsWith(m+'-'));const max=Math.max(...vals.map(x=>x[1]),0),grid=$('dailyChart');grid.replaceChildren();
 const byDate=new Map(vals),[y,mo]=m.split('-').map(Number),count=new Date(Date.UTC(y,mo,0)).getUTCDate();
 for(let i=1;i<=count;i++){const date=m+'-'+String(i).padStart(2,'0'),value=byDate.get(date),el=document.createElement('div'),bar=document.createElement('span'),lab=document.createElement('small');el.className='daily-column';const ratio=value!==undefined&&max?value/max:0;bar.style.height='calc('+ratio*100+'% - '+ratio*19+'px)';if(value===undefined)el.classList.add('missing-day');el.title=date+' · '+(value===undefined?'אין נתונים':oneDecimal(value)+' קוט״ש');lab.textContent=i;el.append(bar,lab);grid.append(el)}
 $('dailyLegend').textContent=vals.length+' ימים עם נתונים · '+fmt(vals.reduce((s,x)=>s+x[1],0))+' קוט״ש בחודש. ימים ללא נתונים אינם נספרים כאפס.';
}
$('dailyMonth').onchange=drawDaily;
