import {esc,heading,prose,external} from '../ui.mjs';
const tags = item=>`<div class="tags">${item.tags.map(tag=>'<span>'+esc(tag)+'</span>').join('')}</div>`;
export function projects({projects}){
 return heading('项目')+(projects.map((item,i)=>`<article class="case" id="project-${i}">
 <div><small>${esc(item.category)}</small><h2>${esc(item.name)}</h2>${tags(item)}
 ${item.url?external(item.url,'查看仓库'):''}</div>
 <div><p>${esc(item.description)}</p>${prose(item.details)}</div></article>`).join('')||'<p>暂无公开项目</p>');
}
