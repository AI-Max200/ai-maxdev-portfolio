import {heading,esc} from '../ui.mjs';
function history(label,items){
 return `<section class="history"><h2>${label}</h2><div>${items.length?items.map(item=>`<article>${item.period?'<small>'+esc(item.period)+'</small>':''}<h3>${esc(item.title)}</h3><p>${esc(item.text)}</p></article>`).join(''):'<p>工作经历暂未公开。</p>'}</div></section>`;
}
export function about({profile:p}){
 return `${heading('关于我')}<div class="bio"><h2>${esc(p.fullName || p.name)} <span>${esc(p.role)}</span></h2><p>${esc(p.intro)}</p></div>
 ${history('工作简历',p.resume)}${history('个人成长',p.growth)}`;
}
