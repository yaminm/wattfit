const {test,expect}=require('@playwright/test');
test('home estimator changes with consumption and demo opens workspace',async({page})=>{
 await page.goto('/');
 await expect(page.locator('#homeSaving')).toContainText('₪');
 const before=await page.locator('#homeSaving').textContent();
 await page.locator('#homeConsumption').fill('1200');
 await expect(page.locator('#homeSaving')).not.toHaveText(before);
 await page.locator('[data-open-details="manualEntry"]').click();
 await expect(page.locator('#manualEntry')).toHaveAttribute('open','');
 await page.locator('#homeDemo').click();
 await expect(page.locator('#output')).toBeVisible();
 await expect(page.locator('#intro')).toBeHidden();
 await page.locator('#newCheck').click();
 await expect(page.locator('#intro')).toBeVisible();
});

test('home estimate transfers into manual comparison and result snapshot uses actual demo data',async({page})=>{
 await page.goto('/');
 await page.locator('#homeConsumption').fill('1200');
 await page.locator('#homeUseEstimate').click();
 await expect(page.locator('#manualKwh')).toHaveValue('1200');
 await expect(page.locator('#manualMonths')).toHaveValue('1');
 await expect(page.locator('#manualResult')).toBeVisible();
 await page.locator('#homeDemo').click();
 await expect(page.locator('#overviewChart .overview-column')).toHaveCount(24);
 await expect(page.locator('#overviewRank .snapshot-plan')).toHaveCount(3);
 await expect(page.locator('#overviewInsight')).toContainText('קוט״ש');
 await page.locator('#openUsage').click();
 await expect(page.locator('#usagePanel')).toBeVisible();
 await page.locator('#openRanking').click();
 await expect(page.locator('#compare')).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
});

test('local typography and illustrated entry fit the viewport',async({page})=>{
 await page.goto('/');
 await page.evaluate(()=>document.fonts.ready);
 expect(await page.evaluate(()=>[...document.fonts].some(f=>f.family.includes('Heebo')&&f.status==='loaded'))).toBeTruthy();
 await expect(page.locator('.home-art svg')).toBeVisible();
 await expect(page.locator('.entry-choices .entry-icon:visible')).toHaveCount(2);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
 await page.locator('#homeDemo').click();
 await expect(page.locator('#overviewChart .overview-column')).toHaveCount(24);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
});

test('Sunlight shared components cover input, guide, workspace and analytics',async({page})=>{
 await page.goto('/');
 await expect(page.locator('[data-intake="pdfEntry"]')).toBeHidden();
 await expect(page.locator('#upload')).toBeVisible();
 await page.locator('#guide>summary').click();
 await expect(page.locator('#guideNext')).toBeVisible();
 await page.locator('#guideNext').click();
 await expect(page.locator('.gslide:visible')).toHaveCount(1);
 await expect(page.locator('#stepCount')).toHaveText('שלב 2 מתוך 5');
 await page.locator('#guide>summary').click();
 await page.locator('#homeDemo').click();
 await expect(page.locator('#reportSettings')).not.toHaveAttribute('open','');
 await page.locator('#reportSettings>summary').click();
 await expect(page.locator('#prefs')).toBeVisible();
 await page.locator('#closeSettings').click();
 await expect(page.locator('#output .recommend')).toHaveCSS('background-color','rgb(255, 250, 233)');
 await page.locator('#openUsage').click();
 await expect(page.locator('#usagePanel .chart-section')).toHaveCount(11);
 await expect(page.locator('#heat .heatrow span')).toHaveCount(168);
 await expect(page.locator('.heat-legend')).toBeVisible();
 await page.locator('#openRanking').click();
 await page.locator('#openOffer').click();
 await expect(page.locator('#offerName')).toBeVisible();
 await page.locator('[data-panel="retentionPanel"]').click();
 await expect(page.locator('#retention')).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
});

test('expanded report layout shows original illustration, real net figures and large navigation',async({page})=>{
 await page.goto('/');
 await page.locator('#homeDemo').click();
 await expect(page.locator('#reportMode')).toHaveText('נתוני דוגמה');
 await expect(page.locator('#reportBefore')).toContainText('₪');
 await expect(page.locator('#reportAfter')).toContainText('₪');
 await expect(page.locator('.report-drawing svg')).toBeVisible();
 await expect(page.locator('.workspace')).toHaveCSS('display','flex');
 await expect(page.locator('.result-tabs button')).toHaveCount(3);
 await page.locator('[data-panel="usagePanel"]').click();
 await expect(page.locator('.analysis-intro')).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
});

test('public intake is one aligned surface with two exclusive routes',async({page})=>{
 await page.goto('/');
 await expect(page.locator('#upload')).toBeVisible();
 await expect(page.locator('#manualEntry')).toBeHidden();
 await page.locator('[data-intake="manualEntry"]').click();
 await expect(page.locator('#manualForm')).toBeVisible();
 await expect(page.locator('#upload')).toBeHidden();
 await expect(page.locator('[data-help="manualEntry"]')).toBeVisible();
 const form=await page.locator('#manualForm').boundingBox(),panel=await page.locator('.intake-main').boundingBox();
 expect(Math.abs(form.width-panel.width)).toBeLessThan(3);
 await page.locator('[data-intake="upload"]').click();
 await expect(page.locator('#upload')).toBeVisible();
 await expect(page.locator('#manualEntry')).toBeHidden();
 await expect(page.locator('[data-help="pdfEntry"]')).toBeHidden();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
 await page.goto('/#manualEntry');
 await expect(page.locator('#manualForm')).toBeVisible();
});

test('report tab switches retain the navigation viewport position',async({page})=>{
 await page.goto('/#demo-report');
 await expect(page.locator('#output')).toBeVisible();
 await page.evaluate(()=>document.fonts.ready);
 const nav=page.locator('.result-tabs');
 for(const id of ['usagePanel','retentionPanel','compare','usagePanel','compare']){
  await nav.evaluate(el=>window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-90,behavior:'instant'}));
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  const before=(await nav.boundingBox()).y;
  await page.locator('[data-panel="'+id+'"]').click();
  await expect(page.locator('#'+id)).toBeVisible();
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  const after=(await nav.boundingBox()).y;
  expect(Math.abs(after-before)).toBeLessThan(16);
  expect(after).toBeGreaterThanOrEqual(0);
 }
 for(const [button,panel] of [['#openUsage','usagePanel'],['#openRanking','compare']]){
  await page.locator(button).click();
  await expect(page.locator('#'+panel)).toBeVisible();
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  expect(Math.abs((await nav.boundingBox()).y-16)).toBeLessThan(3);
 }
});

test('report starts with results, optional settings remain accessible after validation errors',async({page})=>{
 await page.goto('/#demo-report');
 await expect(page.locator('#output')).toBeVisible();
 await expect(page.locator('#prefs')).toBeHidden();
 const rec=page.locator('.recommend'),settings=page.locator('#reportSettings');
 expect((await rec.boundingBox()).y<(await settings.boundingBox()).y).toBeTruthy();
 await page.locator('#editCurrentPlan').click();
 await expect(page.locator('#currentPlan')).toBeFocused();
 await page.locator('#currentPlan').selectOption('none');
 await expect(page.locator('#extra')).not.toHaveText('—');
 await settings.locator('.advanced>summary').click();
 await page.locator('#rate').fill('0');
 await page.locator('#rate').dispatchEvent('change');
 await expect(page.locator('#prefsError')).toBeVisible();
 await expect(rec).toBeHidden();
 await expect(page.locator('#rate')).toBeVisible();
 await page.locator('#rate').fill('0.6352');
 await page.locator('#rate').dispatchEvent('change');
 await expect(rec).toBeVisible();
 await expect(page.locator('#prefsError')).toBeHidden();
 await page.locator('#closeSettings').click();
 await expect(page.locator('#prefs')).toBeHidden();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
});

test('editorial review: tutorial shows one compact step, consumption navigation and tool links work',async({page})=>{
 await page.goto('/#guide');
 await page.evaluate(()=>document.fonts.ready);
 await expect(page.locator('.gslide:visible')).toHaveCount(1);
 const current=page.locator('.gslide:visible');
 expect(Math.abs((await current.boundingBox()).height-(await page.locator('#guideSlides').boundingBox()).height)).toBeLessThan(3);
 for(let step=1;step<=5;step++){await page.locator('#guideDots button').nth(step-1).click();await expect(page.locator('.gslide:visible')).toHaveCount(1);await expect(page.locator('#stepCount')).toHaveText('שלב '+step+' מתוך 5')}
 await page.locator('#guideNext').click();
 await expect(page.locator('#guide')).not.toHaveAttribute('open','');
 await page.locator('#homeDemo').click();
 await page.locator('#openUsage').click();
 await expect(page.locator('.analysis-intro a')).toHaveCount(5);
 await page.locator('.analysis-intro a[href="#usageSimulation"]').click();
 await expect(page.locator('#usageSimulation')).toBeInViewport();
 await page.locator('.headnav a[href="#householdTools"]').click();
 await expect(page.locator('#householdTools')).toHaveAttribute('open','');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
});

test('meter file acquisition is adjacent to upload and supports no-file paths',async({page})=>{
 await page.goto('/#upload');
 const shortcut=page.locator('#getMeterFile');
 await expect(shortcut).toBeVisible();
 await expect(page.locator('#quickIEC')).toHaveAttribute('href','https://www.iec.co.il/consumption-info-menu/remote-reading-info');
 await expect(page.locator('#quickIEC')).toHaveAttribute('target','_blank');
 const upload=await page.locator('#dropzone').boundingBox(), help=await shortcut.boundingBox();
 expect(help.y+help.height).toBeLessThan(upload.y);
 const explanation=page.locator('#meterExplanation');
 await expect(explanation).toBeVisible();
 await expect(explanation).toContainText('מתי צרכתם');
 await expect(explanation).toContainText('רבע שעה');
 await expect(explanation).toContainText('הקובץ נשאר במכשיר שלכם');
 expect(await page.evaluate(()=>document.querySelector('#meterExplanation').getBoundingClientRect().bottom<=document.querySelector('#getMeterFile').getBoundingClientRect().top)).toBeTruthy();
 await expect(shortcut.locator('ol li')).toHaveCount(3);
 await expect(shortcut).toContainText('קובץ אקסל');
 await expect(shortcut).toContainText('למייל שלך');
 await page.locator('#alreadyHaveMeter').click();
 await expect(page.locator('#dropzone')).toBeInViewport();
 await page.locator('#quickGuide').click();
 await expect(page.locator('#guide')).toHaveAttribute('open','');
 await expect(page.locator('.gslide:visible')).toHaveCount(1);
 await page.locator('.meter-fallback').click();
 await expect(page.locator('#manualForm')).toBeVisible();
 await expect(shortcut).toBeHidden();
 await expect(page.locator('#guide')).not.toHaveAttribute('open','');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
});

test('compact mobile intake keeps source choices reachable and fields comfortable',async({page},testInfo)=>{
 test.skip(testInfo.project.name!=='mobile','mobile-specific layout');
 for(const width of [320,390]){
  await page.setViewportSize({width,height:800});
  await page.goto('/#upload');
  await page.evaluate(()=>document.fonts.ready);
  const nav=page.locator('.entry-choices');
  await nav.evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));
  const geometry=await nav.evaluate(el=>{const a=el.querySelector('[data-intake="upload"]').getBoundingClientRect(),b=el.querySelector('[data-intake="manualEntry"]').getBoundingClientRect();return {difference:Math.abs(a.top-b.top),height:a.height,columns:getComputedStyle(el).gridTemplateColumns.split(' ').length}});
  expect(geometry.columns).toBe(2);
  expect(geometry.difference).toBeLessThan(2);
  expect(geometry.height).toBeGreaterThanOrEqual(44);
  await page.locator('[data-intake="manualEntry"]').click();
  await expect(page.locator('#manualForm')).toBeVisible();
  await expect(page.locator('#manualKwh')).toHaveCSS('font-size','16px');
  expect((await nav.boundingBox()).y).toBeGreaterThanOrEqual(-2);
  await page.locator('#manualKwh').fill('900');
  await expect(page.locator('#pdfPick')).toBeHidden();
  await page.locator('[data-intake="upload"]').click();
  await expect(page.locator('#quickIEC')).toBeVisible();
  expect((await page.locator('#quickIEC').boundingBox()).height).toBeGreaterThanOrEqual(44);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
 }
});

test('homepage hero is single-column on phones and tablets, two columns on desktop',async({page},testInfo)=>{
 const widths=testInfo.project.name==='mobile'?[320,360,390,430,600,780,900]:[901,1280];
 for(const width of widths){
  await page.setViewportSize({width,height:850});
  await page.goto('/');
  await page.evaluate(()=>document.fonts.ready);
  const hero=page.locator('.product-home'),copy=page.locator('.home-copy'),estimate=page.locator('.home-estimate');
  const h=await hero.boundingBox(),c=await copy.boundingBox(),e=await estimate.boundingBox();
  expect(h.width).toBeGreaterThan(0);
  if(width<=900){
   expect(e.y,c.width+'px content at '+width).toBeGreaterThanOrEqual(c.y+c.height);
   expect(Math.abs(e.width-h.width)).toBeLessThan(2);
   expect(Math.abs(c.width-e.width)).toBeLessThan(2);
  }else{
   expect(Math.abs(c.x-e.x)).toBeGreaterThan(100);
   expect(e.width).toBeGreaterThan(250);
  }
  const slider=await page.locator('#homeConsumption').boundingBox();
  expect(slider.width).toBeGreaterThan(80);
  await expect(page.locator('#homeSaving')).toHaveCSS('white-space','nowrap');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
  const before=await page.locator('#homeSaving').textContent();
  await page.locator('#homeConsumption').fill('1200');
  await expect(page.locator('#homeSaving')).not.toHaveText(before);
 }
});

test('public PDF route is unavailable even via direct hash or route selection',async({page})=>{
 await page.goto('/#pdfEntry');
 await expect(page.locator('#upload')).toBeVisible();
 await expect(page.locator('#pdfEntry')).toBeHidden();
 await expect(page.locator('.entry-choices a:visible')).toHaveCount(2);
 await page.evaluate(()=>window.selectIntake('pdfEntry'));
 await expect(page.locator('#pdfEntry')).toBeHidden();
 await page.locator('[data-intake="manualEntry"]').click();
 await expect(page.locator('#manualForm')).toBeVisible();
});

test('seasonal comparison distinguishes complete data from partial data',async({page})=>{
 await page.goto('/#demo-report');
 await page.locator('#openUsage').click();
 await page.locator('.analysis-intro a[href="#usageSeasons"]').click();
 await expect(page.locator('#usageSeasons')).toBeInViewport();
 await expect(page.locator('#seasonRows tr')).toHaveCount(4);
 await expect(page.locator('#seasonSummary')).toContainText(/ארבע העונות|4 עונות/);
 await expect(page.locator('#seasonOverall')).toContainText(await page.locator('#bestName').textContent());
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
 await page.locator('#newCheck').click();
 let csv='קוד ומספר מונה,סוג מונה,תאריך,מועד תחילת הפעימה,צריכה/ייצור בקוט״ש\n';
 for(let h=0;h<24;h++)for(let m=0;m<60;m+=15)csv+='DEMO,צריכה,01/12/2026,'+String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+',0.25\n';
 await page.locator('#file').setInputFiles({name:'one-day.csv',mimeType:'text/csv',buffer:Buffer.from(csv)});
 await expect(page.locator('#output')).toBeVisible();
 await page.locator('#openUsage').click();
 await expect(page.locator('#seasonSummary')).toContainText('אין כיסוי מלא');
 await expect(page.locator('[data-season="winter"]')).toContainText('נתונים חלקיים');
 await expect(page.locator('[data-season="summer"]')).toContainText('אין בסיס להשוואה');
});

test('guide names exact actions and distinguishes the meter export from a bill',async({page})=>{
 await page.goto('/#guide');
 const titles=['פתחו את ״מצב צריכה עדכני״','לחצו על ״לפי תקופה״','לחצו על ״למייל שלך״','הזינו מייל ולחצו על ״שלחו לי״','הורידו מהמייל את קובץ ה־CSV'];
 for(let i=0;i<titles.length;i++){
  await page.locator('#guideDots button').nth(i).click();
  await expect(page.locator('.gslide:visible h3').first()).toHaveText(titles[i]);
  if(i===2){await expect(page.locator('.gslide:visible .guide-target')).toContainText('שליחת קובץ אקסל עם נתוני צריכה מהשנתיים האחרונות');await expect(page.locator('.gslide:visible .guide-instruction')).toContainText('לא לחשבון החשמל');}
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
 }
 await page.locator('#guideNext').click();await expect(page.locator('#guide')).not.toHaveAttribute('open','');await expect(page.locator('#dropzone')).toBeInViewport();
});

test('delivery delay is visible before users leave and at the send step',async({page})=>{
 await page.goto('/#upload');
 await expect(page.locator('#getMeterFile .meter-wait')).toBeVisible();
 await expect(page.locator('#getMeterFile .meter-wait')).toContainText('עכשיו הזמן לכוס קפה!');
 await expect(page.locator('#getMeterFile .meter-wait')).toContainText('לא מגיע מיד');
 await expect(page.locator('#getMeterFile .meter-wait')).toContainText('מספר שעות');
 await page.locator('#quickGuide').click();
 await page.locator('#guideDots button').nth(3).click();
 await expect(page.locator('.gslide:visible .meter-wait')).toBeVisible();
 await expect(page.locator('.gslide:visible .meter-wait')).toContainText('אין צורך להישאר באתר');
 await page.locator('#guideNext').click();
 await expect(page.locator('.gslide:visible .guide-instruction')).toContainText('ספאם');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
});
