const {test,expect}=require('@playwright/test');
test('PDF file stays local and requires confirmation',async({page})=>{
 const errors=[],outside=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:3000')&&!r.url().startsWith('blob:'))outside.push(r.url())});
 await page.goto('/');
 await page.locator('#pdfEntry>summary').click();
 const stream='BT /F1 12 Tf 40 700 Td (Usage charge) Tj 200 0 Td (499.10) Tj ET\nBT /F1 12 Tf 40 680 Td (Discount) Tj 200 0 Td (19.07) Tj ET\nBT /F1 12 Tf 40 660 Td (Consumption kWh) Tj 200 0 Td (927.184) Tj ET\nBT /F1 12 Tf 40 640 Td (Billing days) Tj 200 0 Td (31) Tj ET';
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>','<< /Length '+Buffer.byteLength(stream)+' >>\nstream\n'+stream+'\nendstream'];
 let doc='%PDF-1.4\n',offsets=[0];objects.forEach((s,i)=>{offsets.push(Buffer.byteLength(doc));doc+=(i+1)+' 0 obj\n'+s+'\nendobj\n'});const xref=Buffer.byteLength(doc);doc+='xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF';
 await page.locator('#billPdf').setInputFiles({name:'synthetic.pdf',mimeType:'application/pdf',buffer:Buffer.from(doc)});
 await expect(page.locator('#pdfConfirm')).toBeVisible({timeout:20000});
 await expect(page.locator('#pdfKwh')).toHaveValue('927.184');
 await expect(page.locator('#pdfCharge')).toHaveValue('499.1');
 await expect(page.locator('#pdfDiscount')).toHaveValue('19.07');
 await expect(page.locator('#pdfUseCompare')).toBeDisabled();
 await page.locator('#pdfConfirmed').check();await page.locator('#pdfUseCompare').click();
 await expect(page.locator('#manualEntry')).toHaveAttribute('open','');
 expect(Number(await page.locator('#manualKwh').inputValue())).toBeCloseTo(927.184/31*365/12,3);
 expect(errors).toEqual([]);expect(outside).toEqual([]);
});
