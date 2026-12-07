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
