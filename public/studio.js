"use strict";
const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const menu = one('#menu');
function toggleMenu(open){
  menu.setAttribute('aria-expanded',open);
  menu.textContent=open?'Close':'Menu';
  one('#links').classList.toggle('open',open);
}
menu.onclick=()=>toggleMenu(menu.getAttribute('aria-expanded')==='false');
one('#links').onclick=()=>toggleMenu(false);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && one('#links').classList.contains('open')){ toggleMenu(false); menu.focus(); }
});
if(one('#features')){
  const story=one('#story');
  const slides=[
    ['peak',story.querySelector('p').textContent,story.querySelector('h1').innerHTML,story.querySelector('.lead').textContent],
    ['lake','Digital strategy','From first visit<br><em>to first call.</em>','Give customers a clear path from exploring your services to getting a quote or booking a call.'],
    ['night','Website care','Support that<br><em>stays with you.</em>','Keep your site current after launch with ongoing reviews, content updates and technical support.']
  ];
  let index=0;
  all('.controls button').forEach((btn,i)=>btn.onclick=()=>{
    index=(index+(i?1:2))%3;
    const [image,label,title,copy]=slides[index];
    one('.vista').src='/'+image+'.webp';
    one('#num').textContent='0'+(index+1);
    one('.controls b').style.setProperty('--slide',(index+1)*100/3+'%');
    story.querySelector('p').textContent=label;
    story.querySelector('h1').innerHTML=title;
    story.querySelector('.lead').textContent=copy;
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)story.animate([{opacity:.3,transform:'translateY(8px)'},{opacity:1}],{duration:350});
  });
  const choices=all('.choices button');
  const demos=all('.sample article');
  choices.forEach((button,i)=>button.onclick=()=>{
    choices.forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);demos[j].hidden=i!==j;});
  });
  one('#include').onclick=()=>{
    const goal=one('#project-intake textarea');
    const feature=one('.choices [aria-pressed=true] span').firstChild.textContent;
    const line='Interested in '+feature.toLowerCase()+'.';
    if(!goal.value.includes(line)){
      goal.value=[goal.value,line].filter(Boolean).join('\n');
      goal.dispatchEvent(new Event('input',{bubbles:true}));
    }
  };
  function options(id,items,onSelect){
    const group=one(id);
    items.forEach((item,i)=>{
      const btn=document.createElement('button');
      btn.textContent=item;
      btn.onclick=()=>{
        for(const b of group.children)b.setAttribute('aria-pressed',btn===b);
        onSelect(item,i);
      };
      group.append(btn);
    });
    group.firstChild.click();
  }
  let day,time;
  function updateMeeting(){ one('#meeting').textContent='Preview · '+day+' at '+time; }
  const dates=Array.from({length:4},(_,i)=>{
    const date=new Date();
    date.setDate(date.getDate()+i+1);
    return date.toLocaleDateString('en-US',{month:'short',day:'numeric'});
  });
  options('#days',dates,d=>{day=d;updateMeeting()});
  options('#times',['9:00 AM','11:30 AM','2:00 PM'],t=>{time=t;updateMeeting()});
  options('#track',['Design','Build','Handover'],(_,i)=>{
    one('#status').textContent=['Complete · Planting plan approved.','In progress · Review the paving samples.','Upcoming · Schedule your final walkthrough.'][i];
  });
  function quote(){
    const rooms=Number(one('#rooms').value);
    one('#count').value=rooms;
    one('#total').value='Estimated cost · $'+(80+30*rooms+(one('#deep').checked?75:0));
  }
  one('#rooms').oninput=one('#deep').onchange=quote;
}
