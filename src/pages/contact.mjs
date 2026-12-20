import {esc,heading,external} from '../ui.mjs';
export function contact({contact:c}){
 const rows=[
 ['邮箱',c.email, 'mailto:'],['电话',c.phone,'tel:'],['微信',c.wechat],['GitHub',c.github]
 ].filter(([,value])=>value);
 return heading('联系我')+(rows.map(([key,value,scheme])=>{
   let link=esc(value);
   if(scheme) link=`<a href="${scheme}${link}">${link}</a>`;
   if(key==='GitHub') link=external(value,esc(new URL(value).pathname.slice(1)));
   return `<div class="channel"><h2>${key}</h2>${link}</div>`;
 }).join('')||'<p>暂无公开联系方式。</p>');
}
