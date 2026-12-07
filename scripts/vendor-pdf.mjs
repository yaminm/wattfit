import { cpSync, mkdirSync, existsSync } from 'node:fs';
const src=new URL('../node_modules/pdfjs-dist/',import.meta.url),dst=new URL('../public/assets/vendor/pdfjs/',import.meta.url);
mkdirSync(dst,{recursive:true});
for(const name of ['build','cmaps','standard_fonts','wasm','LICENSE']){const from=new URL(name,src),to=new URL(name,dst);if(existsSync(from))cpSync(from,to,{recursive:true});else if(name==='build')throw Error('PDF.js build missing');}
for(const name of ['pdf.mjs','pdf.worker.mjs'])if(!existsSync(new URL('build/'+name,dst)))throw Error('PDF.js missing '+name);
