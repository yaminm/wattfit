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
