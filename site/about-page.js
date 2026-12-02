let cleanupAbout=()=>{};
export function disposeAbout(){cleanupAbout();cleanupAbout=()=>{}}
export function renderAbout(){
 disposeAbout();
 document.querySelector('#app').innerHTML=`<div class="portfolio-home about-page"><header class="home-header is-compact"><div class="home-header-inner"><a class="compact-logo" href="#/home" data-route aria-label="TAIGA KAWABE ポートフォリオトップへ"><img src="./assets/brand-logo-20261202.png" alt="TAIGA KAWABE"></a><nav class="home-nav" aria-label="メインナビゲーション"><a href="#/about" data-route aria-current="page">ABOUT</a><a href="#/works" data-route>WORKS</a><a href="#/contact" data-route>CONTACT</a></nav></div></header><main class="about-layout" aria-labelledby="about-heading"><h1 class="about-page-title" id="about-heading" lang="en">ABOUT</h1><aside class="about-person" aria-label="プロフィール"><img class="about-portrait" src="./assets/portrait-brick.png" alt="レンガの壁の前に立つ河邊泰雅" fetchpriority="high"><div class="about-name"><p lang="en">Kawabe Taiga</p><p>河邊 泰雅</p></div></aside><div class="about-story"><ol class="about-timeline"><li><section aria-labelledby="about-chapter-0"><div class="about-chapter-heading"><span lang="en" aria-hidden="true">01</span><h2 id="about-chapter-0">自己紹介</h2></div><div class="about-chapter-copy"><p>2007年生まれ。<br>2026年4月筑波大学芸術専門学群に入学。<br>ブランディングやコンセプト設計に関心があり、学習や実践を重ねている。</p></div></section></li><li><section aria-labelledby="about-chapter-1"><div class="about-chapter-heading"><span lang="en" aria-hidden="true">02</span><h2 id="about-chapter-1">制作への姿勢</h2></div><div class="about-chapter-copy"><p>「デザインは思いやり。」この一言を胸に制作に臨んでいる。受け手は何を求めているのか、何が見たいのかを第一に考え、その上で内容を組み立てる。ひとりよがりなものにならない、相手に寄り添うようなデザインをしていきたい。</p></div></section></li><li><section aria-labelledby="about-chapter-2"><div class="about-chapter-heading"><span lang="en" aria-hidden="true">03</span><h2 id="about-chapter-2">今までのあゆみ</h2></div><div class="about-chapter-copy"><p>2026年</p><ul><li>筑波大生のための課題リマインダーアプリ「つくばぶ」<br>クリエイティブディレクター</li><li>未来社会デザイン棟 事業推進チーム 広報G コミュニケーションデザイン課 メンバー</li></ul></div></section></li></ol></div></main><footer class="home-footer"><span lang="en">©TAIGA KAWABE</span></footer></div>`;
 document.body.classList.add('public-top');
 cleanupAbout=setupReadingFocus();
}

function setupReadingFocus(){
 const root=document.querySelector('.about-page');
 const blocks=[...root.querySelectorAll('.about-timeline>li')];
 const sections=blocks.map(block=>block.querySelector('section'));
 let frame=0;
 const update=()=>{
  frame=0;
  const header=root.querySelector('.home-header').getBoundingClientRect().bottom;
  const center=header+(window.innerHeight-header)*.48;
  let active=0,nearest=Infinity;
  sections.forEach((section,index)=>{
   const rect=section.getBoundingClientRect();
   // Prefer the chapter containing the reading line; otherwise the nearest edge.
   const distance=Math.max(rect.top-center,center-rect.bottom,0);
   if(distance<nearest){nearest=distance;active=index}
  });
  blocks.forEach((block,index)=>block.classList.toggle('is-reading',index===active));
 };
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
 const onFocus=event=>{
  const block=event.target.closest('.about-timeline>li');
  if(block)blocks.forEach(item=>item.classList.toggle('is-reading',item===block));
 };
 window.addEventListener('scroll',schedule,{passive:true});
 window.addEventListener('resize',schedule);
 root.addEventListener('focusin',onFocus);
 const observer=new ResizeObserver(schedule);observer.observe(root.querySelector('.about-story'));
 update();root.classList.add('has-reading-focus');
 return ()=>{
  cancelAnimationFrame(frame);observer.disconnect();
  window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);
  root.removeEventListener('focusin',onFocus);
 };
}
