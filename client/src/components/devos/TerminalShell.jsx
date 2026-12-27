import React, {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {ArrowUpRight, ArrowRight, Maximize2, Minimize2, Terminal, CornerDownLeft} from 'lucide-react';
import {commandNames, routes, profile, projects, stack, personal, contributionList, jump, resumeHref} from './content';

const initial = [
  {cmd:'whoami',lines:['Yash Sharma','Full-stack developer · CSE @ NIT Jamshedpur']},
  {cmd:'help',lines:['Type a command or choose a shortcut.']}
];

export function TerminalShell({cycleTheme,onSurprise}) {
  const [entries,setEntries]=useState(initial);
  const [input,setInput]=useState('');
  const [history,setHistory]=useState([]);
  const [expanded,setExpanded]=useState(false);
  const cursor=useRef(null), inputRef=useRef(null), outputRef=useRef(null), expandRef=useRef(null);
  useEffect(()=>{if(outputRef.current)outputRef.current.scrollTop=outputRef.current.scrollHeight},[entries]);
  useEffect(()=>{
    if(!expanded)return;
    const before=document.body.style.overflow;
    document.body.style.overflow='hidden';inputRef.current?.focus();
    const dismiss=e=>{if(e.key==='Escape')setExpanded(false)};
    window.addEventListener('keydown',dismiss);
    return()=>{window.removeEventListener('keydown',dismiss);document.body.style.overflow=before;expandRef.current?.focus()};
  },[expanded]);

  const run=(raw)=>{
    const cmd=raw.trim();if(!cmd)return;
    const lower=cmd.toLowerCase();const [head,...rest]=lower.split(/\s+/);const arg=rest.join(' ');
    setInput('');setHistory(h=>[...h.slice(-99),cmd]);cursor.current=null;
    if(lower==='clear'){setEntries([]);return}
    let lines=[];
    if(lower==='help')lines=['whoami       about me','projects     open project workbench','stack        view tech stack','contributions · contact · resume · theme','ls · pwd · clear · history · fullscreen','↑ ↓ history / Tab autocomplete'];
    else if(lower==='whoami'||lower==='cat about.txt')lines=profile;
    else if(lower==='ls')lines=['projects/  stack/  contributions/  contact/','about.txt  stack.json  Resume.pdf'];
    else if(lower==='pwd')lines=['/home/yash/portfolio'];
    else if(lower==='projects'||lower==='./show-projects'){lines=projects.map(p=>p.name+' — '+p.type);setExpanded(false);jump('projects')}
    else if(lower==='stack'||lower==='cat stack.json'||lower==='skills'){lines=Object.entries(stack).map(([k,v])=>k+': '+v.map(x=>x.name).join(', '));if(lower==='stack'||lower==='skills'){setExpanded(false);jump('stack')}}
    else if(lower==='contributions'){lines=contributionList.slice(0,5).map(p=>p.repo+' '+p.prNumber+' · '+p.title);setExpanded(false);jump('contributions')}
    else if(lower==='contact'){lines=[personal.email,personal.github];setExpanded(false);jump('contact')}
    else if(lower==='resume'){window.open(resumeHref(),'_blank','noopener,noreferrer');lines=['Opening résumé…']}
    else if(lower==='theme'){cycleTheme();lines=['Accent switched.']}
    else if(lower==='surprise'){onSurprise();lines=['Achievement unlocked: curiosity.']}
    else if(lower==='fullscreen'){setExpanded(v=>!v);lines=['Shell display toggled. Esc to close.']}
    else if(lower==='history')lines=[...history,cmd].map((v,i)=>String(i+1).padStart(2,'0')+'  '+v);
    else if(head==='cd'&&routes[arg||'~']){setExpanded(false);jump(routes[arg||'~']);lines=['Opened /'+routes[arg||'~']];}
    else lines=['command not found: '+cmd,'Try help.'];
    setEntries(e=>[...e.slice(-39),{cmd,lines}]);
  };
  const onKey=e=>{
    if(e.key==='Tab'&&input.trim()){const m=commandNames.find(c=>c.startsWith(input.toLowerCase()));if(m&&m!==input){e.preventDefault();setInput(m);return}}
    if(e.key==='ArrowUp'){e.preventDefault();if(!history.length)return;cursor.current=Math.max(0,(cursor.current??history.length)-1);setInput(history[cursor.current])}
    if(e.key==='ArrowDown'){e.preventDefault();if(cursor.current===null)return;cursor.current=Math.min(history.length,cursor.current+1);setInput(history[cursor.current]||'')}
  }
  const shell = <div className={'os-term '+(expanded?'os-term-expanded':'')} role={expanded?'dialog':undefined} aria-modal={expanded||undefined} aria-label="Interactive terminal" onKeyDown={e=>{if(expanded&&e.key==='Tab'&&!input){const els=Array.from(e.currentTarget.querySelectorAll('button,input'));const n=els.indexOf(document.activeElement);if(n>=0&&((e.shiftKey&&n===0)||(!e.shiftKey&&n===els.length-1))){e.preventDefault();els[e.shiftKey?els.length-1:0].focus()}}}}>
    <div className="os-term-bar"><div className="os-term-dots"><i/><i/><i/></div><span><Terminal size={14}/> yash@dev-os: ~</span><button ref={expandRef} onClick={()=>setExpanded(v=>!v)} aria-label={expanded?'Exit fullscreen terminal':'Expand terminal'}>{expanded?<Minimize2 size={16}/>:<Maximize2 size={16}/>}</button></div>
    <div className="os-term-log" ref={outputRef} role="log" aria-label="Terminal output" tabIndex={0}>
      <p className="os-term-greeting"><span>●</span> Session connected <span className="os-dim">· browser shell</span></p>
      {entries.map((entry,i)=><div key={i} className="os-term-entry"><p><span className="os-prompt">guest@yash</span><span className="os-dim">:~$</span> <b>{entry.cmd}</b></p>{entry.lines.map((line,j)=><div className="os-term-result" key={j}>{line}</div>)}</div>)}
    </div>
    <form className="os-term-form" onSubmit={e=>{e.preventDefault();run(input)}}><label htmlFor="os-terminal-input"><span>guest@yash</span>:~$</label><input ref={inputRef} id="os-terminal-input" aria-label="Terminal command" value={input} onChange={e=>setInput(e.target.value)} onKeyDown={onKey} placeholder="type a command…" autoComplete="off" spellCheck={false}/><button aria-label="Run command"><CornerDownLeft size={17}/></button></form>
    <div className="os-quick-run"><button onClick={()=>run('./show-projects')}><span>$</span> ./show-projects <ArrowUpRight size={12}/></button><button onClick={()=>run('cat stack.json')}><span>$</span> cat stack.json <ArrowRight size={12}/></button><button onClick={()=>run('clear')} aria-label="Clear terminal">clear</button></div>
  </div>;
  return expanded ? createPortal(shell, document.querySelector('.dev-os')) : shell;
}
