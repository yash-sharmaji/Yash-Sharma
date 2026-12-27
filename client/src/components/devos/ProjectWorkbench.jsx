import React,{useState} from 'react';
import {motion,AnimatePresence,useReducedMotion} from 'framer-motion';
import {ArrowUpRight,ArrowRight,GitBranch,Code2,Layers3,MapPin,AudioLines,Hand,Lock,UserRound,Server,Play,ChevronRight} from 'lucide-react';
import {projects,external} from './content';
import {LockLab} from './LockLab';

const tagColor=(tag)=>/redis|gemini|speech|ai/i.test(tag)?'orange':/postgres|mongo|supabase|express|node/i.test(tag)?'lime':/next|tailwind|maptiler|language/i.test(tag)?'blue':'neutral';

export function Spotlight({as:Component='div',className='',children,...props}){
  return <Component className={'os-spotlight '+className} onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--mx',(e.clientX-r.left)+'px');e.currentTarget.style.setProperty('--my',(e.clientY-r.top)+'px')}} {...props}>{children}</Component>
}

function ShareArt(){
  return <div className="os-project-art share-art" aria-label="Illustrative ShareX allocation architecture">
    <div className="os-art-top"><span><Layers3 size={14}/> ALLOCATION PIPELINE</span><span>ARCHITECTURE / 01</span></div>
    <div className="os-share-flow">
      <div className="os-requests"><div><UserRound size={14}/> Request A</div><div><UserRound size={14}/> Request B</div></div>
      <div className="os-wire"><i/></div>
      <div className="os-redis-node"><div className="os-chip-top"><span className="os-live-dot"/> MUTEX</div><Lock size={27} strokeWidth={1.5}/><b>Redis lock</b><small>SET NX PX</small></div>
      <div className="os-wire"><i/></div>
      <div className="os-resource"><Server size={22}/><b>Resource</b><span>allocated</span></div>
    </div>
    <div className="os-art-bottom"><span><span className="os-live-dot"/> Atomic lock</span><span>Illustrative system flow</span></div>
  </div>
}
const reportSamples=[
  {label:'Road damage',status:'Reported',x:25,y:45,color:'#FF5C00'},
  {label:'Streetlight',status:'Under review',x:55,y:30,color:'#6397FF'},
  {label:'Water leakage',status:'Resolved',x:72,y:66,color:'#CCFF00'}
];
function CivicArt(){
  const [pin,setPin]=useState(0);
  return <div className="os-project-art civic-art" aria-label="Illustrative civic issue map, not live report data">
    <div className="os-art-top"><span><MapPin size={14}/> ISSUE MAP</span><span>INTERACTIVE SAMPLE</span></div>
    <div className="os-map"><div className="os-map-blocks">{Array.from({length:35},(_,i)=><i key={i}/>)}</div><div className="os-map-road road-one"/><div className="os-map-road road-two"/><div className="os-map-road road-three"/><div className="os-map-road road-four"/>
      {reportSamples.map((p,i)=><button aria-label={p.label} aria-pressed={pin===i} key={p.label} onClick={()=>setPin(i)} style={{left:p.x+'%',top:p.y+'%','--pin':p.color}} className={'os-map-pin '+(pin===i?'selected':'')}><MapPin size={20} fill="currentColor" stroke="#09090b"/></button>)}
      <motion.div layout className="os-map-info"><small>EXAMPLE REPORT</small><strong>{reportSamples[pin].label}</strong><span style={{color:reportSamples[pin].color}}>● {reportSamples[pin].status}</span></motion.div>
    </div><div className="os-art-bottom"><span><span className="os-live-dot"/> Geotagged reports</span><span>Illustrative map</span></div>
  </div>
}
function SanketArt(){
  const [reverse,setReverse]=useState(false);
  return <div className="os-project-art sanket-art" aria-label="Illustrative bidirectional sign and speech translation flow">
    <div className="os-art-top"><span><AudioLines size={14}/> TRANSLATION FLOW</span><span>BIDIRECTIONAL</span></div>
    <div className="os-sanket-flow"><div className="os-trans-node"><Hand size={34}/><strong>Indian Sign Language</strong><small>{reverse?'OUTPUT':'INPUT'}</small></div><button className={'os-direction '+(reverse?'reverse':'')} onClick={()=>setReverse(v=>!v)} aria-label="Reverse translation direction"><ArrowRight size={20}/><small>Switch</small></button><div className="os-trans-node"><div className="os-wave">{Array.from({length:13},(_,i)=><i key={i} style={{'--bar':(12+((i*41)%29))+'px','--delay':(i*.07)+'s'}}/>)}</div><strong>Speech</strong><small>{reverse?'INPUT':'OUTPUT'}</small></div></div>
    <div className="os-art-bottom"><span><span className="os-live-dot"/> {reverse?'Speech → ISL':'ISL → speech'}</span><span>Conceptual data flow</span></div>
  </div>
}
const Art={sharex:ShareArt,civic:CivicArt,sanket:SanketArt};

export function ProjectWorkbench(){
  const [selected,setSelected]=useState('sharex');
  const [sim,setSim]=useState(false);const reduced=useReducedMotion();
  const project=projects.find(p=>p.id===selected), Panel=Art[selected];
  return <>
    <Spotlight className="os-workbench">
      <div className="os-workbench-top"><span><Code2 size={16}/> ~/projects</span><span>3 directories</span></div>
      <div className="os-workbench-body">
        <div className="os-project-list" aria-label="Select a project">
          {projects.map((p,i)=><motion.button whileTap={reduced?undefined:{scale:.985}} key={p.id} className={'os-project-row '+(selected===p.id?'active':'')} aria-pressed={selected===p.id} onClick={()=>setSelected(p.id)} onPointerEnter={e=>{if(e.pointerType==='mouse')setSelected(p.id)}}><span className="os-project-index">0{i+1}</span><div><strong>{p.name}</strong><small>{p.type}</small></div><ChevronRight size={20} strokeWidth={1.5}/>{selected===p.id&&<motion.span layoutId="project-active" className="os-project-active" transition={{type:'spring',stiffness:350,damping:32}}/>}</motion.button>)}
          <div className="os-project-list-foot"><GitBranch size={16}/> <a href="https://github.com/yash-sharmaji?tab=repositories" {...external}>More repositories <ArrowUpRight size={13}/></a></div>
        </div>
        <div className="os-project-preview">
          <AnimatePresence mode="wait" initial={false}><motion.div key={selected} initial={reduced?false:{opacity:0,y:9}} animate={{opacity:1,y:0}} exit={reduced?undefined:{opacity:0,y:-7}} transition={{duration:.18}}>
            <Panel/>
            <div className="os-project-description">
              <div className="os-project-heading"><div><div className="os-project-award">{project.accolade}</div><h3>{project.name}</h3></div><span className="os-project-year">{project.year}</span></div>
              <p>{project.overview}</p><p className="os-project-detail">{project.detail}</p>
              <div className="os-project-metrics">{project.metrics.map(([v,l])=><div key={l}><b>{v}</b><span>{l}</span></div>)}</div>
              <div className="os-tags">{project.tags.map(tag=><span key={tag} className={'os-tag '+tagColor(tag)}>{tag}</span>)}</div>
              <div className="os-project-links">{project.live&&<a className="os-btn os-btn-primary" href={project.live} {...external}>Live project <ArrowUpRight size={16}/></a>}{project.github&&<a className="os-btn os-btn-outline" href={project.github} {...external}><GitBranch size={16}/> Source <ArrowUpRight size={14}/></a>}{selected==='sharex'&&<button className="os-btn os-btn-outline" onClick={()=>setSim(true)}><Play size={15}/> Simulate lock</button>}{!project.live&&!project.github&&<span className="os-no-links">Demo and repository links not supplied.</span>}</div>
            </div>
          </motion.div></AnimatePresence>
        </div>
      </div>
    </Spotlight>
    {sim&&<LockLab onClose={()=>setSim(false)}/>}
  </>
}
