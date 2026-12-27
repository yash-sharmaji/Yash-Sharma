import React,{useEffect,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
import {motion,useReducedMotion} from 'framer-motion';
import {Lock,Unlock,X,RefreshCw,Terminal} from 'lucide-react';

// Browser-only model of owner-checked acquisition, release and lease expiry.
export function LockLab({onClose}){
  const [lease,setLease]=useState(null),[now,setNow]=useState(Date.now()),[logs,setLogs]=useState(['Resource available.']);
  const dialog=useRef(null),close=useRef(null),reduced=useReducedMotion();
  const addLog=line=>setLogs(v=>[...v.slice(-19),line]);
  useEffect(()=>{const prior=document.activeElement,old=document.body.style.overflow;document.body.style.overflow='hidden';close.current?.focus();const key=e=>{if(e.key==='Escape')onClose();if(e.key==='Tab'){const nodes=Array.from(dialog.current?.querySelectorAll('button:not(:disabled)')||[]);const i=nodes.indexOf(document.activeElement);if(nodes.length&&((e.shiftKey&&i<=0)||(!e.shiftKey&&i===nodes.length-1))){e.preventDefault();nodes[e.shiftKey?nodes.length-1:0]?.focus()}}};window.addEventListener('keydown',key);return()=>{window.removeEventListener('keydown',key);document.body.style.overflow=old;prior?.focus?.()}},[]);
  useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),100);return()=>clearInterval(t)},[]);
  useEffect(()=>{if(lease&&now>=lease.expires){setLease(null);addLog('EXPIRED · Lease released automatically.')}},[lease,now]);
  const acquire=client=>{const time=Date.now();if(lease&&lease.expires>time){addLog('CONFLICT · '+client+' rejected; lease held by '+lease.client+'.');return}setNow(time);setLease({client,expires:time+5000});addLog('ACQUIRED · '+client+' — SET NX PX 5000')};
  const release=client=>{if(!lease||lease.expires<=Date.now()){setLease(null);addLog('NO KEY · Resource already available.');return}if(lease.client!==client){addLog('DENIED · '+client+' cannot delete another owner’s lease.');return}setLease(null);addLog('RELEASED · Owner token matched. Lease deleted.')};
  const ttl=lease?Math.max(0,lease.expires-now):0;
  return createPortal(<div className="os-overlay os-lab-overlay" onClick={onClose}><motion.div className="os-lab" role="dialog" aria-modal="true" aria-label="Redis lock simulator" ref={dialog} onClick={e=>e.stopPropagation()} initial={reduced?false:{opacity:0,scale:.97,y:12}} animate={{opacity:1,scale:1,y:0}}>
    <div className="os-lab-top"><div><span className="os-section-path"><Terminal size={14}/> sharex / mutex.lab</span><h3>Redis lock simulator</h3></div><button ref={close} aria-label="Close simulator" onClick={onClose}><X size={20}/></button></div>
    <p className="os-lab-description">Client-side simulation of an owner-checked lease. Try acquiring the same resource from both clients before the five-second lease expires.</p>
    <div className="os-lab-state"><div>{lease?<Lock size={22}/>:<Unlock size={22}/>}<span><small>GPU RESOURCE</small><strong>{lease?'Locked by '+lease.client:'Available'}</strong></span></div><span className="os-lab-ttl">{(ttl/1000).toFixed(1)}s</span><div className="os-lab-meter"><i style={{width:(ttl/50)+'%'}}/></div></div>
    <div className="os-lab-clients">{['Client A','Client B'].map(client=><div key={client}><strong>{client}</strong><button className="os-btn os-btn-primary" onClick={()=>acquire(client)}>Acquire</button><button className="os-btn os-btn-outline" onClick={()=>release(client)}>Release</button></div>)}</div>
    <div className="os-lab-log" role="log" aria-label="Redis simulator events">{logs.map((l,i)=><p key={i}><span>$</span> {l}</p>)}</div><button className="os-btn os-btn-outline" onClick={()=>{setLease(null);setLogs(['Resource available.'])}}><RefreshCw size={15}/> Reset</button>
  </motion.div></div>,document.querySelector('.dev-os'))
}
