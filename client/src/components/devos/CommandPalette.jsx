import React, {useEffect, useRef, useState} from 'react';
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion';
import {Search, Command, ChevronRight, X, CornerDownLeft} from 'lucide-react';

export function CommandPalette({open,onClose,items}) {
  const [query,setQuery]=useState(''),[active,setActive]=useState(0);
  const input=useRef(null), list=useRef(null), prior=useRef(null);const reduced=useReducedMotion();
  const matches=items.filter(i=> (i.title+' '+(i.keywords||'')).toLowerCase().includes(query.toLowerCase()));
  useEffect(()=>{if(open){prior.current=document.activeElement;setQuery('');setActive(0);requestAnimationFrame(()=>input.current?.focus());const old=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=old;prior.current?.focus?.()}}},[open]);
  useEffect(()=>{list.current?.querySelector('[data-active="true"]')?.scrollIntoView({block:'nearest'})},[active,query]);
  function select(item){if(!item)return;onClose();item.action()}
  function key(e){
    if(e.key==='Escape'){e.preventDefault();onClose()}
    if(e.key==='ArrowDown'){e.preventDefault();setActive(v=>Math.min(Math.max(matches.length-1,0),v+1))}
    if(e.key==='ArrowUp'){e.preventDefault();setActive(v=>Math.max(0,v-1))}
    if(e.key==='Enter'){e.preventDefault();select(matches[active])}
    if(e.key==='Tab'){e.preventDefault();setActive(v=>matches.length?(v+(e.shiftKey?-1:1)+matches.length)%matches.length:0)}
  }
  return <AnimatePresence>{open&&<motion.div className="os-overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}>
    <motion.div className="os-palette" role="dialog" aria-modal="true" aria-label="Command palette" onClick={e=>e.stopPropagation()} initial={reduced?false:{scale:.97,y:-12}} animate={{scale:1,y:0}} exit={reduced?undefined:{scale:.97,y:-8}} onKeyDown={key}>
      <div className="os-palette-top"><Search size={21}/><input aria-label="Search commands" role="combobox" aria-expanded="true" aria-controls="os-command-results" aria-autocomplete="list" aria-activedescendant={matches[active]?'os-option-'+active:undefined} ref={input} value={query} onChange={e=>{setQuery(e.target.value);setActive(0)}} placeholder="Jump to anything…"/><button aria-label="Close palette" onClick={onClose}><X size={18}/></button></div>
      <div className="os-palette-results" ref={list} id="os-command-results" role="listbox" aria-label="Commands">{matches.map((item,i)=><button id={'os-option-'+i} role="option" aria-selected={active===i} data-active={active===i} key={item.title} onMouseEnter={()=>setActive(i)} onClick={()=>select(item)}><item.icon size={18}/><span>{item.title}</span><small>{item.hint||''}</small><ChevronRight size={16}/></button>)}{!matches.length&&<p>No commands found.</p>}</div>
      <div className="os-palette-footer"><span><Command size={13}/> K / Esc</span><span>↑ ↓ Navigate</span><span><CornerDownLeft size={13}/> Run</span></div>
    </motion.div>
  </motion.div>}</AnimatePresence>
}
