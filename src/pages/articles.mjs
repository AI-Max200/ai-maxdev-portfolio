import {esc,heading,prose} from '../ui.mjs';
export function articleList(items, detailed=false){
 if (!items.length) return '<p>暂无公开文章</p>';
 return items.map(a=>`<a class="story" data-category="${esc(a.category)}" href="post-${a.slug}.html"><div>
 <div class="meta">${esc(a.category)}${a.sample?'<span>示例</span>':''}${a.date?'<time>'+esc(a.date)+'</time>':''}</div>
 <h3>${esc(a.title)}</h3>${detailed?'<div class="tags">'+(a.tags||[]).map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>':''}</div></a>`).join('');
}
export function articles({articles}){
 const categories = [...new Set(articles.map(a=>a.category))];
 return heading('文章') + (articles.length?`<div class="filters" hidden>
 <input type="search" aria-label="搜索文章" placeholder="搜索文章或标签">
 <select aria-label="文章分类"><option value="">全部分类</option>${categories.map(c=>'<option>'+esc(c)+'</option>').join('')}</select>
 </div>`:'')+articleList(articles,true)+
 '<div class="empty" hidden><p role="status">没有匹配的文章</p><button>清空筛选</button></div>';
}
export function post(article){
 return `<article class="reading"><a href="articles.html">← 全部文章</a>
 <h1>${esc(article.title)}</h1><div class="meta">${esc(article.category)} ${article.sample?'· 示例文章':esc(article.date||'')}</div>
 ${prose(article.sections)}</article>`;
}
