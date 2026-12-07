
function drawForecast(){
 const d=window.wattResults;if(!d||!rows.length)return;
 const last=rows.at(-1).d,target=monthKey(new Date(Date.UTC(last.getUTCFullYear(),last.getUTCMonth()+1,1)));
 const x=monthlyForecast(rows,target,d.base/d.total),root=$('forecastResult');root.replaceChildren();
 if(!x){$('forecastNote').textContent='אין חודש מקביל מלא בקובץ לצורך אומדן '+target+'. לא נבנתה תחזית מנתונים חלקיים.';return}
 usageMetric(root,'חודש '+target,fmt(x.kwh)+' קוט״ש');usageMetric(root,'עלות לפני הנחה',money(x.cost));usageMetric(root,'טווח היסטורי',fmt(x.min)+'–'+fmt(x.max)+' קוט״ש');
 $('forecastNote').textContent='מבוסס על '+x.source.map(s=>s.month).join(', ')+'. אומדן עונתי פשוט, ללא תחזית מזג אוויר, שינוי הרגלים, תשלומים קבועים או הנחה. הטווח אינו רווח סמך.';
}
(function(){
 const val=id=>Number($(id).value);
 $('billAuditForm').onsubmit=ev=>{ev.preventDefault();try{const charge=val('auditCharge'),x=billCheck({consumptionCharge:charge,actualDiscount:val('auditDiscount'),expectedPercent:val('auditPercent'),eligibleCharge:$('auditEligible').value.trim()===''?charge:val('auditEligible'),monthlyFee:val('auditFee')});$('auditResult').textContent='הנחה צפויה: '+money(x.expected)+' · התקבלה: '+money(x.actualDiscount)+' · הפרש: '+x.difference.toFixed(2)+' ₪ · שיעור אפקטיבי: '+x.effective.toFixed(2)+'% · חיסכון נטו: '+money(x.net)}catch(err){$('auditResult').textContent=err.message}};
 $('applianceForm').onsubmit=ev=>{ev.preventDefault();try{const x=applianceCost({watts:val('applianceWatts'),hours:val('applianceHours'),days:val('applianceDays'),rate:val('applianceRate'),discount:val('applianceDiscount')});$('applianceResult').textContent=x.kwh.toFixed(2)+' קוט״ש · עלות ללא הנחה: '+x.base.toFixed(2)+' ₪ · לאחר הנחה: '+x.cost.toFixed(2)+' ₪ · חיסכון: '+x.saving.toFixed(2)+' ₪'}catch(err){$('applianceResult').textContent=err.message}};
})();
