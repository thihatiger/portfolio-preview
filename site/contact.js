import {renderPending} from './home.js?v=46129d3157ec';
export function renderContact(){
 renderPending('contact');
 const main=document.querySelector('.pending-page');main.className='contact-page';
 main.innerHTML=`<div class="contact-intro"><h1 lang="en">CONTACT</h1><p>お仕事のご相談やお問い合わせは、こちらから。</p></div><div class="contact-content"><p class="contact-demo" id="contact-demo">現在はフォームの試作です。入力内容は送信・保存されません。</p><form id="contact-form" aria-describedby="contact-demo"><p class="contact-required-note">すべての項目をご入力ください。</p><div class="contact-field"><label for="contact-name">お名前</label><input id="contact-name" name="name" autocomplete="name" required maxlength="100"></div><div class="contact-field"><label for="contact-email">メールアドレス</label><input id="contact-email" name="email" type="email" autocomplete="email" inputmode="email" required maxlength="254"></div><div class="contact-field"><label for="contact-category">お問い合わせの種類</label><select id="contact-category" name="category" required><option value="" selected disabled>選択してください</option><option>制作・お仕事のご相談</option><option>お見積もりのご相談</option><option>取材・掲載について</option><option>その他のお問い合わせ</option></select></div><div class="contact-field"><label for="contact-message">お問い合わせ内容</label><textarea id="contact-message" name="message" rows="7" required maxlength="5000" placeholder="ご相談の内容をお聞かせください。"></textarea></div><p class="contact-privacy">実際の送信受付は、送信先と個人情報の取り扱いをご案内したうえで開始します。</p><div class="contact-actions"><button class="contact-next" type="submit">入力内容を確認する <span aria-hidden="true">→</span></button></div></form><section class="contact-review" hidden aria-labelledby="contact-review-title"><h2 id="contact-review-title" tabindex="-1">入力内容の確認</h2><dl><div><dt>お名前</dt><dd data-value="name"></dd></div><div><dt>メールアドレス</dt><dd data-value="email"></dd></div><div><dt>お問い合わせの種類</dt><dd data-value="category"></dd></div><div><dt>お問い合わせ内容</dt><dd data-value="message"></dd></div></dl><p class="contact-preview-status" role="status">確認画面のプレビューです。まだ送信されていません。</p><div class="contact-actions"><button type="button" id="contact-edit">入力内容を修正する <span aria-hidden="true">←</span></button><button type="button" disabled>送信する（準備中）</button></div></section></div>`;
 const form=main.querySelector('form'),review=main.querySelector('.contact-review');
 setupCategory(main);
 for(const field of form.querySelectorAll('input,select,textarea'))field.addEventListener('input',()=>field.setCustomValidity(''));
 form.addEventListener('submit',e=>{e.preventDefault();for(const field of form.querySelectorAll('input,select,textarea'))field.setCustomValidity(field.value.trim()?'':field.name==='category'?'お問い合わせの種類を選択してください。':'空白以外の内容を入力してください。');if(!form.reportValidity())return;for(const field of form.querySelectorAll('input,select,textarea'))review.querySelector(`[data-value="${field.name}"]`).textContent=field.value.trim();form.hidden=true;review.hidden=false;main.querySelector('#contact-review-title').focus();});
 main.querySelector('#contact-edit').onclick=()=>{review.hidden=true;form.hidden=false;form.querySelector('input').focus();};
}

function setupCategory(main){
 const select=main.querySelector('#contact-category');
 const wrap=document.createElement('div');wrap.className='contact-select';
 select.after(wrap);
 wrap.innerHTML=`<button type="button" class="contact-select-trigger" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-controls="contact-category-options" aria-labelledby="contact-category-label contact-category-value" aria-required="true"><span id="contact-category-value">選択してください</span><i aria-hidden="true"></i></button><div class="contact-select-options" id="contact-category-options" role="listbox" aria-labelledby="contact-category-label" hidden></div>`;
 const label=main.querySelector('label[for="contact-category"]');label.id='contact-category-label';
 const trigger=wrap.querySelector('button'),list=wrap.querySelector('[role="listbox"]'),value=wrap.querySelector('#contact-category-value');
 const options=[...select.options].filter(o=>o.value);
 let active=0;
 const highlight=()=>{[...list.children].forEach((item,i)=>item.classList.toggle('is-active',i===active));trigger.setAttribute('aria-activedescendant',`contact-category-option-${active}`);};
 const close=()=>{list.hidden=true;trigger.setAttribute('aria-expanded','false');trigger.removeAttribute('aria-activedescendant');};
 const open=()=>{list.hidden=false;trigger.setAttribute('aria-expanded','true');active=Math.max(0,options.findIndex(o=>o.value===select.value));highlight();};
 const choose=i=>{select.value=options[i].value;value.textContent=options[i].textContent;trigger.classList.add('has-value');trigger.removeAttribute('aria-invalid');[...list.children].forEach((item,j)=>item.setAttribute('aria-selected',String(i===j)));select.dispatchEvent(new Event('input',{bubbles:true}));close();trigger.focus();};
 options.forEach((option,i)=>{const item=document.createElement('div');item.id=`contact-category-option-${i}`;item.setAttribute('role','option');item.setAttribute('aria-selected','false');item.textContent=option.textContent;item.onpointerdown=e=>e.preventDefault();item.onclick=()=>choose(i);list.append(item);});
 trigger.onclick=()=>list.hidden?open():close();
 trigger.onkeydown=e=>{if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();if(list.hidden){open();if(e.key==='ArrowUp')active=options.length-1;}else active=e.key==='Home'?0:e.key==='End'?options.length-1:(active+(e.key==='ArrowDown'?1:-1)+options.length)%options.length;highlight();}else if(e.key==='Enter'||e.key===' '){e.preventDefault();list.hidden?open():choose(active);}else if(e.key==='Escape'){e.preventDefault();close();}else if(e.key==='Tab')close();};
 wrap.addEventListener('focusout',e=>{if(!wrap.contains(e.relatedTarget))close();});
 label.onclick=e=>{e.preventDefault();trigger.focus();};
 select.addEventListener('invalid',e=>{e.preventDefault();trigger.setAttribute('aria-invalid','true');trigger.focus();open();});
 select.hidden=true;
 const controller=new AbortController();document.addEventListener('pointerdown',e=>{if(!wrap.contains(e.target))close();},{signal:controller.signal});window.addEventListener('hashchange',()=>controller.abort(),{once:true});
}
