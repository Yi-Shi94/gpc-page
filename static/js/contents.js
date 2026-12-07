document.addEventListener('DOMContentLoaded',()=>{
 const root=document.querySelector('.floating-contents'),button=document.getElementById('contents-toggle'),panel=document.getElementById('floating-contents-panel');
 if(!root||!button||!panel)return;
 const wide=window.matchMedia('(min-width:1600px)'),links=[...panel.querySelectorAll('a')],targets=links.map(link=>({link,target:document.querySelector(link.hash)})).filter(item=>item.target);
 const setOpen=open=>{panel.hidden=!open;button.setAttribute('aria-expanded',String(open));};
 const resize=()=>setOpen(wide.matches);resize();wide.addEventListener('change',resize);
 button.addEventListener('click',()=>{const open=panel.hidden;setOpen(open);if(open)links[0]?.focus();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!wide.matches&&!panel.hidden){setOpen(false);button.focus();}});
 document.addEventListener('click',e=>{if(!wide.matches&&!root.contains(e.target))setOpen(false);});
 links.forEach(link=>link.addEventListener('click',()=>{if(!wide.matches){setOpen(false);const target=document.querySelector(link.hash);if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}}}));
 let scheduled=false;
 const update=()=>{scheduled=false;let active=null;for(const item of targets){if(item.target.getBoundingClientRect().top<=140)active=item;}links.forEach(link=>{if(active?.link===link)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});};
 window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update);}},{passive:true});window.addEventListener('resize',update);update();
});
