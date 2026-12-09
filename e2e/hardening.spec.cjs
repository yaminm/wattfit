const {test,expect}=require('@playwright/test');
test('launch security headers and local assets',async({page,request})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.addInitScript(()=>{window.cspViolations=[];document.addEventListener('securitypolicyviolation',e=>window.cspViolations.push(e.violatedDirective))});
 const response=await page.goto('/');const headers=response.headers();expect(headers['content-security-policy']).toContain("connect-src 'self'");expect(headers['content-security-policy']).toContain("frame-ancestors 'none'");expect(headers['x-content-type-options']).toBe('nosniff');
 await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href','https://wattfit-israel.vercel.app/');await expect(page.locator('meta[name="description"]')).toHaveAttribute('content',/חשמל/);
 for(const path of ['/robots.txt','/sitemap.xml','/favicon.svg'])expect((await request.get(path)).ok()).toBeTruthy();
 await page.locator('#homeDemo').click();await expect(page.locator('#output')).toBeVisible();await page.locator('#openUsage').click();await expect(page.locator('#usagePanel')).toBeVisible();expect(errors).toEqual([]);expect(await page.evaluate(()=>window.cspViolations)).toEqual([]);
});
