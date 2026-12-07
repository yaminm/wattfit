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
 await page.locator('#reset').click();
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
 await expect(page.locator('.entry-choices .entry-icon')).toHaveCount(3);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
 await page.locator('#homeDemo').click();
 await expect(page.locator('#overviewChart .overview-column')).toHaveCount(24);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
});

test('Sunlight shared components cover input, guide, workspace and analytics',async({page})=>{
 await page.goto('/');
 await page.locator('#pdfEntry>summary').click();
 await expect(page.locator('#billPdf')).toBeVisible();
 await page.locator('#pdfEntry>summary').click();
 await page.locator('#guide>summary').click();
 await expect(page.locator('#guideNext')).toBeVisible();
 const height=(await page.locator('#guideSlides').boundingBox()).height;
 await page.locator('#guideNext').click();
 expect(Math.abs((await page.locator('#guideSlides').boundingBox()).height-height)).toBeLessThan(2);
 await page.locator('#guide>summary').click();
 await page.locator('#homeDemo').click();
 await expect(page.locator('#prefs')).toBeVisible();
 await expect(page.locator('#output .recommend')).toHaveCSS('background-color','rgb(255, 250, 233)');
 await page.locator('#openUsage').click();
 await expect(page.locator('#usagePanel .chart-section')).toHaveCount(10);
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
