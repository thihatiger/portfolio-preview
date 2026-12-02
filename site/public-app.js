import {renderAbout} from './about-page.js?v=04e36e9abc56';
import {renderContact} from './contact.js?v=04e36e9abc56';
import {renderWorks} from './works.js?v=04e36e9abc56';
import {renderHome,renderPending,disposeHome} from './home.js?v=04e36e9abc56';
import {loadAdobeKit} from './adobe-kit.js';
const $=s=>document.querySelector(s), badges=['企画・提案','ブランドづくり','体験設計','伝え方の設計','実現の推進'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let db,view='works',editing=null,dirty=false,filter='all',search='';
function toast(s){$('#toast').textContent=s;$('#toast').style.display='block';clearTimeout(window.tt);window.tt=setTimeout(()=>$('#toast').style.display='none',4000)}
function leave(){return true}
let galleryCleanup=()=>{};
function previewHeader(back){return `<header><a class="header-logo" href="#/home" data-route aria-label="ポートフォリオトップへ"><img src="./assets/brand-logo-20261202.png" alt="ポートフォリオのロゴ"></a><span class="eyebrow">Q&A&A</span><button id="back">${back}</button></header>`}
function detail(w,editorMode=false){
 if(w.comingSoon&&!editorMode){renderPending('coming-soon');return}
 disposeHome();document.body.classList.remove('public-top');galleryCleanup();
 const core=[['Q','QUESTION',w.qTitle,w.q],['A','ANSWER',w.aTitle,w.a],['A','ANOTHER',w.anotherTitle,w.another]];
 $('#app').innerHTML=`<div class="preview work-detail">${previewHeader(editorMode?'編集へ戻る':'展示へ戻る')}<p class="muted">${editorMode?'未保存の内容を含むプレビュー':'作品紹介'}</p><h1>${esc(w.title||'作品名')}</h1><p>${esc(w.summary)}</p>${galleryMarkup(w)}<p class="muted">${[w.date,w.category,w.role].filter(Boolean).map(esc).join(' ／ ')}</p>${(w.badges||[]).map(b=>`<span class="tag">${esc(b)}</span>`).join('')}<div class="core-story">${core.map(([letter,label,title,body],i)=>`<section class="story-block"><div class="story-marker"><span>${letter}</span><small>${String(i+1).padStart(2,'0')} / ${label}</small></div><div class="story-copy"><h2>${esc(title||({QUESTION:'捉えた課題・目的',ANSWER:'核心に応える提案',ANOTHER:'さらに魅力的にする工夫'}[label]))}</h2><p>${esc(body||'説明文はまだ入力されていません。')}</p></div></section>`).join('')}</div><div class="supplementary">${[['REFLECTION','成果・振り返り',w.reflection],['PROCESS','制作過程',w.process]].filter(x=>x[2]).map(([l,t,b])=>`<section><span class="eyebrow">${l}</span><h2>${esc(t)}</h2><p>${esc(b)}</p></section>`).join('')}</div></div>`;
 bindGallery(w);
 $('#back').onclick=()=>{galleryCleanup();navigate('/home')};scrollTo(0,0)
}
function imagesOf(w){return Array.isArray(w.images)?w.images:(w.image?[{src:w.image,alt:w.alt||''}]:[])}
function galleryMarkup(w){
 const list=imagesOf(w);if(!list.length)return '';
 return `<div class="gallery" role="region" aria-label="作品画像" aria-roledescription="カルーセル"><div class="gallery-stage">${list.map((im,i)=>`<img class="gallery-slide ${i===0?'is-active':''}" src="${esc(im.src)}" alt="${esc(im.alt||w.title+'：画像'+(i+1))}" aria-hidden="${i!==0}">`).join('')}</div>${list.length>1?`<div class="gallery-bar"><div class="gallery-dots" role="group" aria-label="表示する画像を選ぶ">${list.map((_,i)=>`<button type="button" data-slide="${i}" aria-label="${i+1}枚目を表示" aria-current="${i===0?'true':'false'}"><span></span></button>`).join('')}</div></div>`:''}</div>`
}
function bindGallery(w){
 const list=imagesOf(w);if(list.length<2)return;
 const root=$('.gallery');let index=0,timer,touchTimer;
 const slides=[...document.querySelectorAll('.gallery-slide')],dots=[...document.querySelectorAll('[data-slide]')];
 const schedule=()=>{clearTimeout(timer);if(!document.hidden)timer=setTimeout(()=>{show((index+1)%list.length);schedule()},8000)};
 const show=n=>{index=(n+list.length)%list.length;slides.forEach((el,i)=>{el.classList.toggle('is-active',i===index);el.setAttribute('aria-hidden',String(i!==index))});dots.forEach((el,i)=>el.setAttribute('aria-current',String(i===index)))};
 const manual=n=>{show(n);schedule()};
 dots.forEach((el,i)=>el.onclick=()=>manual(i));
 root.onpointerdown=e=>{if(e.pointerType==='touch'){root.classList.add('controls-visible');clearTimeout(touchTimer);touchTimer=setTimeout(()=>root.classList.remove('controls-visible'),3000)}};
 root.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();manual(index+(e.key==='ArrowRight'?1:-1))}};
 let pointer=null;
 const updateProximity=()=>{if(!pointer)return;const rect=root.querySelector('.gallery-dots').getBoundingClientRect();const distance=Math.hypot(pointer.x-(rect.left+rect.width/2),pointer.y-(rect.top+rect.height/2));root.classList.toggle('pointer-near-dots',distance<=100)};
 const trackPointer=e=>{if(e.pointerType==='touch')return;pointer={x:e.clientX,y:e.clientY};updateProximity()};
 const clearPointer=()=>{pointer=null;root.classList.remove('pointer-near-dots')};
 document.addEventListener('pointermove',trackPointer);document.addEventListener('pointerleave',clearPointer);window.addEventListener('scroll',updateProximity,true);window.addEventListener('resize',updateProximity);
 const activity=()=>schedule();const visibility=()=>{if(document.hidden)clearPointer();schedule()};
 document.addEventListener('pointerdown',activity);document.addEventListener('keydown',activity);document.addEventListener('visibilitychange',visibility);
 galleryCleanup=()=>{clearTimeout(timer);clearTimeout(touchTimer);root.onpointerdown=null;document.removeEventListener('pointermove',trackPointer);document.removeEventListener('pointerleave',clearPointer);window.removeEventListener('scroll',updateProximity,true);window.removeEventListener('resize',updateProximity);document.removeEventListener('pointerdown',activity);document.removeEventListener('keydown',activity);document.removeEventListener('visibilitychange',visibility);galleryCleanup=()=>{}};schedule()
}
function exhibition(){galleryCleanup();renderHome(db)}
let activeHash=location.hash||'#/home',ignoreHash=false;
function navigate(path){if(!leave())return;dirty=false;editing=null;const next='#'+path;if(location.hash===next)route();else location.hash=path}
let blogTransition=null;
function clearBlogTransition(){
 if(!blogTransition)return;
 blogTransition.animation?.cancel();blogTransition.cover.remove();blogTransition=null;$('#app').inert=false;
}
async function enterMysteryBlog(anchor){
 if(blogTransition||!leave())return;
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){navigate('/blog');return}
 const box=anchor.getBoundingClientRect();
 const x=box.left+box.width/2,y=box.top+box.height/2;
 const radius=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+2;
 const cover=document.createElement('div');cover.className='blog-transition-cover';cover.setAttribute('aria-hidden','true');
 cover.style.clipPath=`circle(${box.width/2}px at ${x}px ${y}px)`;document.body.append(cover);
 const state={cover,opening:true,animation:null};blogTransition=state;$('#app').inert=true;
 state.animation=cover.animate([{clipPath:`circle(${box.width/2}px at ${x}px ${y}px)`},{clipPath:`circle(${radius}px at ${x}px ${y}px)`}],{duration:1150,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
 await state.animation.finished.catch(()=>{});
 if(blogTransition!==state)return;
 state.opening=false;navigate('/blog');
}
let routeVersion=0,routeAnimation=null,hasRouted=false;
async function route(){
 if(!db)return;
 const root=$('#app'),version=++routeVersion;
 const blogArrival=blogTransition&&!blogTransition.opening&&location.hash==='#/blog';
 if(!blogArrival)clearBlogTransition();
 routeAnimation?.cancel();routeAnimation=null;
 if(blogArrival){
  renderRoute();const cover=blogTransition.cover;blogTransition.animation.cancel();cover.style.clipPath='none';
  const fade=cover.animate([{opacity:1},{opacity:0}],{duration:600,easing:'ease',fill:'forwards'});routeAnimation=fade;
  await fade.finished.catch(()=>{});if(version!==routeVersion)return;
  fade.cancel();routeAnimation=null;clearBlogTransition();root.inert=false;return;
 }
 if(!hasRouted||window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  hasRouted=true;renderRoute();root.inert=false;return;
 }
 root.inert=true;
 const out=root.animate([{opacity:getComputedStyle(root).opacity},{opacity:0}],{duration:600,easing:'ease',fill:'forwards'});
 routeAnimation=out;await out.finished.catch(()=>{});
 if(version!==routeVersion)return;
 renderRoute();out.cancel();
 const incoming=root.animate([{opacity:0},{opacity:1}],{duration:900,easing:'ease',fill:'forwards'});
 routeAnimation=incoming;await incoming.finished.catch(()=>{});
 if(version!==routeVersion)return;
 incoming.cancel();routeAnimation=null;root.inert=false;
}
function renderRoute(){
 if(!db)return;
 galleryCleanup();disposeHome();document.body.classList.remove('public-top','blog-dark');editing=null;dirty=false;
 const path=(location.hash||'#/home').slice(1);activeHash=location.hash||'#/home';
 if(path==='/admin'){renderPending('missing')}
 else if(path==='/home'||path==='/'){view='preview';exhibition()}
 else if(path==='/works'){view='preview';renderWorks(db)}
 else if(path==='/contact'){view='preview';renderContact()}
 else if(path==='/blog'){view='preview';renderPending('blog')}
 else if(path==='/about'){view='preview';renderAbout()}
 else if(path.startsWith('/works/')){let id;try{id=decodeURIComponent(path.slice(7))}catch{}const work=db.works.find(w=>w.id===id&&w.status==='published');view='preview';work?detail(work):renderPending('missing')}
 else renderPending('missing');
 scrollTo(0,0)
}
document.addEventListener('click',e=>{const a=e.target.closest('a[data-route]');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();if(a.classList.contains('blog-entry')){enterMysteryBlog(a);return}navigate(a.getAttribute('href').slice(1))});
window.addEventListener('hashchange',()=>{if(ignoreHash){ignoreHash=false;return}if(!leave()){ignoreHash=true;location.hash=activeHash;return}route()});
try{const r=await fetch('./portfolio.json',{cache:'no-store'});if(!r.ok)throw Error();db=await r.json();route()}catch{$('#app').textContent='読み込みに失敗しました。再読み込みしてください。'}
loadAdobeKit('aqu8bwb').then(async()=>{
 await document.fonts.load('400 25px "dnp-shuei-gothic-gin-std"','作品の問い');
 const available=[...document.fonts].some(f=>f.family.replace(/["']/g,'')==='dnp-shuei-gothic-gin-std'&&(f.weight==='400'||f.weight==='normal')&&f.status==='loaded');
 if(!available)throw Error('秀英角ゴシック銀Lが読み込めませんでした。');
 document.documentElement.dataset.headingFont='shuei-gin-l';
}).catch(()=>{document.documentElement.dataset.headingFont='unavailable';toast('秀英角ゴシック銀Lを読み込めませんでした。ネット接続をご確認ください。現在は代替書体で表示しています。')});
