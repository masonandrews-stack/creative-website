import fs from 'node:fs/promises';import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url),source=new URL('public/storylab/',root),dest=new URL('dist/storylab/',root),vendor=new URL('vendor/',dest);
await fs.mkdir(vendor,{recursive:true});
for(const [from,to]of [['node_modules/fflate/esm/browser.js','fflate.mjs'],['node_modules/pdfjs-dist/build/pdf.min.mjs','pdf.mjs'],['node_modules/pdfjs-dist/build/pdf.worker.min.mjs','pdf.worker.mjs'],['node_modules/fflate/LICENSE','fflate-LICENSE.txt'],['node_modules/pdfjs-dist/LICENSE','PDFjs-LICENSE.txt']])await fs.copyFile(new URL(from,root),new URL(to,vendor));
const files=(await fs.readdir(source)).filter(f=>f.endsWith('.mjs')||f.endsWith('.html')||f.endsWith('.css')||f.endsWith('.json'));
const contents=new Map(await Promise.all(files.map(async f=>[f,await fs.readFile(new URL(f,source),'utf8')]))),rev=createHash('sha256').update([...contents.values()].join('\n')).digest('hex').slice(0,12);
for(const [file,text]of contents){let out=text;
 if(file==='index.html')out=out.replace('./entry.mjs','./entry.mjs?rev='+rev).replace('./studio.css','./studio.css?rev='+rev);
 if(file.endsWith('.mjs'))out=out.replace(/from (['"])(\.\/[^'"?]+\.mjs)\1/g,(_,q,p)=>`from ${q}${p}?rev=${rev}${q}`).replace(/import (['"])(\.\/[^'"?]+\.mjs)\1/g,(_,q,p)=>`import ${q}${p}?rev=${rev}${q}`);
 await fs.writeFile(new URL(file,dest),out);
}
console.log('Built hosted STORYLAB with private browser storage; asset revision',rev);
