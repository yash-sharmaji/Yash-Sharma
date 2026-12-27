import { portfolioData } from '../../data/portfolioData';

export const personal = portfolioData.personal;
export const contributionList = portfolioData.openSourcePRs;
export const stack = portfolioData.techStack;
export const socialLinks = [
  {label:'GitHub', href:personal.github},
  {label:'LinkedIn', href:personal.linkedin},
  {label:'Codeforces', href:'https://codeforces.com/profile/ysharma8502'},
  {label:'LeetCode', href:'https://leetcode.com/u/sharma_ji_yash/'}
];

export const themes = [
  {name:'EMBER', color:'#FF5C00', rgb:'255,92,0', ink:'#140a05'},
  {name:'ACID', color:'#CCFF00', rgb:'204,255,0', ink:'#161902'},
  {name:'COBALT', color:'#6397FF', rgb:'99,151,255', ink:'#09142b'}
];

export const projects = [
  {
    id:'sharex', name:'ShareX', type:'Distributed systems', year:'2026',
    mark:'2ND PLACE', accolade:'1st Runner-Up · Code Conqueror India 2026',
    overview:'A campus resource-sharing platform that lets students discover and reserve scarce lab equipment without race conditions.',
    detail:'Redis-backed locking coordinates competing requests, with a deterministic waitlist and eligibility checks before a resource is allocated.',
    tags:['Node.js','Express','MongoDB','Redis','Gemini API','Tailwind CSS'],
    metrics:[['SET NX','Atomic Redis lock'],['12','Eligibility rules']],
    github:'https://github.com/aryansinha1908/CodeConquerorHackathon',
    live:'https://sharex-alpha.vercel.app/'
  },
  {
    id:'civic', name:'CivicConnect', type:'AI / civic infrastructure', year:'2026',
    accolade:'Built for HackSphere 2026', mark:'HACKSPHERE',
    overview:'An AI-assisted civic reporting platform bridging residents and municipal authorities through interactive maps and transparent complaint tracking.',
    detail:'Geotagged reports flow through a Next.js interface and Express API into Supabase. Gemini assists classification and MapTiler displays issues by location.',
    tags:['Next.js','Express','PostgreSQL','Supabase','Gemini API','MapTiler'],
    metrics:[['GPS','Location-based reporting'],['06','Complaint lifecycle stages']],
    github:'https://github.com/yash-sharmaji/CivicConnect',
    live:'https://civic-connect-five-tau.vercel.app'
  },
  {
    id:'sanket', name:'Sanket', type:'Accessibility / real-time AI', year:'2026',
    accolade:'Two-way Indian Sign Language & speech translation', mark:'ACCESSIBILITY',
    overview:'A live, bidirectional translator designed to connect Indian Sign Language users with spoken-language communication.',
    detail:'The interaction is designed around two directions: interpreting sign inputs into speech, and translating speech back into sign-language output.',
    tags:['Indian Sign Language','Speech','Real-time translation'],
    metrics:[['02','Translation directions'],['ISL','Language focus']],
    github:null, live:null
  }
];

export const commandNames = ['help','whoami','projects','stack','clear','ls','pwd','contact','resume','contributions','history','theme','surprise','./show-projects','cat stack.json','cat about.txt','cd projects','cd stack','cd contact','cd contributions','fullscreen'];
export const routes = {projects:'projects',stack:'stack',skills:'stack',contact:'contact',contributions:'contributions',home:'home','~':'home'};
export const about = 'Yash Sharma · Full-Stack & Creative Developer · B.Tech CSE, NIT Jamshedpur (2025–2029).';
export const profile = [about,'Codeforces Pupil · Code Conqueror India 2026 runner-up.'];
export const external = {target:'_blank',rel:'noreferrer'};
export function jump(id) {
  document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
export function resumeHref() {
  return location.protocol==='file:' ? 'https://github.com/yash-sharmaji/Yash-Sharma/blob/terminal-portfolio-redesign/client/public/Resume.pdf' : '/Resume.pdf';
}
