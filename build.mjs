import {readFileSync,writeFileSync,cpSync,mkdirSync,readdirSync,unlinkSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {layout} from './src/ui.mjs';
import {home} from './src/pages/home.mjs';
import {about} from './src/pages/about.mjs';
import {articles,post} from './src/pages/articles.mjs';
import {projects} from './src/pages/projects.mjs';
import {contact} from './src/pages/contact.mjs';

process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const data={};
for(const key of ['profile','articles','projects','contact']){
 data[key]=JSON.parse(readFileSync('content/'+key+'.json','utf8').replace(/^\uFEFF/,''));
}
const files=new Map();
for(const [page,render] of Object.entries({index:home,about,articles,projects,contact})){
 files.set(page,layout(page,render(data),data));
}
for(const article of data.articles){
 const id='post-'+article.slug;
 if(!/^[a-z0-9-]+$/.test(article.slug)||files.has(id)) throw Error('文章 slug 必须唯一，使用小写英文、数字或连字符');
 files.set(id,layout('articles',post(article),data,article.title));
}
mkdirSync('dist',{recursive:true});
for(const file of readdirSync('dist')){
 if(/^post-[a-z0-9-]+[.]html$/.test(file) && !files.has(file.slice(0,-5))) unlinkSync('dist/'+file);
}
cpSync('public','dist',{recursive:true});
for(const [id,html] of files) writeFileSync('dist/'+id+'.html',html);
console.log('Generated '+files.size+' pages in dist');
