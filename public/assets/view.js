// Presentation only. The calculation engine remains independent of tab selection.
(function(){
 const tabs=[...document.querySelectorAll('[data-panel]')];
 function select(id){for(const t of tabs){const active=t.dataset.panel===id;t.setAttribute('aria-pressed',String(active));document.getElementById(t.dataset.panel).hidden=!active}}
 tabs.forEach(t=>t.addEventListener('click',()=>select(t.dataset.panel)));
 const reset=document.getElementById('reset'),old=reset.onclick;reset.onclick=()=>{old();select('compare')};
 document.querySelectorAll('a[href="#guide"]').forEach(a=>a.addEventListener('click',()=>{document.getElementById('guide').open=true}));
 document.getElementById('openUsage').addEventListener('click',()=>{select('usagePanel');document.querySelector('.result-tabs').scrollIntoView({block:'start',behavior:'smooth'})});
 select('compare');
})();
