import { cpSync, mkdirSync, existsSync } from 'node:fs';
const src=new URL('../node_modules/pdfjs-dist/',import.meta.url),dst=new URL('../public/assets/vendor/pdfjs/',import.meta.url);
mkdirSync(dst,{recursive:true});
for(const name of ['build','cmaps','standard_fonts','wasm','LICENSE']){const from=new URL(name,src),to=new URL(name,dst);if(existsSync(from))cpSync(from,to,{recursive:true});else if(name==='build')throw Error('PDF.js build missing');}
for(const name of ['pdf.mjs','pdf.worker.mjs'])if(!existsSync(new URL('build/'+name,dst)))throw Error('PDF.js missing '+name);

/* Self-host the licensed font: no requests to third-party font servers. */
const fontSrc=new URL('../node_modules/@fontsource/heebo/',import.meta.url),fontDst=new URL('../public/assets/vendor/heebo/',import.meta.url);
mkdirSync(new URL('files/',fontDst),{recursive:true});
const {readFileSync,writeFileSync}=await import('node:fs');
let fontCss='';
for(const weight of [400,500,600,700,800]){
 const source=readFileSync(new URL(weight+'.css',fontSrc),'utf8');
 fontCss+=source.replaceAll('font-display: swap','font-display: swap')+'\n';
 for(const match of source.matchAll(/url\(['"]?(\.\/files\/[^)'"]+)['"]?\)/g))cpSync(new URL(match[1],fontSrc),new URL(match[1],fontDst));
}
writeFileSync(new URL('heebo.css',fontDst),fontCss);
cpSync(new URL('LICENSE',fontSrc),new URL('LICENSE',fontDst));
