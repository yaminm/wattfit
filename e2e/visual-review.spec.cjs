const {test,expect}=require('@playwright/test');
test('visual review captures public synthetic screens and checks horizontal overflow',async({page},testInfo)=>{
 test.setTimeout(60000);
 const desktop=testInfo.project.name==='desktop';
 const capture=async(name,selector)=>{
  const locator=page.locator(selector);
  await locator.evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));
  await page.evaluate(()=>document.fonts.ready);
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name).toBeTruthy();
  const image=await page.screenshot({type:'jpeg',quality:28,scale:'css',animations:'disabled'});
  await testInfo.attach(name,{body:image,contentType:'image/jpeg'});
  if(process.env.WATTFIT_VISUAL_REVIEW==='1'){
   const base64=image.toString('base64');
   for(let j=0;j<base64.length;j+=8000)console.log('VISUAL_REVIEW '+testInfo.project.name+' '+name+' '+(j/8000)+' '+base64.slice(j,j+8000));
  }
 };
 await page.goto('/');
 await capture('home','#intro');
 await page.locator('[data-intake="manualEntry"]').click();
 await capture('manual','#intakeStudio');
 await page.locator('[data-intake="pdfEntry"]').click();
 await capture('pdf','#intakeStudio');
 await page.locator('[data-intake="upload"]').click();
 await page.locator('#guide>summary').click();
 await capture('guide','#guide');
 await page.locator('#guide>summary').click();
 await page.locator('#homeDemo').click();
 await capture('report','#output');
 await page.locator('#openRanking').click();
 await capture('compare','.result-tabs');
 await page.locator('[data-panel="retentionPanel"]').click();
 await capture('retention','.result-tabs');
 await page.locator('[data-panel="usagePanel"]').click();
 await capture('usage','.result-tabs');
 await page.locator('.headnav a[href="#householdTools"]').click();
 await capture('tools','#householdTools');
});
