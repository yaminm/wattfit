import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
const html=readFileSync(new URL('../public/index.html',import.meta.url),'utf8');
const css=readFileSync(new URL('../public/assets/styles.css',import.meta.url),'utf8');
const js=readFileSync(new URL('../public/assets/guide.js',import.meta.url),'utf8');
test('guide controls precede a shared grid of inert inactive slides',()=>{
 assert.ok(html.indexOf('<nav class="guide-nav"')<html.indexOf('<div id="guideSlides"'));
 assert.equal((html.match(/class="gslide" aria-hidden="true" inert/g)||[]).length,4);
 assert.equal((html.match(/class="gslide" aria-hidden="false"/g)||[]).length,1);
 assert.match(css,/#guideSlides\s*\{display:grid/);
 assert.match(css,/#guideSlides>\.gslide\s*\{grid-area:1\/1/);
 assert.match(css,/\.gslide\[aria-hidden="true"\]\{visibility:hidden/);
});
test('navigation keeps exactly one accessible slide and does not scroll',()=>{
 const make=()=>({children:[],attrs:{},style:{},inert:false,disabled:false,textContent:'',setAttribute(k,v){this.attrs[k]=v},append(x){this.children.push(x)},addEventListener(){},closest(){return null}});
 const ids=Object.fromEntries(['guide','guidePrev','guideNext','guideDots','stepCount','guideProgress','skipGuide','upload','file'].map(k=>[k,make()]));
 const slides=Array.from({length:5},make);
 const document={getElementById:id=>ids[id],querySelectorAll:q=>q==='.gslide'?slides:[],createElement:make};
 new Function('document','window','location',js)(document,{addEventListener(){}},{hash:''});
 const check=i=>{assert.equal(slides.filter(s=>!s.inert).length,1);assert.equal(slides[i].attrs['aria-hidden'],'false');assert.equal(ids.stepCount.textContent,'שלב '+(i+1)+' מתוך 5')};
 check(0);ids.guideNext.onclick();check(1);ids.guideDots.children[4].onclick();check(4);ids.guidePrev.onclick();check(3);
});
