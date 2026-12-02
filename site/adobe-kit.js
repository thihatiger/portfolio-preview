const pending = new Map();
export function loadAdobeKit(id,extension='js'){
 const key=id+'.'+extension;
 if(pending.has(key))return pending.get(key);
 const task=new Promise((resolve,reject)=>{
  const tag=document.createElement(extension==='js'?'script':'link');
  const timeout=setTimeout(()=>reject(new Error('接続がタイムアウトしました。もう一度接続してください')),60000);
  const done=()=>{clearTimeout(timeout);resolve()};
  const fail=()=>{clearTimeout(timeout);reject(new Error('Adobe Fontsを取得できません。Webプロジェクトの設定を確認してください'))};
  if(extension==='js'){
   tag.src=`https://use.typekit.net/${id}.js?v=${Date.now()}`;tag.async=true;
   tag.onload=()=>{if(!window.Typekit){fail();return}window.Typekit.load({async:true,active:done,inactive:fail})};
  }else{tag.rel='stylesheet';tag.href=`https://use.typekit.net/${id}.css`;tag.onload=done}
  tag.onerror=fail;document.head.appendChild(tag);
 });
 pending.set(key,task);task.catch(()=>pending.delete(key));return task;
}
