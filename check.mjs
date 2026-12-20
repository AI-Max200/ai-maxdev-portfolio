import {readFileSync,existsSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import {contact} from './src/pages/contact.mjs';
import {articles} from './src/pages/articles.mjs';
import {projects} from './src/pages/projects.mjs';
const files=readdirSync('dist').filter(f=>f.endsWith('.html'));
for(const f of files){
 const html=readFileSync('dist/'+f,'utf8');
 assert.equal(html.match(/<h1>/g)?.length,1,f);
 assert.equal(html.split('<nav')[1].split('</nav>')[0].match(/<a /g).length,5);
 assert(!html.includes('$'+'{') && !html.includes('\u00a3'+'{'),f);
 for(const [,link] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  if(/^(https:|mailto:|tel:)/.test(link))continue;
  const [path,hash]=link.split('#');
  assert(existsSync('dist/'+path),f+' missing '+path);
  if(hash)assert(readFileSync('dist/'+path,'utf8').includes('id="'+hash+'"'));
 }
}
assert(articles({articles:[]}).includes('暂无公开文章'));
assert(projects({projects:[]}).includes('暂无公开项目'));
assert(contact({contact:{}}).includes('暂无公开联系方式'));
const fixture=contact({contact:{email:'test@example.org',phone:'123',wechat:'wx-example'}});
for(const value of ['mailto:test@example.org','tel:123','wx-example'])assert(fixture.includes(value));
console.log(files.length+' pages OK. Internal links, empty collections and optional channels passed.');
