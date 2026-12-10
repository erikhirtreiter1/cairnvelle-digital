"use strict";
const compare=document.querySelector("#comparison"),range=document.querySelector("#compare-range"),out=document.querySelector("#compare-value");
if(compare&&range&&out){
 const buttons=[...document.querySelectorAll("[data-compare]")];
 const update=()=>{const value=Number(range.value);const after=100-value;compare.style.setProperty("--split",value+"%");out.value=after+"% redesigned";range.setAttribute("aria-valuetext",after+" percent redesigned, "+value+" percent original");buttons.forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.compare)===value)));const grip=compare.querySelector(".compare-grip");if(grip){grip.style.left=value===0?"36px":value===100?"-36px":"50%";}const before=compare.querySelector(".before-tag"),afterTag=compare.querySelector(".after-tag");if(before)before.hidden=value<8;if(afterTag)afterTag.hidden=value>92;};
 const set=v=>{range.value=String(Math.max(0,Math.min(100,Math.round(v))));update();};
 range.addEventListener("input",update);
 buttons.forEach(b=>b.addEventListener("click",()=>set(Number(b.dataset.compare))));
 let active=null,startX=0,startY=0,moved=false;
 const position=e=>{const rect=compare.getBoundingClientRect();set(100*(e.clientX-rect.left)/rect.width);};
 range.addEventListener("pointerdown",e=>{if(e.button!==0&&e.pointerType==="mouse")return;active=e.pointerId;startX=e.clientX;startY=e.clientY;moved=false;if(e.pointerType==="mouse"){e.preventDefault();range.focus({preventScroll:true});position(e);moved=true;range.setPointerCapture(e.pointerId);}});
 range.addEventListener("pointermove",e=>{if(active!==e.pointerId)return;const dx=Math.abs(e.clientX-startX),dy=Math.abs(e.clientY-startY);if(!moved&&dx>5&&dx>dy){moved=true;range.setPointerCapture(e.pointerId);}if(moved)position(e);});
 range.addEventListener("pointerup",e=>{if(active!==e.pointerId)return;if(moved||Math.abs(e.clientY-startY)<8)position(e);active=null;});
 range.addEventListener("pointercancel",()=>{active=null;});
 update();
}
const audit=document.querySelector("#audit-request"),url=document.querySelector("#audit-url"),intake=document.querySelector("#project-intake");
if(audit&&url&&intake){audit.addEventListener("click",e=>{if(!url.value.trim()||!url.checkValidity()||!/^https?:\/\//i.test(url.value.trim())){e.preventDefault();url.setCustomValidity("Enter a complete website address starting with https:// or http://.");url.reportValidity();return;}const site=intake.querySelector('input[data-label="Existing website"]'),goals=intake.querySelector('textarea[data-label="Project goals"]');if(site){site.value=url.value.trim();site.dispatchEvent(new Event("input",{bubbles:true}));}if(goals&&!goals.value.includes("preliminary website review")){goals.value=(goals.value?goals.value+"\n":"")+"I would like a preliminary website review.";goals.dispatchEvent(new Event("input",{bubbles:true}));}});url.addEventListener("input",()=>url.setCustomValidity(""));}
