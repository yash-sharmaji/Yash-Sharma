import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, ArrowDown, Command, Terminal, Folder, GitBranch, Code2, Mail, Sun, Moon, X, Search, ChevronRight, ExternalLink, Check, Copy, Play, Menu, Maximize2, Minimize2 } from 'lucide-react';
import { portfolioData as data } from '../data/portfolioData';
import { RedisLockVisualizer } from './RedisLockVisualizer';
import './terminal-portfolio.css';

const links = [
  { id:'home', label:'~', icon:Terminal },
  { id:'projects', label:'projects', icon:Folder },
  { id:'opensource', label:'contributions', icon:GitBranch },
  { id:'stack', label:'stack', icon:Code2 },
  { id:'contact', label:'contact', icon:Mail }
];
const cp = 'https://codeforces.com/profile/ysharma8502';
const lc = 'https://leetcode.com/u/sharma_ji_yash/';
const commands = ['help','whoami','ls','pwd','projects','contributions','skills','contact','resume','neofetch','clear','history','theme','matrix','cd projects','cd contributions','cd stack','cd contact','cat about.txt','cat skills.txt','fullscreen'];
const sections = {home:'home', '~':'home', '..':'home', projects:'projects', contributions:'opensource', opensource:'opensource', stack:'stack', skills:'stack', contact:'contact'};
const go = id => document.getElementById(id)?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
const external = {target:'_blank', rel:'noreferrer'};
const intro = ['yash@portfolio:~$ ./init','[ OK ] mounting portfolio','[ OK ] loading projects & contributions','[ OK ] shell ready'];
const about = 'Yash Sharma — CSE undergraduate at NIT Jamshedpur (2025–2029), full-stack developer, competitive programmer and open-source contributor.';
const projectLines = data.projects.map(p => p.title+' — '+p.tagline);
const skillsLines = Object.entries(data.techStack).map(([k,v])=>k+': '+v.map(x=>x.name).join(', '));

function Orbit({matrix}) {
  const canvas = useRef(null);
  const pointer = useRef({x:0,y:0});
  const reduced = useReducedMotion();
  useEffect(()=>{
    const el=canvas.current, ctx=el.getContext('2d'); if(!ctx)return;
    let w=0,h=0,frame=0,active=true, visible=true;
    const resize=()=>{const b=el.getBoundingClientRect(); w=b.width;h=b.height; const d=Math.min(devicePixelRatio||1,2);el.width=w*d;el.height=h*d;ctx.setTransform(d,0,0,d,0,0);};
    const ro=new ResizeObserver(resize);ro.observe(el);resize();
    const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting});io.observe(el);
    const points=[];
    for(let i=0;i<1050;i++){let y=1-2*(i+.5)/1050,a=i*2.399963229728653,r=Math.sqrt(1-y*y);points.push([Math.cos(a)*r,y,Math.sin(a)*r]);}
    const render=(ms)=>{
      if(!active)return;
      frame=requestAnimationFrame(render);
      if(!visible||document.hidden)return;
      const time=reduced?0:ms/1000, t=time*.23+pointer.current.x*.28, tilt=.27+pointer.current.y*.14, co=Math.cos(t),si=Math.sin(t),ct=Math.cos(tilt),st=Math.sin(tilt);
      const radius=Math.min(w*.39,h*.40),cx=w*.56,cy=h*.48;
      ctx.clearRect(0,0,w,h);
      const color=getComputedStyle(el).getPropertyValue('--orbit-rgb').trim()||'166, 207, 175';
      ctx.font='10px monospace';ctx.textAlign='center';
      for(let i=0;i<points.length;i++){let [x,y,z]=points[i];const xx=x*co-z*si, zz=x*si+z*co, yy=y*ct-zz*st, depth=y*st+zz*ct;
        const ripple=1+Math.sin(x*6+y*5+time*1.25)*.018;const p=radius*ripple*(1+depth*.10);
        ctx.fillStyle='rgba('+color+','+(depth>0?.28+depth*.62:.07+(.8+depth)*.07)+')';
        if(matrix||i%13===0)ctx.fillText((i+Math.floor(time*2))%2?'1':'0',cx+xx*p,cy+yy*p);
        else {ctx.beginPath();ctx.arc(cx+xx*p,cy+yy*p,depth>0?1.4:.8,0,Math.PI*2);ctx.fill();}
      }
      ctx.strokeStyle='rgba('+color+',.18)';ctx.lineWidth=1;
      for(let n=0;n<3;n++){ctx.beginPath();ctx.ellipse(cx,cy,radius*1.25,radius*(.26+n*.12),-.35+n*.48,0,Math.PI*2);ctx.stroke();}
      ctx.fillStyle='rgba('+color+',.68)';ctx.textAlign='left';ctx.fillText('x: '+(pointer.current.x).toFixed(2)+'   y: '+pointer.current.y.toFixed(2),18,h-60);
    };
    frame=requestAnimationFrame(render);
    return()=>{active=false;cancelAnimationFrame(frame);ro.disconnect();io.disconnect()};
  },[matrix,reduced]);
  return <canvas className="tp-orbit" ref={canvas} aria-hidden="true" onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();pointer.current={x:2*(e.clientX-r.left)/r.width-1,y:2*(e.clientY-r.top)/r.height-1}}} onPointerLeave={()=>{pointer.current={x:0,y:0}}}/>;
}

function Reveal({children,className=''}) {
  const reduce=useReducedMotion();
  return <motion.div className={className} initial={reduce?false:{opacity:0,y:26}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.10}} transition={{duration:.55,ease:[.22,1,.36,1]}}>{children}</motion.div>;
}

function SectionTitle({path,title,description}) {
  return <Reveal className="tp-section-title"><div className="tp-path">~/ {path} <span>›</span></div><div><h2>{title}<span className="tp-period">.</span></h2>{description&&<p>{description}</p>}</div></Reveal>;
}

export function TerminalPortfolio() {
  const reduced=useReducedMotion();
  const [theme,setTheme]=useState(()=>{try{return localStorage.getItem('portfolio-terminal-theme')==='light'?'light':'dark'}catch{return 'dark'}});
  const [boot,setBoot]=useState(()=>{try{return !sessionStorage.getItem('portfolio-shell-booted')}catch{return true}});
  const [bootLine,setBootLine]=useState(0);
  const [matrix,setMatrix]=useState(false);
  const [expanded,setExpanded]=useState(false);
  const [input,setInput]=useState('');
  const [log,setLog]=useState([{cmd:'whoami',lines:[about]},{cmd:'help',lines:['Try ls, projects, skills, contributions, contact or neofetch.']}]);
  const [history,setHistory]=useState([]);
  const cursor=useRef(null);
  const [cwd,setCwd]=useState('~');
  const [palette,setPalette]=useState(false);
  const [query,setQuery]=useState('');
  const [mobile,setMobile]=useState(false);
  const [active,setActive]=useState('home');
  const [selected,setSelected]=useState(data.projects[0].id);
  const [sim,setSim]=useState(false);
  const [stack,setStack]=useState('Frontend');
  const [showAll,setShowAll]=useState(false);
  const [copied,setCopied]=useState(false);
  const [message,setMessage]=useState({name:'',email:'',subject:'',message:''});
  const [contactStatus,setContactStatus]=useState({text:'',type:''});
  const inputRef=useRef(null),logRef=useRef(null),paletteInput=useRef(null),paletteButton=useRef(null);
  const selectedProject=data.projects.find(p=>p.id===selected)||data.projects[0];
  const toggleTheme=()=>setTheme(t=>t==='dark'?'light':'dark');
  const finishBoot=()=>{setBoot(false);try{sessionStorage.setItem('portfolio-shell-booted','1')}catch{}};

  useEffect(()=>{try{localStorage.setItem('portfolio-terminal-theme',theme)}catch{}},[theme]);
  useEffect(()=>{
    if(!boot)return;
    if(reduced){finishBoot();return;}
    const timers=intro.map((_,i)=>setTimeout(()=>setBootLine(i+1),i*260));
    timers.push(setTimeout(finishBoot,1370));
    return()=>timers.forEach(clearTimeout);
  },[boot,reduced]);
  useEffect(()=>{const onKey=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setPalette(v=>!v)}if(e.key==='Escape'){setPalette(false);setMobile(false);setSim(false);setExpanded(false);finishBoot()}};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[]);
  useEffect(()=>{if(palette){setQuery('');paletteInput.current?.focus()}},[palette]);
  useEffect(()=>{const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)setActive(e.target.id)},{rootMargin:'-22% 0px -58% 0px'});links.forEach(x=>{const node=document.getElementById(x.id);if(node)observer.observe(node)});return()=>observer.disconnect()},[]);
  useEffect(()=>{if(logRef.current)logRef.current.scrollTop=logRef.current.scrollHeight},[log]);
  useEffect(()=>{if(expanded){inputRef.current?.focus();const previous=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=previous}}},[expanded]);
  useEffect(()=>{if(!copied)return;const timer=setTimeout(()=>setCopied(false),1600);return()=>clearTimeout(timer)},[copied]);

  function run(raw) {
    const command=raw.trim();if(!command)return;
    const normalized=command.toLowerCase(), [head,...rest]=normalized.split(/\s+/),arg=rest.join(' ').replace(/^\.\//,'').replace(/\/$/,'');
    setHistory(prev=>[...prev,command]);cursor.current=null;setInput('');
    if(head==='clear'){setLog([]);return;}
    let lines=[];
    if(head==='help')lines=['Commands: whoami · ls · pwd · cd <section> · cat <file>','projects · contributions · skills · contact · resume','neofetch · theme · matrix · fullscreen · history · clear','↑ / ↓ command history · Tab autocomplete · Ctrl/⌘ K command menu'];
    else if(head==='whoami'||normalized==='cat about.txt')lines=[about,'Second rank — Code Conqueror India 2026. Pupil on Codeforces.'];
    else if(head==='ls')lines=['projects/    contributions/    stack/    contact/','about.txt    skills.txt    Resume.pdf'];
    else if(head==='pwd')lines=['/home/yash'+(cwd==='~'?'':'/'+cwd)];
    else if(head==='cd') {const dest=sections[arg||'~'];if(dest){setExpanded(false);setCwd(dest==='home'?'~':arg);lines=['Entering /'+dest];go(dest)}else lines=['cd: no such directory: '+arg];}
    else if(head==='projects'){lines=projectLines;setExpanded(false);go('projects')}
    else if(head==='contributions'||head==='opensource'){lines=data.openSourcePRs.slice(0,5).map(p=>p.repo+' '+p.prNumber+' — '+p.title);setExpanded(false);go('opensource')}
    else if(head==='skills'||normalized==='cat skills.txt'){lines=skillsLines;if(head==='skills'){setExpanded(false);go('stack')}}
    else if(head==='contact'){lines=[data.personal.email,'GitHub: '+data.personal.github];setExpanded(false);go('contact')}
    else if(head==='resume'||normalized==='cat resume.pdf'){lines=['Opening résumé…'];window.open('/Resume.pdf','_blank','noopener,noreferrer')}
    else if(head==='neofetch')lines=['OS: portfolio / terminal edition','User: yash@nitjsr','Degree: B.Tech CSE · 2029','Shell: React + Vite','Focus: full-stack · systems · algorithms','Codeforces: Pupil'];
    else if(head==='theme'){toggleTheme();lines=['Theme switched.']}
    else if(head==='fullscreen'){setExpanded(v=>!v);lines=['Fullscreen shell toggled. Escape to exit.']}
    else if(head==='matrix'){setMatrix(v=>!v);lines=['Orbital renderer mode toggled.']}
    else if(head==='history')lines=[...history,command].map((c,i)=>(i+1)+'  '+c);
    else lines=['Command not found: '+command,'Type help for available commands.'];
    setLog(prev=>[...prev.slice(-45),{cmd:command,lines}]);
  }
  function keyInput(e) {
    if(e.key==='Tab'&&input.trim()){const found=commands.find(c=>c.startsWith(input.toLowerCase()));if(found){e.preventDefault();setInput(found)}}
    if(e.key==='ArrowUp'){e.preventDefault();if(!history.length)return;cursor.current=Math.max(0,(cursor.current??history.length)-1);setInput(history[cursor.current]);}
    if(e.key==='ArrowDown'){e.preventDefault();if(cursor.current===null)return;cursor.current=Math.min(history.length,cursor.current+1);setInput(history[cursor.current]||'');}
  }
  async function copyEmail(){try{await navigator.clipboard.writeText(data.personal.email);setCopied(true)}catch{window.location.href='mailto:'+data.personal.email}}
  async function send(e){e.preventDefault();setContactStatus({type:'sending',text:'Sending request…'});try{const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(message)});const body=await res.json();if(!res.ok||!body.success)throw Error(body.message||'Message could not be sent');setContactStatus({type:'success',text:'Message sent. Thank you!'});setMessage({name:'',email:'',subject:'',message:''})}catch{setContactStatus({type:'error',text:'Contact service unavailable. Please use the email link instead.'})}}
  const paletteItems=links.filter(l=>l.id!=='home').map(l=>({title:'Go to '+l.label,icon:l.icon,action:()=>go(l.id)})).concat([{title:'Open résumé',icon:ExternalLink,action:()=>window.open('/Resume.pdf','_blank','noopener,noreferrer')},{title:'Toggle color theme',icon:Sun,action:toggleTheme},{title:'Focus terminal',icon:Terminal,action:()=>{go('home');inputRef.current?.focus()}}]);
  const filtered=paletteItems.filter(x=>x.title.toLowerCase().includes(query.toLowerCase()));
  const choose=item=>{setPalette(false);item.action()};
  return <div className={'terminal-portfolio tp-'+theme}>
    <a className="tp-skip" href="#main-content">Skip to content</a>
    <AnimatePresence>{boot&&<motion.div className="tp-boot" initial={{opacity:1}} exit={{opacity:0,scale:1.035}} transition={{duration:.35}}><div><div className="tp-boot-logo">y<span>_</span></div>{intro.slice(0,bootLine).map((line,i)=><p key={line} className={i===0?'':'tp-boot-line'}>{line}</p>)}<div className="tp-boot-progress"><i style={{width:(bootLine/intro.length*100)+'%'}}/></div><button onClick={finishBoot}>Skip intro <ArrowRight size={14}/></button></div></motion.div>}</AnimatePresence>
    <header className="tp-header">
      <div className="tp-header-inner"><a href="#home" className="tp-brand" aria-label="Yash Sharma home"><span className="tp-logo">y_</span><span>yash<span className="tp-muted">@</span>portfolio<span className="tp-accent">:~</span></span></a>
        <nav aria-label="Main navigation" className={'tp-nav '+(mobile?'tp-nav-open':'')}>{links.map(l=><a key={l.id} href={'#'+l.id} onClick={()=>{setMobile(false);setExpanded(false)}} className={active===l.id?'active':''}><span className="tp-nav-slash">/</span>{l.label}</a>)}</nav>
        <div className="tp-header-actions"><button ref={paletteButton} className="tp-icon-btn tp-command-button" aria-label="Open command menu" onClick={()=>setPalette(true)}><Search size={16}/><span><Command size={12}/> K</span></button><button className="tp-icon-btn" onClick={toggleTheme} aria-label="Toggle theme">{theme==='dark'?<Sun size={17}/>:<Moon size={17}/>}</button><button className="tp-icon-btn tp-mobile-button" onClick={()=>setMobile(v=>!v)} aria-expanded={mobile} aria-label="Toggle navigation">{mobile?<X size={20}/>:<Menu size={20}/>}</button></div>
      </div>
    </header>
    <main id="main-content" className="tp-main">
      <section className="tp-hero" id="home">
        <div className="tp-hero-grid">
          <div className="tp-hero-intro">
            <motion.div className="tp-path tp-hero-path" initial={reduced?false:{opacity:0,x:-12}} animate={{opacity:1,x:0}}>~/home/yash <span>›</span> whoami</motion.div>
            <h1 className="tp-name" aria-label="Yash Sharma">{['YASH','SHARMA'].map((word,j)=><span className="tp-name-line" key={word}>{word.split('').map((c,i)=><motion.span aria-hidden="true" key={i} initial={reduced?false:{y:'115%',opacity:0}} animate={{y:0,opacity:1}} transition={{delay:reduced?0:.08+i*.045+j*.18,duration:.7,ease:[.16,1,.3,1]}}>{c}</motion.span>)}{j===1&&<span className="tp-period">_</span>}</span>)}</h1>
            <motion.div initial={reduced?false:{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:.4,duration:.5}}>
              <p className="tp-hero-role">Full-stack developer <span>/</span> Problem solver</p>
              <p className="tp-hero-copy">CSE undergraduate at NIT Jamshedpur. I build software, solve problems, and occasionally create new ones in the process.</p>
              <div className="tp-hero-actions"><a className="tp-primary" href="#projects">Explore my work <ArrowDown size={17}/></a><a className="tp-secondary" href="/Resume.pdf" {...external}>Résumé <ArrowUpRight size={17}/></a><button className="tp-secondary" onClick={()=>setExpanded(true)}><Terminal size={17}/> Shell mode</button></div>
              <div className="tp-socials"><a href={data.personal.github} {...external}>GitHub <ArrowUpRight size={13}/></a><a href={data.personal.linkedin} {...external}>LinkedIn <ArrowUpRight size={13}/></a><a href={cp} {...external}>Codeforces <ArrowUpRight size={13}/></a></div>
            </motion.div>
          </div>
          <div className="tp-orbit-panel"><Orbit matrix={matrix}/><div className="tp-orbit-top"><span>yash.sys / orbital render</span><span>Interactive canvas</span></div><div className="tp-orbit-caption"><span>Move pointer to rotate</span><button onClick={()=>setMatrix(v=>!v)} aria-pressed={matrix}>{matrix?'DOT MODE':'ASCII MODE'} <ChevronRight size={14}/></button></div></div>
        </div>
        <div className={"tp-shell "+(expanded?"tp-shell-expanded":"")} aria-label="Interactive portfolio terminal">
          <div className="tp-shell-head"><div className="tp-shell-dots"><i/><i/><i/></div><span><Terminal size={14}/> shell — {cwd}</span><div className="tp-shell-controls"><button onClick={()=>setLog([])} title="Clear terminal">clear</button><button onClick={()=>setExpanded(v=>!v)} aria-label={expanded?"Exit full-screen shell":"Expand terminal"}>{expanded?<Minimize2 size={15}/>:<Maximize2 size={15}/>}</button></div></div>
          <div className="tp-shell-grid"><div className="tp-shell-left"><span className="tp-shell-kicker">INTERACTIVE SHELL</span><h2>Talk to my portfolio<span className="tp-period">.</span></h2><p>Type a command or use the shortcuts. This is a safe, browser-based shell.</p><div className="tp-shortcuts">{['help','ls','whoami','neofetch','matrix'].map(c=><button key={c} onClick={()=>run(c)}>{c}<ChevronRight size={12}/></button>)}</div></div>
            <div className="tp-terminal"><div className="tp-output" ref={logRef} role="log" aria-label="Terminal output" tabIndex={0}>{log.map((entry,i)=><div key={i} className="tp-output-entry"><div className="tp-command-line"><span>yash@portfolio</span>:~$ <b>{entry.cmd}</b></div>{entry.lines.map((l,j)=><div className="tp-output-text" key={j}>{l}</div>)}</div>)}</div><form className="tp-terminal-form" onSubmit={e=>{e.preventDefault();run(input)}}><label htmlFor="tp-command"><span>guest</span>@yash:{cwd}$</label><input id="tp-command" ref={inputRef} value={input} onChange={e=>setInput(e.target.value)} onKeyDown={keyInput} placeholder="type a command…" autoComplete="off" spellCheck="false" aria-label="Terminal command"/><button type="submit" aria-label="Run command"><ArrowRight size={18}/></button></form></div>
          </div>
        </div>
        <div className="tp-facts"><div><strong>02<span>nd</span></strong><p>Code Conqueror India 2026</p></div><div><strong>Pupil</strong><p>Codeforces competitive programming</p></div><div><strong>CSE '29</strong><p>NIT Jamshedpur</p></div></div>
      </section>
      <section className="tp-section" id="projects"><SectionTitle path="projects" title="Selected work" description="Projects built around real problems, not just a technology checklist."/>
        <Reveal className="tp-project-shell"><div className="tp-project-list">{data.projects.map(p=><button key={p.id} onClick={()=>setSelected(p.id)} className={selected===p.id?'selected':''}><span className="tp-filename"><Folder size={19}/>{p.title}</span><span>{p.tags.slice(0,2).join(' / ')}</span><ChevronRight size={17}/></button>)}</div><div className="tp-project-content"><AnimatePresence mode="wait"><motion.div key={selected} initial={reduced?false:{opacity:0,x:15}} animate={{opacity:1,x:0}} exit={reduced?undefined:{opacity:0,x:-12}} transition={{duration:.23}}><ProjectArt id={selected}/><div className="tp-project-info"><div className="tp-path">README.md <span>›</span></div><h3>{selectedProject.title}</h3><p>{selectedProject.summary}</p><ul>{selectedProject.bulletPoints.slice(0,3).map(b=><li key={b}>{b}</li>)}</ul><div className="tp-tags">{selectedProject.tags.map(t=><span key={t}>{t}</span>)}</div><div className="tp-project-actions"><a href={selectedProject.githubUrl} {...external} className="tp-secondary">Repository <ArrowUpRight size={15}/></a>{selectedProject.liveUrl&&<a href={selectedProject.liveUrl} {...external} className="tp-primary">Live demo <ArrowUpRight size={15}/></a>}{selectedProject.hasSimulator&&<button className="tp-secondary" onClick={()=>setSim(true)}><Play size={15}/> Redis lock simulator</button>}</div></div></motion.div></AnimatePresence></div></Reveal>
      </section>
      <section className="tp-section" id="opensource"><SectionTitle path="git/log" title="Open source" description="A selection of contributions across developer tools, authentication and frontend engineering."/>
        <Reveal className="tp-git-log"><div className="tp-git-header"><span><GitBranch size={17}/> git log --contributions</span><a href={data.personal.github} {...external}>GitHub profile <ArrowUpRight size={14}/></a></div>{data.openSourcePRs.slice(0,showAll?undefined:5).map((p,i)=><motion.a initial={reduced?false:{opacity:0,x:-8}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:Math.min(i,5)*.05}} className="tp-pr-row" key={p.prUrl} href={p.prUrl} {...external}><span className="tp-git-node"/><span className="tp-pr-id">{p.prNumber}</span><span className="tp-pr-content"><strong>{p.title}</strong><small>{p.repo} · {p.category}</small></span><ArrowUpRight size={17}/></motion.a>)}<button className="tp-more" onClick={()=>setShowAll(v=>!v)}>{showAll?'Show fewer':'Show all '+data.openSourcePRs.length+' listed contributions'} <ChevronRight size={15}/></button></Reveal>
      </section>
      <section className="tp-section" id="stack"><SectionTitle path="skills.json" title="Toolchain" description="The technologies I work with across the stack."/><Reveal className="tp-stack"><div className="tp-stack-tabs" aria-label="Skill categories">{Object.keys(data.techStack).map(k=><button aria-pressed={stack===k} key={k} onClick={()=>setStack(k)} className={stack===k?'selected':''}>{k.toLowerCase()} <span>/{data.techStack[k].length}</span></button>)}</div><AnimatePresence mode="wait"><motion.div className="tp-stack-grid" key={stack} initial={reduced?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.22}}>{data.techStack[stack].map(s=><div className="tp-skill" key={s.name}><Code2 size={21}/><strong>{s.name}</strong><p>{s.desc}</p></div>)}</motion.div></AnimatePresence></Reveal></section>
      <section className="tp-section tp-contact" id="contact"><SectionTitle path="contact" title="Let's build something" description="Open to software engineering internships and collaborations."/><Reveal className="tp-contact-grid"><div className="tp-contact-info"><p>Send a message, explore my repositories, or connect with me.</p><button className="tp-email" onClick={copyEmail}>{data.personal.email} {copied?<Check size={18}/>:<Copy size={18}/>}</button><div className="tp-contact-links">{[['Email','mailto:'+data.personal.email],['GitHub',data.personal.github],['LinkedIn',data.personal.linkedin],['Codeforces',cp],['LeetCode',lc]].map(([l,url])=><a href={url} key={l} {...(url.startsWith('mailto')?{}:external)}>{l}<ArrowUpRight size={16}/></a>)}</div></div><form className="tp-contact-form" onSubmit={send}>{['name','email','subject','message'].map(k=><label key={k}>{k}{k==='message'?<textarea required rows={4} value={message[k]} onChange={e=>setMessage(v=>({...v,[k]:e.target.value}))}/>:<input type={k==='email'?'email':'text'} required={k!=='subject'} value={message[k]} onChange={e=>setMessage(v=>({...v,[k]:e.target.value}))}/>}</label>)}<button className="tp-primary" disabled={contactStatus.type==='sending'}>{contactStatus.type==='sending'?'Sending…':'Send message'} <ArrowRight size={17}/></button>{contactStatus.text&&<p role="status" className={'tp-status '+contactStatus.type}>{contactStatus.text}</p>}</form></Reveal></section>
    </main>
    <footer className="tp-footer"><span>© {new Date().getFullYear()} Yash Sharma</span><a href="?view=classic">Classic portfolio</a><a href="#home">Back to shell ↑</a></footer>
    <AnimatePresence>{palette&&<motion.div className="tp-overlay" role="presentation" onClick={()=>{setPalette(false);paletteButton.current?.focus()}} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><motion.div className="tp-palette" role="dialog" aria-modal="true" aria-label="Command menu" onClick={e=>e.stopPropagation()} initial={reduced?false:{scale:.97,y:-10}} animate={{scale:1,y:0}} onKeyDown={e=>{if(e.key==='Tab'){e.preventDefault();const nodes=e.currentTarget.querySelectorAll('input,button');const i=Array.from(nodes).indexOf(document.activeElement);nodes[(i+(e.shiftKey?-1:1)+nodes.length)%nodes.length]?.focus()}}}><div className="tp-palette-search"><Search size={19}/><input ref={paletteInput} placeholder="Find an action…" value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&filtered.length)choose(filtered[0])}}/><button onClick={()=>{setPalette(false);paletteButton.current?.focus()}} aria-label="Close menu"><X size={19}/></button></div>{filtered.map(x=><button className="tp-palette-item" key={x.title} onClick={()=>choose(x)}><x.icon size={18}/>{x.title}<ArrowRight size={16}/></button>)}{!filtered.length&&<p>No matching actions.</p>}</motion.div></motion.div>}</AnimatePresence>
    <RedisLockVisualizer isOpen={sim} onClose={()=>setSim(false)}/>
  </div>
}

function ProjectArt({id}) {
  if(id==='sharex')return <div className="tp-art"><div className="tp-art-grid"/><div className="tp-diagram"><div className="tp-node"><span>01</span> Client requests<i/><i/></div><div className="tp-connection"><i/></div><div className="tp-node tp-node-accent"><span>02</span> Redis lock<small>SET NX PX</small></div><div className="tp-connection"><i/></div><div className="tp-node"><span>03</span> Resource<small>atomic allocation</small></div></div><div className="tp-art-label">ShareX / concurrency architecture <span>illustrative</span></div></div>;
  if(id==='civicai')return <div className="tp-art"><div className="tp-art-grid"/><div className="tp-diagram"><div className="tp-node"><span>01</span> Report<small>photo + GPS</small></div><div className="tp-connection"><i/></div><div className="tp-node tp-node-accent"><span>02</span> AI classify<small>issue type</small></div><div className="tp-connection"><i/></div><div className="tp-node"><span>03</span> Resolve<small>status tracking</small></div></div><div className="tp-art-label">CivicAI / reporting pipeline <span>illustrative</span></div></div>;
  return <div className="tp-art tp-art-code"><pre><span>// solve, optimise, repeat.</span>{'\n'}<b>for</b> (auto &amp;problem : problems) {'{'}{'\n'}  analyse(problem);{'\n'}  solve(problem);{'\n'}  test_edge_cases();{'\n'}{'}'}</pre><div className="tp-art-label">C++ / algorithmic practice <span>pseudocode</span></div></div>
}
