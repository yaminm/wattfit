
const $=x=>document.getElementById(x), fmt=x=>Math.round(x).toLocaleString('he-IL'), money=x=>fmt(x)+' ₪';
// Canonical catalog. Stable IDs; changes tracked in Git and catalog snapshots.
const tariffCatalog={
  "version": "2026-12-09.1",
  "reviewedAt": "2026-12-09",
  "plans": [
    {
      "id": "plan-01",
      "provider": "סופר פאוור",
      "name": "POWER",
      "percent": 6.5,
      "window": "all",
      "source": "https://super-power.co.il/",
      "eligibility": null,
      "evidence": "published",
      "reviewedAt": "2026-12-09",
      "effectiveFrom": null,
      "monthlyFee": 0,
      "monthlyCap": null,
      "holidayPolicy": "unspecified",
      "notes": null
    },
    {
      "id": "plan-02",
      "provider": "סופר פאוור",
      "name": "יום פלוס",
      "percent": 21,
      "window": "day",
      "source": "https://super-power.co.il/",
      "eligibility": null,
      "evidence": "published",
      "reviewedAt": "2026-12-09",
      "effectiveFrom": null,
      "monthlyFee": 0,
      "monthlyCap": null,
      "holidayPolicy": "unspecified",
      "notes": null
    },
    {
      "id": "plan-03",
      "provider": "סופר פאוור",
      "name": "לילה פלוס",
      "percent": 21,
      "window": "night",
      "source": "https://super-power.co.il/",
      "eligibility": null,
      "evidence": "published",
      "reviewedAt": "2026-12-09",
      "effectiveFrom": null,
      "monthlyFee": 0,
      "monthlyCap": null,
      "holidayPolicy": "unspecified",
      "notes": null
    },
    {
      "id": "plan-04",
      "provider": "סופר פאוור",
      "name": "10X10",
      "percent": 10,
      "window": "ten",
      "source": "https://super-power.co.il/",
      "eligibility": null,
      "evidence": "published",
      "reviewedAt": "2026-12-09",
      "effectiveFrom": null,
      "monthlyFee": 0,
      "monthlyCap": null,
      "holidayPolicy": "unspecified",
      "notes": "מבצע הצטרפות דיגיטלית לזמן מוגבל לפי הפרסום; מועד סיום לא אומת."
    },
    {
      "id": "plan-05",
      "provider": "בזק",
      "name": "קבוע",
      "percent": 6,
      "window": "all",
      "source": "https://www.bezeq.co.il/benergy/",
      "eligibility": null,
      "evidence": "published",
      "reviewedAt": "2026-12-09",
      "effectiveFrom": null,
      "monthlyFee": 0,
      "monthlyCap": null,
      "holidayPolicy": "unspecified",
      "notes": null
    },
    {
      "id": "plan-06",
      "provider": "בזק",
      "name": "יום",
      "percent": 15,
      "window": "day",
      "source": "https://www.bezeq.co.il/benergy/",
      "eligibility": null,
      "evidence": "published",
      "reviewedAt": "2026-12-09",
      "effectiveFrom": null,
      "monthlyFee": 0,
      "monthlyCap": null,
      "holidayPolicy": "exclude-civil-date",
      "notes": null
    },
    {
      "id": "plan-07",
      "provider": "בזק",
      "name": "לילה",
      "percent": 20,
      "window": "night",
      "source": "https://www.bezeq.co.il/benergy/",
      "eligibility": null,
      "evidence": "published",
      "reviewedAt": "2026-12-09",
      "effectiveFrom": null,
      "monthlyFee": 0,
      "monthlyCap": null,
      "holidayPolicy": "exclude-civil-date",
      "notes": null
    },
    {
      "id": "plan-08",
      "provider": "בזק",
      "name": "סוף שבוע",
      "percent": 25,
      "window": "weekend",
      "source": "https://www.bezeq.co.il/benergy/",
      "eligibility": null,
      "evidence": "review",
      "reviewedAt": "2026-12-07",
      "effectiveFrom": null,
      "monthlyFee": 0,
      "monthlyCap": null,
      "holidayPolicy": "unspecified",
      "notes": null
    },
    {
      "id": "plan-09",
      "provider": "אמישראגז",
      "name": "קבוע",
      "percent": 6,
      "window": "all",
      "source": "https://www.amisragas.co.il/amisragas-energy-electricity/",
      "eligibility": null,
      "evidence": "review",
      "reviewedAt": "2026-12-07",
      "effectiveFrom": null,
      "monthlyFee": 0,
      "monthlyCap": null,
      "holidayPolicy": "unspecified",
      "notes": null
    },
    {
      "id": "plan-10",
      "provider": "אמישראגז",
      "name": "לקוחות גז",
      "percent": 7,
      "window": "all",
      "source": "https://www.amisragas.co.il/amisragas-energy-electricity/",
      "eligibility": "gas",
      "evidence": "conditional",
      "reviewedAt": "2026-12-09",
      "effectiveFrom": null,
      "monthlyFee": 0,
      "monthlyCap": null,
      "holidayPolicy": "unspecified",
      "notes": "7% ללקוחות גז פרטיים במרכזיית גז או שהזמינו מיכלי גז בשנה וחצי האחרונות, לפי אתר הספק."
    },
    {
      "id": "plan-11",
      "provider": "פרטנר",
      "name": "קבוע – שנה ראשונה",
      "percent": 5,
      "window": "all",
      "source": "https://www.partner.co.il/",
      "eligibility": null,
      "evidence": "review",
      "reviewedAt": "2026-12-07",
      "effectiveFrom": null,
      "monthlyFee": 0,
      "monthlyCap": null,
      "holidayPolicy": "unspecified",
      "notes": null
    },
    {
      "id": "plan-12",
      "provider": "פרטנר",
      "name": "עובדים מהבית",
      "percent": 15,
      "window": "day",
      "source": "https://www.partner.co.il/",
      "eligibility": null,
      "evidence": "review",
      "reviewedAt": "2026-12-07",
      "effectiveFrom": null,
      "monthlyFee": 0,
      "monthlyCap": null,
      "holidayPolicy": "unspecified",
      "notes": null
    },
    {
      "id": "plan-13",
      "provider": "פרטנר",
      "name": "חיות לילה",
      "percent": 20,
      "window": "night",
      "source": "https://www.partner.co.il/",
      "eligibility": null,
      "evidence": "review",
      "reviewedAt": "2026-12-07",
      "effectiveFrom": null,
      "monthlyFee": 0,
      "monthlyCap": null,
      "holidayPolicy": "unspecified",
      "notes": null
    },
    {
      "id": "plan-14",
      "provider": "הוט",
      "name": "יום",
      "percent": 15,
      "window": "day",
      "source": "https://www.hot.net.il/heb/hotenergy/",
      "eligibility": null,
      "evidence": "review",
      "reviewedAt": "2026-12-07",
      "effectiveFrom": null,
      "monthlyFee": 0,
      "monthlyCap": null,
      "holidayPolicy": "unspecified",
      "notes": "נמצא תקנון רשמי ישן; תנאי הצטרפות נוכחיים דורשים אימות."
    },
    {
      "id": "plan-15",
      "provider": "הוט",
      "name": "לילה",
      "percent": 20,
      "window": "night",
      "source": "https://www.hot.net.il/heb/hotenergy/",
      "eligibility": null,
      "evidence": "review",
      "reviewedAt": "2026-12-07",
      "effectiveFrom": null,
      "monthlyFee": 0,
      "monthlyCap": null,
      "holidayPolicy": "unspecified",
      "notes": "נמצא תקנון רשמי ישן; תנאי הצטרפות נוכחיים דורשים אימות."
    },
    {
      "id": "plan-16",
      "provider": "הוט",
      "name": "לקוחות HOT/NEXT",
      "percent": 6,
      "window": "all",
      "source": "https://www.hot.net.il/heb/hotenergy/",
      "eligibility": "hot",
      "evidence": "review",
      "reviewedAt": "2026-12-07",
      "effectiveFrom": null,
      "monthlyFee": 0,
      "monthlyCap": null,
      "holidayPolicy": "unspecified",
      "notes": "תקנון ישן מציג 7% עד 100 ₪ לחודש, אך דף שיווקי אחר מציג 6%; נדרש אימות הצעה בפועל. הערך 6% נשמר כאומדן בלבד."
    },
    {
      "id": "plan-17",
      "provider": "סלקום",
      "name": "24/5",
      "percent": 7.5,
      "window": "weekday",
      "source": "https://cellcom.co.il/production/Private/1/energy3/",
      "eligibility": null,
      "evidence": "published",
      "reviewedAt": "2026-12-09",
      "effectiveFrom": null,
      "monthlyFee": 0,
      "monthlyCap": null,
      "holidayPolicy": "unspecified",
      "notes": null
    },
    {
      "id": "plan-18",
      "provider": "סלקום",
      "name": "יום",
      "percent": 20,
      "window": "day",
      "source": "https://cellcom.co.il/production/Private/1/energy3/",
      "eligibility": null,
      "evidence": "published",
      "reviewedAt": "2026-12-09",
      "effectiveFrom": null,
      "monthlyFee": 0,
      "monthlyCap": null,
      "holidayPolicy": "unspecified",
      "notes": "20% א׳–ה׳ 07:00–17:00 פורסם בדף הרשמי; הסכם מלא עדיין דורש בדיקה."
    },
    {
      "id": "plan-19",
      "provider": "סלקום",
      "name": "לילה",
      "percent": 15,
      "window": "nightAll",
      "source": "https://cellcom.co.il/production/Private/1/energy3/",
      "eligibility": null,
      "evidence": "published",
      "reviewedAt": "2026-12-09",
      "effectiveFrom": null,
      "monthlyFee": 0,
      "monthlyCap": null,
      "holidayPolicy": "unspecified",
      "notes": null
    },
    {
      "id": "plan-20",
      "provider": "סלקום",
      "name": "משפחה",
      "percent": 18,
      "window": "family",
      "source": "https://cellcom.co.il/production/Private/1/energy3/",
      "eligibility": null,
      "evidence": "published",
      "reviewedAt": "2026-12-09",
      "effectiveFrom": null,
      "monthlyFee": 0,
      "monthlyCap": null,
      "holidayPolicy": "unspecified",
      "notes": null
    },
    {
      "id": "plan-21",
      "provider": "סלקום",
      "name": "משפחה פלוס",
      "percent": 18,
      "window": "familyPlus",
      "source": "https://cellcom.co.il/production/Private/1/energy3/",
      "eligibility": null,
      "evidence": "review",
      "reviewedAt": "2026-12-07",
      "effectiveFrom": null,
      "monthlyFee": 0,
      "monthlyCap": null,
      "holidayPolicy": "unspecified",
      "notes": null
    },
    {
      "id": "plan-22",
      "provider": "פזגז",
      "name": "קבוע",
      "percent": 5,
      "window": "all",
      "source": "https://www.pazgas.co.il/he/פירוט-תנאי-החבילות-פזגז-חשמל/",
      "eligibility": null,
      "evidence": "published",
      "reviewedAt": "2026-12-09",
      "effectiveFrom": null,
      "monthlyFee": 2.9,
      "monthlyCap": null,
      "holidayPolicy": "unspecified",
      "notes": "תנאי החבילות מציינים 2.90 ₪ לחודש; תנאי התקשרות כלליים מאונדקסים מציינים 2.93 ₪. האומדן משתמש ב־2.90 ₪; יש לאמת את דמי התפעול בהצעה."
    }
  ],
  "points": {
    "id": "paz-yellow",
    "provider": "פזגז",
    "name": "Yellow – צבירה משוערת",
    "percent": 10,
    "window": "all",
    "source": "https://www.pazgas.co.il/he/פירוט-תנאי-החבילות-פזגז-חשמל/",
    "eligibility": "yellow",
    "evidence": "conditional",
    "reviewedAt": "2026-12-09",
    "effectiveFrom": null,
    "monthlyFee": 2.9,
    "monthlyCap": 50,
    "holidayPolicy": "unspecified",
    "notes": "עד 10% צבירה, תקרה 50 ₪ לחודש; נדרש מימוש. דמי תפעול לפי תנאי החבילות 2.90 ₪, במסמך כללי מאונדקס 2.93 ₪; יש לאמת."
  }
};
const plans=tariffCatalog.plans.map(p=>[p.provider,p.name,p.percent,p.window,p.source,...(p.eligibility?[p.eligibility]:[])]);
function catalogRecord(p){return [...tariffCatalog.plans,tariffCatalog.points].find(x=>x.provider===p[0]&&x.name===p[1])}
const desc={all:'כל השבוע · כל השעות',day:'א׳–ה׳ 07:00–17:00',night:'א׳–ה׳ 23:00–07:00 למחרת',ten:'א׳–ה׳ 10:00–22:00',weekend:'שישי 12:00 עד שבת 18:00',weekday:'א׳–ה׳ כל היממה',nightAll:'כל השבוע 23:00–07:00',family:'א׳–ה׳ 14:00–20:00',familyPlus:'א׳–ה׳ 20:00–02:00 למחרת'};
function qualifies(d,kind){let h=d.getUTCHours()+d.getUTCMinutes()/60,w=d.getUTCDay(),wd=w<=4,prev=(w+6)%7<=4;switch(kind){case 'day':return wd&&h>=7&&h<17;case 'night':return wd&&h>=23||prev&&h<7;case 'ten':return wd&&h>=10&&h<22;case 'weekend':return w===5&&h>=12||w===6&&h<18;case 'weekday':return wd;case 'nightAll':return h>=23||h<7;case 'family':return wd&&h>=14&&h<20;case 'familyPlus':return wd&&h>=20||prev&&h<2;case 'all':return true;default:return false}}
function norm(s){return String(s||'').replace(/[\uFEFF\u200e\u200f\u202a-\u202e]/g,'').trim()}
function csv(s,delim){let out=[],r=[],v='',q=false;for(let i=0;i<s.length;i++){let c=s[i];if(c==='"'){if(q&&s[i+1]==='"'){v+='"';i++}else q=!q}else if(!q&&c===delim){r.push(norm(v));v=''}else if(!q&&(c==='\n'||c==='\r')){if(c==='\r'&&s[i+1]==='\n')i++;r.push(norm(v));if(r.some(Boolean))out.push(r);r=[];v=''}else v+=c}r.push(norm(v));if(r.some(Boolean))out.push(r);if(q)throw Error('מירכאות לא סגורות בקובץ');return out}
function findHeader(raw){let rxD=/^(תאריך|date|timestamp|datetime|תאריך ושעה)$/i,rxE=/^(צריכה\/ייצור|צריכה|consumption|energy|kwh)(?:\b|[ /]|$)/i,rxT=/^(מועד תחילת הפעימה|שעת תחילת הפעימה|שעת התחלה|שעה|time|start time|interval start)$/i;for(let i=0;i<Math.min(raw.length,100);i++){let r=raw[i],d=r.findIndex(v=>rxD.test(v)),e=r.findIndex(v=>rxE.test(v)||v.includes('צריכה/ייצור')),t=r.findIndex(v=>rxT.test(v));if(d>=0&&e>=0)return {header:i,d,e,t,iec:r.includes('מועד תחילת הפעימה')&&r.some(v=>v.includes('צריכה/ייצור'))}}return null}
function readCSV(s){let sample=s.slice(0,30000),winner=null;for(let sep of [',',';','\t']){try{let trial=csv(sample.slice(0,sample.lastIndexOf('\n')+1),sep),h=findHeader(trial);if(h){winner=sep;break}}catch{}}if(!winner){winner=[',',';','\t'].sort((a,b)=>sample.split(b).length-sample.split(a).length)[0]}let raw=csv(s,winner);return {raw,guess:findHeader(raw)}}
function dateOf(s,t){s=norm(s);t=norm(t);if(t){if(!/^\d{1,2}:\d{2}(?::\d{2})?$/.test(t))return null;s+=' '+t}let m=s.match(/^(\d{1,2})[.\/-](\d{1,2})[.\/-](\d{2,4})[ T]+(\d{1,2}):(\d{2})(?::\d{2})?$/),y,mo,day,h,min;if(m){y=+m[3];if(y<100)y+=2000;mo=+m[2];day=+m[1];h=+m[4];min=+m[5]}else{m=s.match(/^(\d{4})[.\/-](\d{1,2})[.\/-](\d{1,2})[ T]+(\d{1,2}):(\d{2})(?::\d{2})?$/);if(!m)return null;y=+m[1];mo=+m[2];day=+m[3];h=+m[4];min=+m[5]}if(mo<1||mo>12||day<1||day>31||h>24||min>59||h===24&&min!==0)return null;let d=new Date(Date.UTC(y,mo-1,day));if(d.getUTCMonth()!==mo-1||d.getUTCDate()!==day)return null;return new Date(+d+(h*60+min)*60000)}
function convert(raw,m,end=false){let rows=[],bad=0,dup=0,seen=new Set(),meters=new Set(),meterCol=raw[m.header].findIndex(v=>/קוד ומספר מונה|meter id/i.test(v)),typeCol=raw[m.header].findIndex(v=>v==='סוג מונה');if(m.d===m.e||m.t>=0&&(m.t===m.d||m.t===m.e))throw Error('יש לבחור עמודות שונות לתאריך, שעה וצריכה');for(let r of raw.slice(m.header+1)){if(!r.some(Boolean))continue;if(typeCol>=0&&r[typeCol]&&r[typeCol]!=='צריכה')continue;let d=dateOf(r[m.d],m.t>=0?r[m.t]:'');let s=norm(r[m.e]),k=Number(s.replace(',','.'));if(!d||!s||!Number.isFinite(k)||k<0){bad++;continue}if(end)d=new Date(+d-900000);let meter=meterCol>=0?r[meterCol]:'',key=meter+'|'+(+d);if(meter)meters.add(meter);if(seen.has(key))dup++;seen.add(key);rows.push({d,k})}rows.sort((a,b)=>a.d-b.d);return {rows,bad,dup,meters:meters.size}}
function quality(rows){if(!rows.length)throw Error('לא נמצאו מדידות עם תאריך ושעה תקינים. בדקו את בחירת העמודות.');let hours=new Set(rows.map(r=>r.d.getUTCHours()));if(hours.size<2)throw Error('כל המדידות משויכות לאותה שעה. החישוב נעצר כדי למנוע המלצה שגויה. בחרו בעמודת מועד תחילת הפעימה.');return hours.size}
const monthKey=d=>d.getUTCFullYear()+'-'+String(d.getUTCMonth()+1).padStart(2,'0'),dateStr=d=>d.toISOString().slice(0,10),sum=rows=>rows.reduce((s,r)=>s+r.k,0);
function selectedRows(rows,period){let hi=rows.at(-1).d,start=new Date(Date.UTC(hi.getUTCFullYear(),hi.getUTCMonth()-12,1)),end=new Date(Date.UTC(hi.getUTCFullYear(),hi.getUTCMonth(),1));return period==='year'?rows.filter(r=>r.d>=start&&r.d<end):rows}

function validPercent(value){const s=String(value??'').trim(),n=Number(s);return s!==''&&Number.isFinite(n)&&n>=0&&n<=100?n:null}
function consumptionCoverage(r){if(!r.length)return {days:0,span:0,missing:0};const keys=new Set(r.map(x=>dateStr(x.d)));const first=new Date(dateStr(r[0].d)),last=new Date(dateStr(r.at(-1).d));const span=Math.round((+last-+first)/864e5)+1;return {days:keys.size,span,missing:Math.max(0,span-keys.size)}}
function retentionOffer(base,percentage){const p=validPercent(percentage);return p===null?null:base*p/100}
function compareOptions(current,alternative,offer){const items=[{name:'alternative',value:alternative}];if(current!==null)items.push({name:'current',value:current});if(offer!==null)items.push({name:'offer',value:offer});const max=Math.max(...items.map(x=>x.value));return {winner:items.filter(x=>Math.abs(x.value-max)<0.005).map(x=>x.name),gap:current===null?null:alternative-current}}
function planKey(x){return x.custom?'custom:'+x.custom.id:x.p[0]+'|'+x.p[1]}

/* Calendar-local meter timestamps are represented by UTC fields, as in the parser. */
function usageStats(rows){
 const days=new Map(),months=new Map(),weekday=Array(7).fill(0),weekdayDays=Array(7).fill(0),hourTotals=Array(24).fill(0),hourDays=Array.from({length:24},()=>new Set());
 let total=0,weekend=0;
 for(const {d,k} of rows){const day=dateStr(d),m=monthKey(d),w=d.getUTCDay(),h=d.getUTCHours();
  days.set(day,(days.get(day)||0)+k);months.set(m,(months.get(m)||0)+k);total+=k;weekday[w]+=k;hourTotals[h]+=k;hourDays[h].add(day);if(w===5||w===6)weekend+=k;
 }
 for(const day of days.keys())weekdayDays[new Date(day+'T00:00:00Z').getUTCDay()]++;
 const maxEntry=m=>[...m].reduce((best,v)=>!best||v[1]>best[1]?v:best,null);
 const hourAverage=hourTotals.map((v,i)=>hourDays[i].size?v/hourDays[i].size:null);
 const peakHour=hourAverage.reduce((best,v,i)=>v!==null&&(best===null||v>hourAverage[best])?i:best,null);
 return {total,days,months,averageDay:days.size?total/days.size:0,averageMonth:months.size?total/months.size:0,peakDay:maxEntry(days),peakMonth:maxEntry(months),weekendShare:total?weekend/total:0,weekdayAverage:weekday.map((v,i)=>weekdayDays[i]?v/weekdayDays[i]:null),weekdayDays,hourAverage,peakHour};
}
function timeMinutes(s){if(!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(s))return null;const [h,m]=s.split(':').map(Number);return h*60+m}
function validateCustomOffer(input){
 const name=String(input.name??'').trim(),provider=String(input.provider??'').trim()||'הצעה אישית',percent=validPercent(input.percent),mode=input.mode;
 const amount=(v)=>String(v??'').trim()===''?null:Number(v);
 const cap=amount(input.cap),fee=amount(input.fee)??0;
 if(!name||name.length>80||provider.length>80)throw Error('יש להזין שם מסלול תקין (עד 80 תווים).');
 if(percent===null)throw Error('יש להזין אחוז הנחה בין 0 ל־100.');
 if(!['all','days','timed'].includes(mode))throw Error('סוג הנחה לא תקין.');
 const days=mode==='all'?[0,1,2,3,4,5,6]:[...new Set(input.days||[])];
 if(!days.length||days.some(x=>!Number.isInteger(x)||x<0||x>6))throw Error('בחרו לפחות יום אחד.');
 const start=mode==='timed'?timeMinutes(input.start):0,end=mode==='timed'?timeMinutes(input.end):1440;
 if(mode==='timed'&&(start===null||end===null||start===end||start%15||end%15))throw Error('בחרו שעות שונות בקפיצות של רבע שעה.');
 if(cap!==null&&(!Number.isFinite(cap)||cap<0)||!Number.isFinite(fee)||fee<0)throw Error('תקרה ודמי תפעול חייבים להיות סכומים חיוביים או אפס.');
 const introText=String(input.introMonths??'').trim(),laterText=String(input.laterPercent??'').trim(),introMonths=introText?Number(introText):null,laterPercent=validPercent(laterText);
 if(introText||laterText){if(!Number.isInteger(introMonths)||introMonths<1||introMonths>120||laterPercent===null)throw Error('יש להזין מספר חודשי הטבה (1–120) ואחוז הנחה לאחריהם.')}
 return {name,provider,percent,mode,days,start,end,cap,fee,excludeHolidays:!!input.excludeHolidays,introMonths,laterPercent};
}
function customEligible(d,o){
 const w=d.getUTCDay(),m=d.getUTCHours()*60+d.getUTCMinutes();
 if(o.excludeHolidays&&isHolidayDate(d))return false;
 if(o.mode==='all')return true;
 if(o.mode==='days')return o.days.includes(w);
 if(o.start<o.end)return o.days.includes(w)&&m>=o.start&&m<o.end;
 return o.days.includes(w)&&m>=o.start||o.days.includes((w+6)%7)&&m<o.end;
}
function customSavings(rows,rate,o,origin=rows.reduce((min,x)=>Math.min(min,x.d.getUTCFullYear()*12+x.d.getUTCMonth()),Infinity)){
 const monthly=new Map();let eligible=0;
 for(const x of rows){const key=monthKey(x.d);if(!monthly.has(key))monthly.set(key,0);
 if(customEligible(x.d,o)){eligible+=x.k;const index=x.d.getUTCFullYear()*12+x.d.getUTCMonth()-origin,pct=o.introMonths!=null&&index>=o.introMonths?o.laterPercent:o.percent;monthly.set(key,monthly.get(key)+x.k*rate*pct/100)}}
 let gross=0;for(const amount of monthly.values())gross+=o.cap===null?amount:Math.min(amount,o.cap);
 const fee=o.fee*monthly.size;return {s:gross-fee,gross,fee,eligible};
}
function customDescription(o){
 const dayNames=['א׳','ב׳','ג׳','ד׳','ה׳','ו׳','ש׳'],clock=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
 const days=o.days.length===7?'כל השבוע':o.days.slice().sort((a,b)=>a-b).map(x=>dayNames[x]).join(', ');
 let label=o.mode==='all'?'כל השבוע · כל השעות':days+(o.mode==='days'?' · כל היממה':' · '+clock(o.start)+'–'+clock(o.end)+(o.start>o.end?' למחרת':''));
 if(o.excludeHolidays)label+=' · ללא חגים/ערב חג במודל 2024–2026';if(o.introMonths!=null)label+=' · '+o.percent+'% ב־'+o.introMonths+' חודשים ראשונים, לאחר מכן '+o.laterPercent+'%';
 if(o.cap!==null)label+=' · תקרה '+o.cap+' ₪ לחודש';if(o.fee)label+=' · עלות '+o.fee+' ₪ לחודש';return label;
}

const catalogReviewDate=tariffCatalog.reviewedAt;
const providerSources=Object.fromEntries(tariffCatalog.plans.map(p=>[p.provider,p.source]));
function planEvidence(p){return catalogRecord(p)?.evidence||'review'}
function evidenceText(p){return {published:'תעריף/חלון פורסם אצל הספק',conditional:'תנאים וזכאות לבדיקה',review:'טרם אומת מול הספק'}[planEvidence(p)]}
function availablePlan(p,gas,hot,includeReview){return (!p[5]||p[5]==='gas'&&gas||p[5]==='hot'&&hot)&&(planEvidence(p)==='published'||planEvidence(p)==='conditional'&&p[5]==='gas'&&gas||includeReview)}
function manualComparison(kwh,months,rate,current,gas,hot,includeReview,custom){
 if(!Number.isFinite(kwh)||kwh<=0||![1,2,3,6,12].includes(months)||!Number.isFinite(rate)||rate<=0)throw Error('יש להזין צריכה, תקופה ותעריף תקינים.');
 const yearly=kwh/months*12,base=yearly*rate,discount=validPercent(current),cp=validPercent(custom);
 let rows=plans.filter(p=>p[3]==='all'&&availablePlan(p,gas,hot,includeReview)).map(p=>({p,s:fixedAnnualSavings(p,base),status:planEvidence(p),url:catalogRecord(p)?.source||providerSources[p[0]]}));
 if(cp!==null)rows.push({p:['הצעה אישית','הנחה קבועה',cp,'all'],s:base*cp/100,status:'personal',url:null});
 rows.sort((a,b)=>b.s-a.s);return {yearly,base,rows,current:discount===null?null:base*discount/100};
}

/* Complete calendar days only; infer nominal resolution from within-day
   differences, never infer missing intervals as zero. */
function detailedUsage(records){
 const groups=new Map(),diffs=new Map();
 for(const r of records){const key=dateStr(r.d);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(r)}
 for(const day of groups.values()){day.sort((a,b)=>a.d-b.d);for(let j=1;j<day.length;j++){const m=(day[j].d-day[j-1].d)/60000;if([15,30,60].includes(m))diffs.set(m,(diffs.get(m)||0)+1)}}
 const step=[...diffs].sort((a,b)=>b[1]-a[1]||a[0]-b[0])[0]?.[0]??null;
 const full=new Map(),monthly=new Map(),night=[];
 for(const [key,day] of groups){if(!step)continue;const expected=1440/step;
  if(day.length!==expected||day.some((r,j)=>r.d.getUTCHours()*60+r.d.getUTCMinutes()!==j*step))continue;
  const value=sum(day);full.set(key,value);const m=key.slice(0,7);
  if(!monthly.has(m))monthly.set(m,{total:0,days:0});const x=monthly.get(m);x.total+=value;x.days++;
  for(const r of day){let hr=r.d.getUTCHours();if(hr>=2&&hr<5)night.push(r.k*60/step)}
 }
 const median=a=>{if(!a.length)return null;const b=[...a].sort((x,y)=>x-y),m=Math.floor(b.length/2);return b.length%2?b[m]:(b[m-1]+b[m])/2};
 const anomalies=[];
 for(const [key,value] of full){const d=new Date(key+'T00:00:00Z'),peer=[];
  for(let n=1;n<=8;n++){const prev=new Date(+d-n*7*864e5).toISOString().slice(0,10);if(full.has(prev))peer.push(full.get(prev))}
  if(peer.length>=4){const baseline=median(peer);if(baseline>0&&value>=baseline*1.5&&value-baseline>=5)anomalies.push({date:key,value,baseline,pct:(value/baseline-1)*100})}
 }
 const yoy=[];
 for(const [key,m] of monthly){const y=Number(key.slice(0,4)),prev=(y-1)+key.slice(4),p=monthly.get(prev),daysIn=k=>{const [yy,mm]=k.split('-').map(Number);return new Date(Date.UTC(yy,mm,0)).getUTCDate()};
  if(m.days===daysIn(key)&&p&&p.days===daysIn(prev)&&p.total>0)yoy.push({month:key,total:m.total,previous:p.total,pct:(m.total/p.total-1)*100})
 }
 const seasons=new Map();for(const [key,value] of full){const month=+key.slice(5,7),s=[12,1,2].includes(month)?'winter':[3,4,5].includes(month)?'spring':[6,7,8].includes(month)?'summer':'autumn';const x=seasons.get(s)||{total:0,days:0};x.total+=value;x.days++;seasons.set(s,x)}
 return {step,observedDays:groups.size,fullDays:full.size,anomalies:anomalies.sort((a,b)=>b.pct-a.pct).slice(0,10),yoy:yoy.sort((a,b)=>a.month.localeCompare(b.month)),nightKw:night.length?median(night):null,nightIntervals:night.length,seasons:[...seasons].map(([key,x])=>({key,days:x.days,average:x.total/x.days}))};
}
function shiftScenario({total,eligible,rate,percent,shift,bestFixed}){
 if(![total,eligible,rate,percent,shift,bestFixed].every(Number.isFinite)||total<=0||eligible<0||eligible>total||rate<=0||percent<=0||percent>100||shift<0||bestFixed<0)throw Error('Invalid scenario');
 const moved=Math.min(shift,total-eligible),before=eligible*rate*percent/100,after=(eligible+moved)*rate*percent/100;
 return {moved,before,after,additional:after-before,needed:Math.max(0,bestFixed/(rate*percent/100)-eligible),possible:bestFixed<=total*rate*percent/100};
}

/* Civil-date approximation; not a supplier settlement calendar. */
const holidayYears=new Set([2024,2025,2026]);
const holidayDates=new Set(Object.entries({
 2024:'04-22 04-23 04-28 04-29 05-13 05-14 06-11 06-12 10-02 10-03 10-04 10-11 10-12 10-16 10-17 10-23 10-24',
 2025:'04-12 04-13 04-18 04-19 04-30 05-01 06-01 06-02 09-22 09-23 09-24 10-01 10-02 10-06 10-07 10-13 10-14',
 2026:'04-01 04-02 04-07 04-08 04-21 04-22 05-21 05-22 09-11 09-12 09-13 09-20 09-21 09-25 09-26 10-02 10-03'
}).flatMap(([y,days])=>days.split(' ').map(d=>y+'-'+d)));
function holidayCoverage(records){return records.every(x=>holidayYears.has(x.d.getUTCFullYear()))}
function isHolidayDate(d){return holidayDates.has(dateStr(d))}
function planHolidayPolicy(p){return catalogRecord(p)?.holidayPolicy||'unspecified'}
function planEligible(d,p){return qualifies(d,p[3])&&!(planHolidayPolicy(p)==='exclude-civil-date'&&isHolidayDate(d))}
function reportCSV(data,rate,isDemo){
 const safe=v=>{if(v===null||v===undefined)return '""';if(typeof v==='number')return String(v);let s=String(v);if(/^[\s\uFEFF]*[=+\-@]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};
 const lines=[['WattFit — אומדן השוואת מסלולים',isDemo?'נתוני דוגמה':'נתוני מונה'],['תחילת תקופה',dateStr(data.r[0].d),'סוף תקופה',dateStr(data.r.at(-1).d)],['צריכה בקוט״ש',data.total,'תעריף כולל מע״מ',rate],['עלות צריכה לפני הנחה',data.base,'חיסכון במסלול קיים',data.known?data.current:null],['סקירת מקורות',catalogReviewDate],['הערות','אומדן לפי מדידות היסטוריות ותעריף אחיד; לא חשבונית. יש לאמת תנאי ספק.'],[],['ספק','מסלול','הנחה מפורסמת / התחלתית','חיסכון נטו משוער בש״ח','הנחה אפקטיבית באחוזים','הפרש מול קיים','תנאים','מקור']];
 for(const x of data.results)lines.push([x.p[0],x.p[1],x.p[2],Math.round(x.s*100)/100,Math.round(x.s/data.base*10000)/100,data.known?Math.round((x.s-data.current)*100)/100:null,x.custom?customDescription(x.custom):x.y?'צבירה משוערת':desc[x.p[3]]+(planHolidayPolicy(x.p)==='exclude-civil-date'?' · חגים לפי מודל 2024–2026':''),x.custom?'הצעה אישית':x.p[4]]);
 return '\uFEFF'+lines.map(row=>row.map(safe).join(',')).join('\r\n');
}

function fixedAnnualSavings(p,base){return base*p[2]/100-12*(catalogRecord(p)?.monthlyFee||0)}
function catalogSavings(records,rate,p){
 const record=catalogRecord(p),fee=record?.monthlyFee||0,cap=record?.monthlyCap??null,months=new Map();let eligible=0;
 for(const x of records){const key=monthKey(x.d);if(!months.has(key))months.set(key,0);if(planEligible(x.d,p)){eligible+=x.k;months.set(key,months.get(key)+x.k*rate*p[2]/100)}}
 let gross=0;for(const x of months.values())gross+=cap===null?x:Math.min(cap,x);
 return {s:gross-fee*months.size,gross,fee:fee*months.size,eligible};
}
function billCheck({consumptionCharge,actualDiscount,expectedPercent,eligibleCharge,monthlyFee=0}){
 if(![consumptionCharge,actualDiscount,expectedPercent,eligibleCharge,monthlyFee].every(Number.isFinite)||consumptionCharge<=0||actualDiscount<0||expectedPercent<0||expectedPercent>100||eligibleCharge<0||eligibleCharge>consumptionCharge||monthlyFee<0)throw Error('בדקו שהסכומים תקינים ובאותו בסיס מע״מ.');
 const expected=eligibleCharge*expectedPercent/100;
 return {expected,actualDiscount,effective:actualDiscount/consumptionCharge*100,difference:expected-actualDiscount,net:actualDiscount-monthlyFee};
}
function applianceCost({watts,hours,days,rate,discount=0}){
 if(![watts,hours,days,rate,discount].every(Number.isFinite)||watts<=0||hours<0||hours>24||days<1||days>366||rate<=0||discount<0||discount>100)throw Error('ערכי הספק, שעות, ימים ותעריף אינם תקינים.');
 const kwh=watts/1000*hours*days,base=kwh*rate;return {kwh,base,cost:base*(1-discount/100),saving:base*discount/100};
}
function monthlyForecast(records,target,rate){
 const [y,m]=String(target).split('-').map(Number);if(!/^\d{4}-\d{2}$/.test(target)||m<1||m>12||!Number.isFinite(rate)||rate<=0)throw Error('חודש או תעריף לא תקין.');
 const last=records.length?records.reduce((a,x)=>x.d>a?x.d:a,records[0].d):null;
 if(!last||target<=monthKey(last))return null;
 const groups=new Map();for(const r of records){const k=monthKey(r.d);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r)}
 const matching=[...groups].filter(([k])=>+k.slice(5)===m).filter(([k,r])=>{const u=detailedUsage(r),[yy,mm]=k.split('-').map(Number);return u.fullDays===new Date(Date.UTC(yy,mm,0)).getUTCDate()});
 if(!matching.length)return null;
 const values=matching.map(([k,r])=>({month:k,kwh:sum(r)})),avg=values.reduce((s,x)=>s+x.kwh,0)/values.length;
 return {kwh:avg,cost:avg*rate,source:values,min:Math.min(...values.map(x=>x.kwh)),max:Math.max(...values.map(x=>x.kwh))};
}


/* Calendar-month grouping is additive: keep monthly caps, fees and introductory
   offer age intact. Coverage describes observed data, not future confidence. */
const SEASONS=[
 {key:'winter',months:[12,1,2]},
 {key:'spring',months:[3,4,5]},
 {key:'summer',months:[6,7,8]},
 {key:'autumn',months:[9,10,11]}
];
function seasonKey(d){return SEASONS.find(s=>s.months.includes(d.getUTCMonth()+1)).key}
function yellowSavings(records,rate,value){
 const months=new Map();
 for(const x of records){const k=monthKey(x.d);months.set(k,(months.get(k)||0)+x.k)}
 return [...months.values()].reduce((s,k)=>s+Math.min(tariffCatalog.points.monthlyCap,k*rate*tariffCatalog.points.percent/100)*value,0)-months.size*tariffCatalog.points.monthlyFee;
}
function seasonalComparison(records,rate,candidates,overallKey,yellowValue=0,bounds=null){
 if(!records.length)return [];
 const origin=records.reduce((min,x)=>Math.min(min,x.d.getUTCFullYear()*12+x.d.getUTCMonth()),Infinity);
 const last=records.reduce((max,x)=>Math.max(max,x.d.getUTCFullYear()*12+x.d.getUTCMonth()),-Infinity);
 const firstMonth=bounds?.first??origin,lastMonth=bounds?.last??last;
 const buckets=new Map(SEASONS.map(s=>[s.key,{key:s.key,records:[],expectedDays:0,monthTypes:new Set()}]));
 for(let m=firstMonth;m<=lastMonth;m++){
  const date=new Date(Date.UTC(Math.floor(m/12),m%12,1)),bucket=buckets.get(seasonKey(date));
  bucket.expectedDays+=new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+1,0)).getUTCDate();
  bucket.monthTypes.add(date.getUTCMonth()+1);
 }
 for(const r of records)buckets.get(seasonKey(r.d)).records.push(r);
 return [...buckets.values()].map(b=>{
  const r=b.records,usage=detailedUsage(r),total=sum(r);
  const covered=usage.fullDays,complete=b.monthTypes.size===3&&b.expectedDays>0&&covered===b.expectedDays;
  const ranked=r.length?candidates.map(x=>({key:planKey(x),p:x.p,s:x.custom?customSavings(r,rate,x.custom,origin).s:x.y?yellowSavings(r,rate,yellowValue):catalogSavings(r,rate,x.p).s})).sort((a,b)=>b.s-a.s):[];
  const best=total>0?(ranked[0]||null):null,overall=ranked.find(x=>x.key===overallKey)||null;
  const winners=best?ranked.filter(x=>Math.abs(x.s-best.s)<0.005):[];
  return {key:b.key,expectedDays:b.expectedDays,covered,observedDays:usage.observedDays,months:b.monthTypes.size,complete,total,average:usage.seasons[0]?.average??null,ranked,best,overall,winners,gap:best&&overall?Math.max(0,best.s-overall.s):null};
 });
}

/* Position-aware PDF text candidates, never infer amounts from account IDs or totals. */
function pdfTextLines(items){
 const rows=[];
 for(const x of items){if(!x||typeof x.str!=='string'||!x.str.trim()||!Array.isArray(x.transform))continue;
  const y=x.transform[5],left=x.transform[4];if(!Number.isFinite(y)||!Number.isFinite(left))continue;
  let r=rows.find(r=>Math.abs(r.y-y)<=2.5);if(!r){r={y,items:[]};rows.push(r)}r.items.push({text:x.str.replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,'').trim(),x:left});
 }
 return rows.sort((a,b)=>b.y-a.y).map(r=>({y:r.y,items:r.items.sort((a,b)=>a.x-b.x),text:r.items.map(i=>i.text).join(' '),rtl:[...r.items].reverse().map(i=>i.text).join(' ')}));
}
function pdfNumericToken(s){
 s=String(s).replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069₪$]/g,'').trim().replace(/\s/g,'');
 if(!/^-?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?-?$/.test(s)||s.startsWith('-')&&s.endsWith('-'))return null;
 const neg=s.endsWith('-');if(neg)s=s.slice(0,-1);
 const n=Number(s.replace(/,/g,''));return Number.isFinite(n)?(neg?-n:n):null;
}
function pdfBillHints(pages){
 const candidates={kwh:[],charge:[],discount:[],days:[]};
 const add=(key,value,page,reason)=>{if(Number.isFinite(value)&&value>=0&&!candidates[key].some(v=>v.value===value))candidates[key].push({value,page,reason})};
 const patterns={kwh:/(?:צריכה\s+בקוט[״"”']?ש|consumption\s*\(?kwh\)?)/i,charge:/(?:חיוב\s+בגין\s+צריכת\s+חשמל|usage\s+charge|consumption\s+charge)/i,discount:/(?:^|\s)(?:הנחה|discount)(?:\s|$)/i,days:/(?:חשבון\s+לתקופה|billing\s+days)/i};
 // Bidi PDF text can split words or join numbers to a label. Test both directions
 // and accept a Hebrew fallback only when all label words appear in the same local region.
 const label=(key,t)=>{
  const clean=t.replace(/[-\d,.₪$]+/g,' ').replace(/\s+/g,' ').trim();
  if(patterns[key].test(clean))return true;
  if(key==='charge')return ['חיוב','בגין','צריכת','חשמל'].every(w=>clean.includes(w));
  if(key==='days')return ['חשבון','לתקופה','ימים'].every(w=>clean.includes(w));
  if(key==='kwh')return /צריכה/.test(clean)&&/בקוט[״"”']?ש/.test(clean);
  return false;
 };
 const amounts=items=>{
  const values=[];for(const i of items){const exact=pdfNumericToken(i.text);if(exact!==null){values.push(exact);continue}
   if(!/[\u0590-\u05ff]/.test(i.text)||/[\/:%]/.test(i.text))continue;
   const parts=i.text.match(/-?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?-?/g)||[];
   if(parts.length===1){const n=pdfNumericToken(parts[0]);if(n!==null)values.push(n)}
  }return values;
 };
 for(let p=0;p<pages.length;p++){
  const lines=pages[p];
  for(let j=0;j<lines.length;j++){
   const line=lines[j],both=line.text+' '+(line.rtl||'');
   // Whole rows with multiple amounts are ambiguous. A recognizable right-side
   // billing summary may be separated from unrelated left-side account metadata.
   const groups=[line.items];
   for(const items of groups){
    const text=items.map(i=>i.text).join(' '),rtl=[...items].reverse().map(i=>i.text).join(' '),values=amounts(items);
    if(values.length!==1)continue;
    for(const key of Object.keys(patterns)){
     if(!label(key,text)&&!label(key,rtl))continue;
     if(key==='discount'&&/(?:לפני|אחרי|סה[״"”']?כ|שיעור|percent|before|after|total)/i.test(text))continue;
     // Never use a one-number split right-hand region for a consumption table or days.
     if(items!==line.items&&key!=='charge'&&key!=='discount')continue;
     const n=key==='discount'?Math.abs(values[0]):values[0];if(key==='days'&&(!Number.isInteger(n)||n<1||n>366))continue;
     if((key==='kwh'||key==='charge')&&n<=0)continue;add(key,n,p+1,'כותרת וסכום באותה שורה');
    }
   }
   const meterHeader=label('kwh',both)&&(/נוכחית/.test(both)&&/קודמת/.test(both)||/current\s+reading/i.test(both)&&/previous\s+reading/i.test(both));
   if(meterHeader){
    let header=line.items.find(i=>patterns.kwh.test(i.text));
    if(!header){const a=line.items.find(i=>/צריכה/.test(i.text)),b=line.items.find(i=>/בקוט[״"”']?ש/.test(i.text));if(a&&b&&Math.abs(a.x-b.x)<65)header={x:(a.x+b.x)/2}}
    if(!header)continue;
    for(const next of lines.slice(j+1,j+4)){
     const near=next.items.map(i=>({value:pdfNumericToken(i.text),distance:Math.abs(i.x-header.x)})).filter(i=>i.value!==null&&i.value>0&&i.distance<=45).sort((a,b)=>a.distance-b.distance);
     if(near.length===1||(near.length>1&&near[0].distance+15<near[1].distance)){add('kwh',near[0].value,p+1,'עמודת צריכה בטבלת קריאת מונה');break}
    }
   }
  }
 }
 return Object.fromEntries(Object.entries(candidates).map(([key,values])=>[key,values.length===1?values[0]:null]));
}
