
// Deferred feature: only explicit loopback development sessions may enable PDF.
const PDF_INTAKE_ENABLED=['localhost','127.0.0.1','[::1]'].includes(location.hostname)&&new URLSearchParams(location.search).get('devPdf')==='1';
(function(){
 if(!PDF_INTAKE_ENABLED)return;
 let generation=0;
 const keys=['Kwh','Days','Charge','Discount'];
 const clear=()=>{generation++;$('billPdf').value='';$('pdfFileName').textContent='PDF עם טקסט, עד 10MB';$('pdfStatus').textContent='';$('pdfConfirm').hidden=true;$('pdfConfirmed').checked=false;for(const k of keys){$('pdf'+k).value='';$('pdf'+k+'Hint').textContent=''}sync()};
 function sync(){const ok=$('pdfConfirmed').checked;const k=Number($('pdfKwh').value),days=Number($('pdfDays').value),charge=Number($('pdfCharge').value),discount=Number($('pdfDiscount').value);$('pdfUseCompare').disabled=!(ok&&k>0&&days>0&&days<=366);$('pdfUseAudit').disabled=!(ok&&charge>0&&$('pdfDiscount').value.trim()!==''&&discount>=0)}
 $('pdfPick').onclick=()=>$('billPdf').click();$('pdfClear').onclick=clear;$('pdfConfirmed').onchange=sync;
 for(const k of keys)$('pdf'+k).oninput=()=>{$('pdfConfirmed').checked=false;sync()};
 $('billPdf').onchange=async()=>{
  const file=$('billPdf').files[0],run=++generation;$('pdfFileName').textContent=file?file.name:'PDF עם טקסט, עד 10MB';
  $('pdfConfirm').hidden=true;$('pdfConfirmed').checked=false;for(const k of keys){$('pdf'+k).value='';$('pdf'+k+'Hint').textContent=''}sync();if(!file)return;
  if(file.size>10*1024*1024){$('pdfStatus').textContent='הקובץ גדול מ־10MB.';return}
  $('pdfStatus').textContent='קורא את החשבונית במכשיר…';let task;
  try{
   const lib=await import('/assets/vendor/pdfjs/build/pdf.mjs');
   lib.GlobalWorkerOptions.workerSrc='/assets/vendor/pdfjs/build/pdf.worker.mjs';
   task=lib.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,disableFontFace:true,useSystemFonts:false,useWasm:false,cMapUrl:'/assets/vendor/pdfjs/cmaps/',cMapPacked:true,standardFontDataUrl:'/assets/vendor/pdfjs/standard_fonts/'});
   const pdf=await task.promise;if(pdf.numPages>20)throw Error('ניתן לקרוא עד 20 עמודים.');
   const pages=[];for(let p=1;p<=pdf.numPages;p++){const page=await pdf.getPage(p),content=await page.getTextContent();pages.push(pdfTextLines(content.items))}
   if(run!==generation)return;
   const hints=pdfBillHints(pages);
   for(const k of keys){const v=hints[k.toLowerCase()];if(v){$('pdf'+k).value=v.value;$('pdf'+k+'Hint').textContent='מועמד שזוהה בעמוד '+v.page+' — '+v.reason}else $('pdf'+k+'Hint').textContent='לא זוהה ערך חד־משמעי; הזינו ידנית.'}
   $('pdfStatus').textContent=pages.some(p=>p.length)?'הטקסט נקרא. אשרו או תקנו את הערכים.':'לא נמצאה שכבת טקסט. אפשר להזין את הערכים ידנית.';
   $('pdfConfirm').hidden=false;sync();
  }catch(err){if(run===generation){$('pdfStatus').textContent='לא הצלחנו לקרוא את ה־PDF. אפשר להזין את הנתונים ידנית.';$('pdfConfirm').hidden=false;sync()}}finally{if(task)try{await task.destroy()}catch{}}
 };
 $('pdfUseCompare').onclick=()=>{if($('pdfUseCompare').disabled)return;const k=Number($('pdfKwh').value),days=Number($('pdfDays').value);$('manualKwh').value=k/days*365/12;$('manualMonths').value='1';$('manualResult').hidden=true;window.selectIntake('manualEntry');$('manualEntry').scrollIntoView({block:'start'});$('manualKwh').focus();$('manualKwh').setAttribute('aria-description','צריכה חודשית מנורמלת לפי ימי החשבון; התוצאה השנתית מניחה קצב יומי קבוע.');$('manualKwh').dispatchEvent(new Event('input',{bubbles:true}));$('pdfStatus').textContent='הועברה צריכה חודשית מנורמלת לפי מספר ימי החשבון. בדקו את התעריף ולחצו להשוואה.'};
 $('pdfUseAudit').onclick=()=>{if($('pdfUseAudit').disabled)return;$('auditCharge').value=$('pdfCharge').value;$('auditDiscount').value=$('pdfDiscount').value;$('auditResult').textContent='ערכים שהועברו מהחשבונית. הזינו אחוז הנחה מובטח ועלות זכאית אם המסלול שעתי.';$('householdTools').open=true;$('householdTools').scrollIntoView({block:'start'});$('auditPercent').focus()};
 const reset=$('reset'),prior=reset.onclick;reset.onclick=()=>{prior();clear()};
 sync();
})();
