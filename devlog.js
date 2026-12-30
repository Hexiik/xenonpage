"use strict";
const $=id=>document.getElementById(id);
const posts=[...DEVLOG_POSTS].sort((a,b)=>b.date.localeCompare(a.date));
const dateText=date=>new Intl.DateTimeFormat("en-GB",{dateStyle:"medium",timeZone:"UTC"}).format(new Date(date+"T00:00:00Z"));
let active="All";
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const urlFor=id=>"devlog.html?post="+encodeURIComponent(id);
function screen(post){const n=el("div","screen"),img=el("img");img.src=post.image;img.alt=post.alt||post.title;img.loading="lazy";if(post.imageFit==="contain")n.classList.add("screen-logo");n.append(img);return n}
function meta(post){return el("p","meta",dateText(post.date)+" / "+post.category)}
function renderList(){
 const q=$("search").value.trim().toLowerCase();
 const found=posts.filter(p=>(active==="All"||p.category===active)&&[p.title,p.summary,p.category,...p.body].join(" ").toLowerCase().includes(q));
 const list=$("entries");list.replaceChildren();
 for(const post of found){
  const link=el("a","entry");link.href=urlFor(post.id);
  const c=el("div","entry-content");c.append(meta(post),el("h3","",post.title),el("p","summary",post.summary),el("span","read","Read entry ↗"));
  link.append(screen(post),c);list.append(link);
 }
 if(!found.length)list.append(el("p","empty","No matching devlogs."));
 for(const button of $("filters").children)button.setAttribute("aria-pressed",String(button.dataset.category===active));
}
function init(){
 const id=new URLSearchParams(location.search).get("post");
 if(id){
  $("intro").hidden=true;$("archive").hidden=true;
  const article=$("article");article.hidden=false;
  const back=el("a","back","← All devlogs");back.href="devlog.html";article.append(back);
  const post=posts.find(p=>p.id===id);
  if(!post){article.append(el("h1","","Entry not found"));return}
  document.title=post.title+" — Xenon-17";
  article.append(meta(post),el("h1","",post.title),el("p","summary",post.summary),screen(post));
  const body=el("div","body");
  post.body.forEach((para,index)=>{
   body.append(el("p","",para));
   if(post.illustration && index+1===post.illustration.afterParagraph){
    const figure=el("figure","article-illustration"),img=el("img");
    img.src=post.illustration.src;img.alt=post.illustration.alt;img.loading="lazy";
    figure.append(img,el("figcaption","",post.illustration.caption));body.append(figure);
   }
  });
  article.append(body);
 }else{
  for(const category of ["All",...new Set(posts.map(p=>p.category))]){
   const b=el("button","filter",category);b.type="button";b.dataset.category=category;b.addEventListener("click",()=>{active=category;renderList()});$("filters").append(b);
  }
  $("search").addEventListener("input",renderList);renderList();
 }
}
init();
