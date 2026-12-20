import {desk} from '../desk.mjs';
import {esc} from '../ui.mjs';

function section(id,title,rows) {
  if(!rows.length) return '';
  return `<section class="listing"><div class="list-title"><h2>${title}</h2>
    <a href="${id}.html" aria-label="全部${title.slice(-2)}">全部 <span aria-hidden="true">→</span></a></div>${rows.join('')}</section>`;
}

export function home({profile,articles,projects}) {
  const posts = articles.slice(0,3).map(a => `
    <a class="post-row" href="post-${a.slug}.html">
      <span>${esc(a.title)}</span>
      <small>${a.sample?'示例':esc(a.date||'')}</small>
    </a>`);
  const work = projects.slice(0,3).map((p,i) => `
    <a class="work-row" href="projects.html#project-${i}">
      <div><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>
      <div class="tags">${p.tags.map(t=>'<span>'+esc(t)+'</span>').join('')}</div></div>
      <span class="open" aria-hidden="true">↗</span>
    </a>`);
  return `<div class="hero"><div class="intro">
    <h1>我是 <em>${esc(profile.name)}</em></h1>
    <p class="role">${esc(profile.role)}</p>
    <button type="button" disabled class="principles">${profile.principles.map(text=>'<span>'+esc(text)+'</span>').join('')}</button>
  </div>${desk}</div><div class="overview">
  ${section('articles','近期文章',posts)}
  ${section('projects','精选项目',work)}</div>`;
}
