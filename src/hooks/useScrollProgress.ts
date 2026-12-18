import { useEffect, useState } from 'react';
export function useScrollProgress() {
 const [progress,setProgress]=useState(0); const [activeSection,setActiveSection]=useState('');
 useEffect(()=>{
  let ticking=false;
  const update=()=>{
   const max=document.documentElement.scrollHeight-window.innerHeight;
   setProgress(max>0?Math.min(Math.max(window.scrollY/max,0),1):0);
   const ids=['work','process','skills','accessibility','experience','about','contact']; let current='';
   for(const id of ids){const el=document.getElementById(id);if(el){const rect=el.getBoundingClientRect();if(rect.top<=window.innerHeight*.4&&rect.bottom>=120)current=id;}}
   setActiveSection(current);ticking=false;
  };
  const onScroll=()=>{if(!ticking){window.requestAnimationFrame(update);ticking=true;}};
  update();window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll,{passive:true});
  return()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);};
 },[]);
 return {progress,activeSection};
}