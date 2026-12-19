import {useEffect, useRef, useState} from 'react';
import logos from './logos.json';

// Each replacement uses a customer that is not already visible.
const initial = ['Asana','Bedrock','Carbon3D','Convex','Eventim','Factory','Framer','Luma AI'];
const sizes = {'Asana':18,'Bedrock':16,'Cal.com':18,'Carbon3D':18,'Convex':14,'Eventim':32,'Factory':18,'Framer':20,'Hapn':20,'Luma AI':21,'M1 Finance':21.5,'Monks':20,'Plex':20,'Unkey':18,'Vapi':16,'Zed Industries':20};
function Logo({name, leaving=false, entering=false}) {
 const asset=logos[name];
 return <div className={`logo ${leaving?'leaving':''} ${entering?'entering':''}`} style={{'--logo-height':`${sizes[name]}px`}} dangerouslySetInnerHTML={{__html:asset.html}}/>;
}
function Tile({name}) {
 const previous=useRef(name);
 const [outgoing,setOutgoing]=useState(null);
 const [entering,setEntering]=useState(false);
 useEffect(()=>{
  if(previous.current===name)return;
  setOutgoing(previous.current);previous.current=name;setEntering(true);
  const timer=setTimeout(()=>{setOutgoing(null);setEntering(false)},500);
  return ()=>clearTimeout(timer);
 },[name]);
 const asset=logos[name];
 return <div className="tile">
  {outgoing&&<Logo key={outgoing} name={outgoing} leaving/>}
  <Logo key={name} name={name} entering={entering}/>
  <a href={asset.href} target={asset.target||undefined} rel={asset.target?'noopener noreferrer':undefined} aria-label={name}/>
 </div>;
}
export default function App(){
 const [visible,setVisible]=useState(initial);
 useEffect(()=>{
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let timer;
  const start=()=>{
   clearInterval(timer);
   if(motion.matches)return;
   timer=setInterval(()=>setVisible(current=>{
    const available=Object.keys(logos).filter(name=>!current.includes(name));
    const next=[...current];next[Math.floor(Math.random()*next.length)]=available[Math.floor(Math.random()*available.length)];return next;
   }),4000);
  };
  start();motion.addEventListener('change',start);
  return ()=>{clearInterval(timer);motion.removeEventListener('change',start)};
 },[]);
 return <main><section className="customer-proof" aria-label="Customer proof"><div className="proof-layout">
  <figure>
   <svg className="quote-mark" width="27" height="20" viewBox="0 0 27 20" fill="none" aria-hidden="true"><path d="M11.4 17.27c0 1.5-1.22 2.73-2.74 2.73H2.75A2.74 2.74 0 0 1 0 17.27v-6.56c0-.9.26-1.8.76-2.55L5.88.27a.6.6 0 0 1 .5-.27h3.49c.45 0 .74.49.51.88L5.73 8.95h2.93a2.74 2.74 0 0 1 2.75 2.72zm15.6 0c0 1.5-1.23 2.73-2.75 2.73h-5.91a2.74 2.74 0 0 1-2.75-2.73v-6.56c0-.9.26-1.8.76-2.55L21.47.27a.6.6 0 0 1 .5-.27h3.49c.45 0 .74.49.51.88l-4.65 8.07h2.93A2.74 2.74 0 0 1 27 11.67z" fill="currentColor"/></svg>
   <blockquote>“The beautiful thing about Axiom is it just works. No complications, no rubbish. It's way quicker to find that one thing you want to do.”</blockquote>
   <figcaption><span>Bailey Pumfleet</span><span>Co-founder &amp; CEO of Cal.com</span></figcaption>
  </figure>
  <div className="customers"><p>Powering machine data at scale for</p><div className="logo-grid">{visible.map((name,i)=><Tile key={i} name={name}/>)}</div></div>
 </div></section></main>;
}
