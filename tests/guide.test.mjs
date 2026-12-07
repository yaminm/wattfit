import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
const html=readFileSync(new URL('../public/index.html',import.meta.url),'utf8');
const css=readFileSync(new URL('../public/assets/styles.css',import.meta.url),'utf8');
const js=readFileSync(new URL('../public/assets/guide.js',import.meta.url),'utf8');
test('guide controls precede active-only content, hidden slides do not occupy space',()=>{
 assert.ok(html.indexOf('<nav class="guide-nav"')<html.indexOf('<div id="guideSlides"'));
 assert.equal((html.match(/class="gslide" aria-hidden="true" inert hidden/g)||[]).length,4);
 assert.equal((html.match(/class="gslide" aria-hidden="false"/g)||[]).length,1);
 assert.match(css,/#guideSlides>\.gslide\[hidden\]\{display:none!important/);
 assert.equal((html.match(/class="guide-instruction"/g)||[]).length,5);
});
test('navigation keeps exactly one visible and accessible slide',()=>{
 const make=()=>({children:[],attrs:{},inert:false,hidden:false,disabled:false,textContent:'',setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]},append(x){this.children.push(x)},addEventListener(){}});
 const ids=Object.fromEntries(['guide','guidePrev','guideNext','guideDots','stepCount','skipGuide','upload'].map(k=>[k,make()]));
 const slides=Array.from({length:5},make);
 const document={getElementById:id=>ids[id],querySelectorAll:q=>q==='.gslide'?slides:[],createElement:make};
 new Function('document','window','location',js)(document,{addEventListener(){}},{hash:''});
 const check=i=>{assert.equal(slides.filter(s=>!s.inert&&!s.hidden).length,1);assert.equal(slides[i].attrs['aria-hidden'],'false');assert.equal(ids.stepCount.textContent,'שלב '+(i+1)+' מתוך 5')};
 check(0);ids.guideNext.onclick();check(1);ids.guideDots.children[4].onclick();check(4);ids.guidePrev.onclick();check(3);
});
