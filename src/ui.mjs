export const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export const external = (url, text) => {
 if(new URL(url).protocol !== 'https:') throw Error('请使用 HTTPS 链接');
 return `<a class="out" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${text}</a>`;
};
export const heading = (cn) => `<h1>${esc(cn)}</h1>`;
export const prose = parts => parts.map(([title,body])=>`<section><h3>${esc(title)}</h3><p>${esc(body)}</p></section>`).join('');
export const pages = {index:'首页',about:'关于我',articles:'文章',projects:'项目',contact:'联系我'};
export function layout(page,content,{profile,contact},title=pages[page]){
 const name=esc(profile.name);
 const links=Object.entries(pages).map(([id,label])=>`<a href="${id}.html" ${id===page?'aria-current="page"':''}><span>${label}</span></a>`).join('');
 return `<!doctype html>
<html lang="zh-CN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${name} · ${esc(profile.role)} · ${esc(title)}">
<title>${esc(title)} · ${name}</title>
<link rel="stylesheet" href="base.css"><link rel="stylesheet" href="pages.css">
<link rel="stylesheet" href="navigation.css">
<script defer src="vendor/gsap.min.js"></script>
<script defer src="navigation.js"></script><script defer src="motion.js"></script>
${page==='articles'?'<script defer src="interactions.js"></script>':''}
${page==='index'?'<script defer src="principles.js"></script>':''}</head>
<body><header class="wrap"><nav id="nav" aria-label="主导航">${links}</nav>
</header>
<main class="wrap ${page}">${content}</main>
<footer class="wrap"><small>© ${name}</small>${contact.github?external(contact.github,'GitHub'):''}</footer>
</body></html>`;
}
