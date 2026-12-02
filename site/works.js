import {renderPending,showcaseCard} from './home.js?v=aaba64870e8c';
const focus=[
 ['企画・提案','Planning','課題を捉え、新しい企画や解決策を構想・提案する。'],
 ['ブランドづくり','Branding','ビジョンやルールを定め、一貫した表現につなげる。'],
 ['体験設計','Experience','使い方や接点、それを支える仕組みを設計する。'],
 ['伝え方の設計','Communication','情報や魅力を整理し、相手に届く表現を考える。'],
 ['実現の推進','Delivery','制作の方向づけや関係者との調整を通じて、企画を形にする。']
];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Free-form dates remain intact. Use the latest month in a range; undated works follow dated works.
export function workDate(value){const matches=[...String(value||'').matchAll(/(20\d{2})(?:\s*[年./-]\s*(\d{1,2}))?/g)];return matches.reduce((latest,m)=>Math.max(latest,Number(m[1])*12+Math.min(12,Math.max(1,Number(m[2]||1)))),0)}
export function renderWorks(db){
 renderPending('works');
 const main=document.querySelector('.pending-page');main.className='works-page';
 main.innerHTML=`<div class="works-intro"><h1 lang="en">WORKS</h1></div><section class="works-controls" aria-label="作品の絞り込み"><div class="works-filter-title"><span lang="en">Focus</span><span>取り組みから探す</span></div><div class="focus-filters" role="group" aria-label="取り組みを選ぶ"><button type="button" data-focus="all" aria-pressed="true"><span lang="en">All</span><small>すべて</small></button>${focus.map(([key,name])=>`<button type="button" data-focus="${key}" aria-pressed="false"><span lang="en">${name}</span><small>${key}</small></button>`).join('')}</div></section><div class="works-results"><p id="works-count" role="status" aria-live="polite"></p><span>制作時期の新しい順</span></div><div class="works-grid"></div>`;
 const selected=new Set();const published=db.works.filter(w=>w.status==='published').map((w,i)=>({w,i})).sort((a,b)=>workDate(b.w.date)-workDate(a.w.date)||a.i-b.i).map(x=>x.w);
 const draw=()=>{const list=published.filter(w=>!selected.size||(w.badges||[]).some(b=>selected.has(b)));main.querySelector('#works-count').textContent=`${list.length} / ${published.length} 作品`;main.querySelector('.works-grid').innerHTML=list.length?list.map(w=>`<article class="works-item">${showcaseCard(w)}${w.comingSoon?'':`<div class="works-caption"><span>${esc(w.date||'制作時期未登録')}</span><div>${focus.filter(([key])=>(w.badges||[]).includes(key)).map(([,name])=>`<span class="focus-label" lang="en">${name}</span>`).join('')}</div></div>`}</article>`).join(''):`<div class="works-empty"><p>${published.length?'該当する作品はありません。取り組みの選択を変えてみてください。':'作品は準備中です。'}</p>${selected.size?'<button type="button" id="clear-focus">すべての作品を見る</button>':''}</div>`;main.querySelectorAll('[data-focus]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.focus==='all'?!selected.size:selected.has(b.dataset.focus))));const clear=main.querySelector('#clear-focus');if(clear)clear.onclick=()=>{selected.clear();draw()}};
 main.querySelectorAll('[data-focus]').forEach(b=>b.onclick=()=>{const key=b.dataset.focus;if(key==='all')selected.clear();else if(selected.has(key))selected.delete(key);else selected.add(key);draw()});draw();
}
