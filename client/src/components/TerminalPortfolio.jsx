import React,{useEffect,useState} from 'react';
import {motion,AnimatePresence,useReducedMotion,useScroll,useSpring} from 'framer-motion';
import {ArrowUpRight,ArrowDown,ArrowRight,Terminal,Folder,GitBranch,Code2,Mail,Search,ChevronDown,Copy,Check,Menu,X,FileText,Sparkles,CornerDownLeft} from 'lucide-react';
import {themes,personal,contributionList,stack,socialLinks,external,jump,resumeHref} from './devos/content';
import {TerminalShell} from './devos/TerminalShell';
import {CommandPalette} from './devos/CommandPalette';
import {ProjectWorkbench,Spotlight} from './devos/ProjectWorkbench';
import './terminal-portfolio.css';

const nav=[['projects','Work'],['contributions','Git log'],['stack','Stack'],['contact','Contact']];
const istClock=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
function getTheme(){try{const n=Number(localStorage.getItem('devos-accent'));return Number.isInteger(n)&&n>=0&&n<themes.length?n:0}catch{return 0}}

function Telemetry({theme,cycleTheme,openPalette}){
  const [time,setTime]=useState(()=>istClock.format(new Date())),[menu,setMenu]=useState(false);
  const {scrollYProgress}=useScroll();const progress=useSpring(scrollYProgress,{stiffness:140,damping:28});const [pct,setPct]=useState(0);
  useEffect(()=>{const t=setInterval(()=>setTime(istClock.format(new Date())),1000);return()=>clearInterval(t)},[]);
  useEffect(()=>scrollYProgress.on('change',v=>setPct(Math.round(v*100))),[scrollYProgress]);
  return <header className="os-header">
    <div className="os-header-inner"><a href="#home" className="os-brand" aria-label="Yash Sharma — home"><span className="os-brand-icon"><Terminal size={22} strokeWidth={2}/></span><span>yash<span className="os-accent">.sh</span></span></a>
      <nav aria-label="Main navigation" className={'os-nav '+(menu?'os-nav-open':'')}>{nav.map(([id,l])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{l}</a>)}</nav>
      <div className="os-telemetry"><span className="os-availability"><i className="os-live-dot"/> Available for internships</span><span className="os-clock" aria-label="Current time in India">{time} <span>IST</span></span><button className="os-theme-switch" onClick={cycleTheme} title="Cycle accent theme" aria-label={'Change accent — '+theme.name}><i style={{background:theme.color}}/>{theme.name}<ChevronDown size={12}/></button><button className="os-palette-trigger" onClick={openPalette} aria-label="Open command palette"><Search size={16}/><span>⌘ K</span></button><button className="os-menu" aria-expanded={menu} aria-label="Toggle navigation" onClick={()=>setMenu(v=>!v)}>{menu?<X size={19}/>:<Menu size={19}/>}</button></div>
    </div>
    <div className="os-mobile-telemetry"><span><i className="os-live-dot"/> Available for internships</span><span>{time} IST</span></div><div className="os-header-progress"><motion.div style={{scaleX:progress,transformOrigin:'left center'}}/><span aria-label={'Page scroll '+pct+' percent'}> [{Array.from({length:10},(_,i)=>i<Math.round(pct/10)?'█':'░').join('')}] {pct}%</span></div>
  </header>
}

function Reveal({children,className=''}) {
  const reduced=useReducedMotion();
  return <motion.div className={className} initial={reduced?false:{opacity:0,y:23}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.5,ease:[.16,1,.3,1]}}>{children}</motion.div>
}
function SectionHeading({id,title,description}){
  return <Reveal className="os-section-heading"><div><span className="os-section-path"><Terminal size={14}/> ~/{id}</span><h2>{title}<span className="os-accent">.</span></h2></div><p>{description}</p></Reveal>
}
function Hero({cycleTheme,onSurprise}){
  const reduced=useReducedMotion();
  return <section id="home" className="os-hero relative">
    <div className="os-hero-main items-center">
      <div className="os-hero-left">
        <motion.div className="os-eyebrow" initial={reduced?false:{opacity:0,x:-12}} animate={{opacity:1,x:0}}><span className="os-accent">✳</span> B.TECH CSE · NIT JAMSHEDPUR '29</motion.div>
        <h1 aria-label="Yash Sharma">{['Yash','Sharma.'].map((word,i)=><span key={word} className="os-name-line">{word.split('').map((c,j)=><motion.span key={j} aria-hidden="true" initial={reduced?false:{y:'105%',opacity:0}} animate={{y:0,opacity:1}} transition={{delay:reduced?0:i*.12+j*.045,duration:.72,ease:[.16,1,.3,1]}} className={c==='.'?'os-accent':''}>{c}</motion.span>)}</span>)}</h1>
        <motion.div initial={reduced?false:{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:reduced?0:.34,duration:.5}}><div className="os-role"><span className="os-role-bar"/> Full-Stack &amp; Creative Developer</div><p className="os-intro">I build useful software, obsess over how it works, and solve problems one commit at a time.</p><div className="os-hero-actions"><motion.a whileHover={reduced?undefined:{y:-3}} whileTap={{scale:.98}} className="os-btn os-btn-primary" href="#projects">Explore work <ArrowDown size={19}/></motion.a><a className="os-btn os-btn-outline" href={resumeHref()} {...external}>Résumé <ArrowUpRight size={17}/></a></div><div className="os-socials">{socialLinks.slice(0,3).map(s=><a key={s.label} href={s.href} {...external}>{s.label}<ArrowUpRight size={12}/></a>)}</div></motion.div>
      </div>
      <motion.div className="os-hero-right" initial={reduced?false:{opacity:0,x:18}} animate={{opacity:1,x:0}} transition={{delay:reduced?0:.2,duration:.6}}>
        <div className="os-terminal-frame"><div className="os-frame-grid"/><div className="os-terminal-halo"/><div className="os-frame-label"><span><span className="os-live-dot"/> INTERACTIVE SESSION</span><span>01 / SHELL</span></div><Spotlight className="os-terminal-wrap"><TerminalShell cycleTheme={cycleTheme} onSurprise={onSurprise}/></Spotlight><div className="os-frame-caption"><span><CornerDownLeft size={13}/> Enter to execute</span><span>↑ ↓ Recall · Tab complete</span></div></div>
      </motion.div>
    </div>
    <motion.div className="os-identity-strip" initial={reduced?false:{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:.48}}><div className="os-identity-label"><span className="os-live-dot"/> PROFILE / SNAPSHOT</div><div><b>02<span>nd</span></b><span>Code Conqueror India 2026</span></div><div><b>Pupil</b><span>Codeforces</span></div><div><b>CSE '29</b><span>NIT Jamshedpur</span></div></motion.div>
  </section>
}
function Contributions(){
  const [all,setAll]=useState(false);
  return <section className="os-section" id="contributions"><SectionHeading id="git/log" title="Open source" description="Changes shipped across authentication, developer tooling and frontend engineering."/><Reveal><Spotlight className="os-git"><div className="os-git-top"><span><GitBranch size={17}/> git log --contributions</span><a href={personal.github} {...external}>View GitHub <ArrowUpRight size={15}/></a></div>{contributionList.slice(0,all?undefined:5).map(p=><a className="os-commit" href={p.prUrl} {...external} key={p.prUrl}><span className="os-commit-node"/><span className="os-pr-num">{p.prNumber}</span><span className="os-commit-title"><strong>{p.title}</strong><small>{p.repo} / {p.category}</small></span><ArrowUpRight size={19}/></a>)}<button className="os-show-all" onClick={()=>setAll(v=>!v)}>{all?'Show less':'Show all '+contributionList.length+' contributions'}<ChevronDown size={15} style={{rotate:all?'180deg':'0deg'}}/></button></Spotlight></Reveal></section>
}
function StackSection(){
  const [selected,setSelected]=useState('Frontend');
  return <section className="os-section" id="stack"><SectionHeading id="stack.json" title="My toolchain" description="Technology I use to build interfaces, APIs, data systems and developer tooling."/><Reveal><Spotlight className="os-stack"><div className="os-stack-tabs">{Object.keys(stack).map(k=><button key={k} onClick={()=>setSelected(k)} aria-pressed={selected===k} className={selected===k?'active':''}><span>{k}</span><span>{String(stack[k].length).padStart(2,'0')}</span>{selected===k&&<motion.i layoutId="stack-active"/>}</button>)}</div><AnimatePresence mode="wait"><motion.div className="os-stack-content" key={selected} initial={{opacity:0,y:5}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.16}}>{stack[selected].map((s,i)=><div className="os-stack-row" key={s.name}><span className="os-stack-index">{String(i+1).padStart(2,'0')}</span><strong>{s.name}</strong><p>{s.desc}</p></div>)}</motion.div></AnimatePresence></Spotlight></Reveal></section>
}
function Contact({copyEmail}){
  const [values,setValues]=useState({name:'',email:'',subject:'',message:''}),[status,setStatus]=useState({type:'',text:''});
  const preview=location.protocol==='file:';
  async function submit(e){e.preventDefault();if(preview){location.href='mailto:'+personal.email+'?subject='+encodeURIComponent(values.subject||'Portfolio enquiry')+'&body='+encodeURIComponent(values.message+'\n\nFrom: '+values.name+' ('+values.email+')');return}
    setStatus({type:'sending',text:'Sending…'});try{const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(values)}),body=await response.json();if(!response.ok||!body.success)throw Error('Request failed');setValues({name:'',email:'',subject:'',message:''});setStatus({type:'success',text:'Message sent. Thank you!'})}catch{setStatus({type:'error',text:'The contact service is unavailable. Please email me directly.'})}
  }
  return <section id="contact" className="os-section os-contact"><SectionHeading id="contact" title="Let's connect" description="Open to internships, technical collaborations and conversations about interesting problems."/><Reveal><Spotlight className="os-contact-body"><div className="os-contact-left"><div className="os-contact-terminal"><Mail size={25}/><span>~/contact/email</span></div><button onClick={copyEmail} className="os-email">{personal.email}<Copy size={17}/></button><div className="os-contact-links">{socialLinks.map(s=><a href={s.href} {...external} key={s.label}>{s.label}<ArrowUpRight size={17}/></a>)}</div></div><form className="os-contact-form" onSubmit={submit}>{Object.keys(values).map(k=><label key={k}>{k[0].toUpperCase()+k.slice(1)}{k==='message'?<textarea required rows={4} value={values[k]} onChange={e=>setValues(v=>({...v,[k]:e.target.value}))}/>:<input type={k==='email'?'email':'text'} required={k!=='subject'} value={values[k]} onChange={e=>setValues(v=>({...v,[k]:e.target.value}))}/>}</label>)}<button className="os-btn os-btn-primary" disabled={status.type==='sending'}>{preview?'Open email draft':'Send message'} <ArrowRight size={17}/></button>{status.text&&<p role="status" className={'os-form-status '+status.type}>{status.text}</p>}</form></Spotlight></Reveal></section>
}

export function TerminalPortfolio(){
  const [themeIndex,setThemeIndex]=useState(getTheme),[palette,setPalette]=useState(false),[toast,setToast]=useState(''),[egg,setEgg]=useState(false);
  const theme=themes[themeIndex],reduced=useReducedMotion();
  const cycleTheme=()=>setThemeIndex(v=>(v+1)%themes.length);
  useEffect(()=>{try{localStorage.setItem('devos-accent',String(themeIndex))}catch{}},[themeIndex]);
  useEffect(()=>{const key=e=>{const editing=e.target instanceof HTMLElement&&(e.target.matches('input,textarea,select')||e.target.isContentEditable);if(((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')||(e.key==='/'&&!editing&&!e.ctrlKey&&!e.metaKey&&!e.altKey)){e.preventDefault();setPalette(v=>!v)}else if(e.key==='Escape'){setPalette(false);setEgg(false)}};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[]);
  useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(''),2400);return()=>clearTimeout(t)},[toast]);
  useEffect(()=>{if(!egg)return;const t=setTimeout(()=>setEgg(false),3500);return()=>clearTimeout(t)},[egg]);
  async function copyEmail(){try{await navigator.clipboard.writeText(personal.email);setToast('Email copied to clipboard.')}catch{setToast('Email: '+personal.email)}}
  const surprise=()=>{setEgg(true);setToast('Achievement unlocked: curiosity.');};
  const items=[
    {title:'Explore projects',icon:Folder,action:()=>jump('projects'),keywords:'work sharex sanket civicconnect',hint:'~/projects'},
    {title:'Open-source contributions',icon:GitBranch,action:()=>jump('contributions'),keywords:'github git log'},
    {title:'View tech stack',icon:Code2,action:()=>jump('stack'),keywords:'skills'},
    {title:'Contact Yash',icon:Mail,action:()=>jump('contact')},
    {title:'Copy email address',icon:Copy,action:copyEmail},
    {title:'View résumé',icon:FileText,action:()=>window.open(resumeHref(),'_blank','noopener,noreferrer'),keywords:'cv resume'},
    ...themes.map((t,i)=>({title:'Switch to '+t.name,icon:Sparkles,action:()=>setThemeIndex(i),hint:'Theme'})),
    {title:'???',icon:Terminal,action:surprise,keywords:'hidden easter egg surprise'}
  ];
  return <div className="dev-os" style={{'--accent':theme.color,'--accent-rgb':theme.rgb,'--accent-ink':theme.ink}}>
    <a className="os-skip" href="#os-content">Skip to content</a>
    <Telemetry theme={theme} cycleTheme={cycleTheme} openPalette={()=>setPalette(true)}/>
    <main className="os-container relative mx-auto" id="os-content"><Hero cycleTheme={cycleTheme} onSurprise={surprise}/><section id="projects" className="os-section os-work"><SectionHeading id="projects" title="Selected work" description="Software with a purpose — from concurrency and civic infrastructure to accessible communication."/><Reveal><ProjectWorkbench/></Reveal></section><Contributions/><StackSection/><Contact copyEmail={copyEmail}/></main>
    <footer className="os-footer"><div><a className="os-brand" href="#home"><span className="os-brand-icon"><Terminal size={20}/></span>yash<span className="os-accent">.sh</span></a><span>© {new Date().getFullYear()} Yash Sharma</span></div><div>{location.protocol!=='file:'&&<a href="?view=classic">Classic portfolio</a>}<a href="#home">Back to top ↑</a></div></footer>
    <CommandPalette open={palette} onClose={()=>setPalette(false)} items={items}/>
    <AnimatePresence>{toast&&<motion.div className="os-toast" role="status" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:12}}><Check size={18}/>{toast}</motion.div>}</AnimatePresence>
    <AnimatePresence>{egg&&<motion.div className="os-egg" aria-hidden="true" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>{Array.from({length:28},(_,i)=><motion.span key={i} style={{left:(i*37%100)+'%',top:(i*23%100)+'%',fontSize:12+i%4*9}} initial={{opacity:0,y:reduced?0:40}} animate={{opacity:[0,1,0],y:reduced?0:-140,rotate:reduced?0:i%2?22:-22}} transition={{duration:2.2,delay:i*.025}}>{i%3?'0':'1'}</motion.span>)}</motion.div>}</AnimatePresence>
  </div>
}
