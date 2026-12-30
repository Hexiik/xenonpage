"use strict";
const latest = document.getElementById("latest");
for (const post of [...DEVLOG_POSTS].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3)) {
 const link=document.createElement("a");link.className="journal-row";link.href="devlog.html?post="+encodeURIComponent(post.id);
 const img=document.createElement("img");img.src=post.image;img.alt=post.alt||"";img.loading="lazy";if(post.imageFit==="contain")img.classList.add("journal-logo");
 const info=document.createElement("div");
 const meta=document.createElement("small");meta.textContent=post.date+" / "+post.category;
 const title=document.createElement("h3");title.textContent=post.title;
 const desc=document.createElement("p");desc.textContent=post.summary;
 const arrow=document.createElement("span");arrow.textContent="↗";arrow.setAttribute("aria-hidden","true");
 info.append(meta,title,desc);link.append(img,info,arrow);latest.append(link);
}
