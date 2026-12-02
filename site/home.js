import {streamMarkup,setupWorkStream} from './work-stream.js?v=ac5d0cd0d5fb';
const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let cleanup=()=>{};
let introShown=false;
export function disposeHome(){cleanup();cleanup=()=>{}}
export function selectedWorks(db){const published=new Map(db.works.filter(w=>w.status==='published').map(w=>[w.id,w]));return [...new Set(db.showcase)].map(id=>published.get(id)).filter(Boolean)}
export function imageOf(w){return Array.isArray(w.images)?w.images[0]:w.image?{src:w.image,alt:w.alt||''}:null}
function navigation(active=''){return `<nav class="home-nav" aria-label="メインナビゲーション">${['ABOUT','WORKS','CONTACT'].map(name=>`<a href="#/${name.toLowerCase()}" data-route ${active===name.toLowerCase()?'aria-current="page"':''}>${name}</a>`).join('')}</nav>`}
function header(always=false,active=''){return `<header class="home-header ${always?'is-compact':''}" id="home-header"><div class="home-header-inner"><a class="compact-logo" href="#/home" data-route aria-label="TAIGA KAWABE ポートフォリオトップへ" ${always?'':'aria-hidden="true" tabindex="-1"'}><img src="./assets/brand-logo-20261202.png" alt="TAIGA KAWABE"></a>${navigation(active)}</div></header>`}
export function showcaseCard(w){if(w.comingSoon)return `<div class="showcase-card coming-soon-card" aria-label="準備中の作品"><span lang="en">Coming Soon</span></div>`;const im=imageOf(w);return `<a class="showcase-card" href="#/works/${encodeURIComponent(w.id)}" data-route aria-label="${escapeHtml(w.title)}の作品詳細を見る"><div class="showcase-art">${im?`<img src="${escapeHtml(im.src)}" alt="${escapeHtml(im.alt||w.title)}" loading="lazy">`:`<span class="no-work-image">${escapeHtml(w.title)}</span>`}</div><span class="card-white-layer" aria-hidden="true"></span><div class="showcase-info"><div><h3>${escapeHtml(w.title)}</h3><p>${escapeHtml(w.summary)}</p></div><span class="card-more">View More<span class="line-arrow" aria-hidden="true"></span></span></div></a>`}
function contact(db){const email=String(db.profile.email||'').trim();const usable=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);return `<section class="home-contact" aria-labelledby="contact-heading"><h2 id="contact-heading" lang="en">CONTACT</h2><div class="contact-table"><div class="contact-row"><span lang="en">E-mail</span>${usable?`<a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>`:'<span class="not-set">準備中</span>'}</div></div><h3 lang="en">MEDIA</h3><div class="media-table"><div class="contact-row"><span lang="en">Instagram</span><span class="not-set">準備中</span></div><div class="contact-row"><span lang="en">X</span><span class="not-set">準備中</span></div></div></section>`}
function footer(){return `<footer class="home-footer"><span lang="en">©TAIGA KAWABE</span></footer>`}
export function renderHome(db){
 disposeHome();document.body.classList.add('public-top');const works=selectedWorks(db);
 document.querySelector('#app').innerHTML=`<div class="portfolio-home">${header()}<div class="home-scroll-cue" aria-hidden="true"><span lang="en">Scroll Down</span><span class="scroll-chevron-pair"><i></i><i></i></span></div><main class="home-main"><section class="home-hero" aria-label="TAIGA KAWABE"><img id="hero-logo" class="hero-logo" src="./assets/brand-logo-20261202.png" alt="TAIGA KAWABE" fetchpriority="high"><a class="blog-entry" href="#/blog" data-route aria-label="？？？を開く"><span class="blog-disc" aria-hidden="true"></span><img src="./assets/blog-door-20261202.png" alt="" aria-hidden="true"><span class="blog-button"><span class="blog-label"><span class="blog-question">？？？</span><span class="line-arrow" aria-hidden="true"></span></span></span></a></section><section class="home-concept" aria-labelledby="concept-heading"><div class="concept-body"><h1 id="concept-heading" lang="en">Q&A&A</h1><div class="concept-tagline"><span></span><p>問う、応う、あとひとつ。</p><span></span></div><dl class="concept-definition"><div><dt lang="en">Question</dt><dd>自分が捉えた課題や目的</dd></div><div><dt lang="en">Answer</dt><dd>その核心に応えるデザインの提案</dd></div><div><dt lang="en">Another</dt><dd><span lang="en">Answer</span> を彩るもう一つの工夫</dd></div></dl><div class="concept-copy"><p>デザインは、課題解決のプロセス。<br><span lang="en">Question</span> に応える、誰もが納得できる<br><span lang="en">Answer</span> を与えるプロセス。</p><p>そこに私は「選ばれる理由」も与えたい。<br>「愛される余白」を残したい。<br>心地よさ、美しさ、時には遊び心を。</p><p>そんなあと一つ - <span lang="en">Another</span> - を胸に<br>私はつくる。</p></div></div><div class="concept-words" aria-hidden="true" lang="en"><span>Question</span><span>Answer</span><span>Another</span></div></section><section class="home-works" aria-labelledby="works-heading"><h2 id="works-heading" lang="en">WORKS</h2>${streamMarkup(works.map(showcaseCard))}<a class="works-more" href="#/works" data-route lang="en">View More<span class="line-arrow" aria-hidden="true"></span></a></section>${contact(db)}</main>${footer()}</div>`;
 const hero=document.querySelector('#hero-logo'),head=document.querySelector('#home-header'),logo=head.querySelector('.compact-logo');let scheduled=false;
 const update=()=>{document.querySelector('.home-scroll-cue')?.classList.toggle('is-away',window.scrollY>120);const compact=hero.getBoundingClientRect().bottom<=0;head.classList.toggle('is-compact',compact);logo.setAttribute('aria-hidden',String(!compact));logo.tabIndex=compact?0:-1;scheduled=false};
 const onScroll=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update)}};
 window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);update();
 const observer=new ResizeObserver(onScroll);observer.observe(hero);
 const motionCleanup=setupPageMotion();
 const streamCleanup=setupWorkStream(document.querySelector('.work-stream'));
 cleanup=()=>{streamCleanup();motionCleanup();window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);observer.disconnect()};
}
export function renderPending(page){disposeHome();document.body.classList.add('public-top');document.body.classList.toggle('blog-dark',page==='blog');const names={about:'ABOUT',works:'WORKS',contact:'CONTACT','coming-soon':'COMING SOON',blog:'COMING SOON...'};document.querySelector('#app').innerHTML=`<div class="portfolio-home ${page==='blog'?'blog-page':''}">${header(true,page)}<main class="pending-page"><h1 lang="en">${names[page]||'PAGE NOT FOUND'}</h1><p>${page==='blog'?'私の思考や人となりを伝える読み物を、準備しています。':page==='coming-soon'?'この作品は準備中です。':names[page]?'このページは準備中です。':'ページが見つかりませんでした。'}</p><a href="#/home" data-route>トップへ戻る</a></main>${footer()}</div>`}

document.fonts.load('400 20px PortfolioAvenir','ABOUT WORKS CONTACT').then(()=>{document.documentElement.dataset.englishFont=[...document.fonts].some(f=>f.family==='PortfolioAvenir'&&f.status==='loaded')?'avenir-next-regular':'fallback'}).catch(()=>{document.documentElement.dataset.englishFont='fallback'});

function setupPageMotion(){
 const root=document.querySelector('.portfolio-home');
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return ()=>{};
 const targets=[...root.querySelectorAll('.hero-logo,.blog-entry,.concept-body,.concept-words,.home-works>h2,.work-stream,.showcase-empty,.works-more,.home-contact,.home-footer')];
 const reveal=new IntersectionObserver(entries=>{for(const e of entries)e.target.classList.toggle('is-revealed',e.isIntersecting||e.target.contains(document.activeElement))},{threshold:0,rootMargin:'-40px 0px -20px 0px'});
 const opening=!introShown;
 for(const el of targets){el.classList.add('scroll-reveal');if(!opening)reveal.observe(el)}
 const onFocus=e=>{const el=e.target.closest('.scroll-reveal');if(el){el.classList.add('is-revealed');}};
 root.addEventListener('focusin',onFocus);
 let intro=null,holdTimer,exitTimer,failTimer,disposed=false;
 const background=[...root.children];
 const release=()=>{document.body.classList.remove('home-intro-playing');root.classList.remove('intro-pending');for(const el of background)el.inert=false;if(!disposed){for(const el of targets)reveal.observe(el)}};
 const finish=()=>{if(!intro||intro.classList.contains('is-logo-out'))return;clearTimeout(holdTimer);clearTimeout(failTimer);intro.classList.add('is-logo-out');exitTimer=setTimeout(()=>{if(!intro)return;intro.remove();intro=null;release()},1250)};
 if(!introShown){
  introShown=true;root.classList.add('intro-pending');intro=document.createElement('div');intro.className='home-intro';intro.setAttribute('role','dialog');intro.setAttribute('aria-modal','true');intro.tabIndex=-1;intro.setAttribute('aria-label','TAIGA KAWABE ポートフォリオ');
  intro.innerHTML='<img src="./assets/brand-logo-20261202.png" alt="TAIGA KAWABE">';
  for(const el of background)el.inert=true;root.append(intro);document.body.classList.add('home-intro-playing');
  intro.focus({preventScroll:true});intro.onkeydown=e=>{if(e.key==='Escape')finish();if(e.key==='Tab')e.preventDefault()};
  const img=intro.querySelector('img');
  const start=()=>{if(disposed||!intro||intro.classList.contains('is-logo-out'))return;clearTimeout(failTimer);intro.classList.add('is-ready');holdTimer=setTimeout(finish,2700)};
  if(img.complete&&img.naturalWidth)start();else{img.onload=start;img.onerror=finish;failTimer=setTimeout(finish,3500)}
 }
 return ()=>{disposed=true;reveal.disconnect();root.removeEventListener('focusin',onFocus);clearTimeout(holdTimer);clearTimeout(exitTimer);clearTimeout(failTimer);if(intro){intro.remove();intro=null}release()}
}

