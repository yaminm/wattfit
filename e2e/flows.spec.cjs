const {test,expect}=require('@playwright/test');
test('guide does not shift and manual comparison works',async({page})=>{
 await page.goto('/');
 await page.locator('#guide>summary').click();
 const first=await page.locator('#guideSlides').boundingBox();
 const nav=await page.locator('#guideNext').boundingBox();
 for(let i=0;i<4;i++){
  await page.locator('#guideNext').click();
  const box=await page.locator('#guideSlides').boundingBox(), next=await page.locator('#guideNext').boundingBox();
  expect(Math.abs(box.height-first.height)).toBeLessThan(2);
  expect(Math.abs(next.x-nav.x)).toBeLessThan(2);
 }
 await page.locator('#guide>summary').click();
 await page.locator('[data-intake="manualEntry"]').click();
 await page.locator('#manualKwh').fill('900');
 await page.locator('#manualCustom').fill('8');
 await page.locator('#manualForm button[type=submit]').click();
 await expect(page.locator('#manualHeadline')).toContainText('5,400');
 await expect(page.locator('#manualRows tr').first()).toContainText('הצעה אישית');
});
test('synthetic meter CSV, usage and personal offer lifecycle',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/');
 let csv='קוד ומספר מונה,סוג מונה,תאריך,מועד תחילת הפעימה,צריכה/ייצור בקוט״ש\n';
 for(let d=1;d<=7;d++)for(let h=0;h<24;h++)for(let m=0;m<60;m+=15)csv+='DEMO,צריכה,'+String(d).padStart(2,'0')+'/12/2026,'+String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+',0.25\n';
 await page.locator('#file').setInputFiles({name:'synthetic.csv',mimeType:'text/csv',buffer:Buffer.from(csv)});
 await expect(page.locator('#output')).toBeVisible();
 await expect(page.locator('#total')).toContainText('168');
 await page.locator('[data-panel="usagePanel"]').click();
 await expect(page.locator('#coverageAdvanced')).toContainText('7 מתוך 7');
 await expect(page.locator('#shiftResult')).toContainText('תוספת');
 await page.locator('[data-panel="compare"]').click();
 await page.locator('#openOffer').click();
 await page.locator('#offerName').fill('Synthetic special');
 await page.locator('#offerPercent').fill('30');
 await page.locator('#offerSubmit').click();
 await expect(page.locator('#bestName')).toContainText('Synthetic special');
 await page.locator('#customOfferList').getByRole('button',{name:'הסרה'}).click();
 await expect(page.locator('#bestName')).not.toContainText('Synthetic special');
 await page.locator('#newCheck').click();
 await expect(page.locator('#output')).toBeHidden();
 expect(errors).toEqual([]);
});