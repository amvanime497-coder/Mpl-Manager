import {useState} from 'react';
import {HEROES} from './data';
import {counters} from './engine';
import {BANK} from './qa';
export type Plan={plan:number[];weak:number;alt:number;threat:number;tactic:number};
// Satu pertanyaan per kelompok. Yang sudah ditanyakan tidak muncul lagi sampai kelompoknya habis.
function draw(asked:string[]){let seen=[...asked];const list=BANK.map((g,c)=>{let free=g.map((_,i)=>i).filter(i=>!seen.includes(`${c}.${i}`));if(!free.length){seen=seen.filter(k=>!k.startsWith(c+'.'));free=g.map((_,i)=>i)}const i=free[Math.floor(Math.random()*free.length)];seen.push(`${c}.${i}`);return {row:g[i],order:[1,2,3].sort(()=>Math.random()-.5)}});return {list,seen}}
export default function Huddle({mine,theirs,players,lost,asked,onAsked,onNext,label}:{label:string;mine:number[];theirs:number[];players:string[];lost:boolean;asked:string[];onAsked:(a:string[])=>void;onNext:(p:Plan)=>void}){
 const [{list,seen}]=useState(()=>draw(asked));
 const [plan,setPlan]=useState<number[]>([]),[reply,setReply]=useState('');
 const q=plan.length,used=[...mine,...theirs];
 const weak=[...mine].sort((a,b)=>HEROES[a].power-HEROES[b].power)[0],W=HEROES[weak];
 const alt=HEROES.map((_,i)=>i).filter(i=>HEROES[i].role===W.role&&!used.includes(i)).sort((a,b)=>HEROES[b].power-HEROES[a].power)[0]??-1;
 const threat=[...theirs].sort((a,b)=>HEROES[b].power-HEROES[a].power)[0],countered=mine.find(i=>counters(HEROES[threat],HEROES[i]));
 return <><h2>Ruang ganti</h2><section className="panel my-2">
  <p><b>{players[W.role as any]??players[0]}:</b> "Bang, jangan pick {W.name} lagi{alt>=0?`, mending ${HEROES[alt].name}`:''}."</p>
  <p className="mt-2"><b>{players[4]}:</b> "{HEROES[threat].name} lawan harus diperhatikan{countered!==undefined?`, dia meng-counter ${HEROES[countered].name} kita`:''}. Ban saja atau kita ambil duluan."</p>
  <p className="mt-2"><b>{players[2]}:</b> "{lost?'Kita sering masuk satu-satu. Ngumpet di semak, war bareng.':'Sistemnya sudah jalan, pakai 1-2-2 standar.'}"</p></section>
  {q<5?<section className="panel"><small>Pertanyaan {q+1} dari 5, {players[q]}</small><p className="font-bold my-1">{list[q].row[0]}</p>
   {list[q].order.map(k=><button key={q+'-'+k} className="row" onClick={()=>{const ok=k===1;setPlan([...plan,ok?1:-1]);if(!q)onAsked(seen);setReply(`${players[q]}: "${ok?'Siap bang, setuju.':`Kurang yakin, bang. Lebih pas: ${list[q].row[1].toLowerCase()}.`}"`)}}>{list[q].row[k]}</button>)}</section>
  :<button className="btn" onClick={()=>onNext({plan,weak,alt,threat,tactic:lost?3:1})}>{label}</button>}
  <p role="status" className="text-amber-300 my-2">{reply}</p></>}
