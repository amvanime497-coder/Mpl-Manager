import {useEffect,useState} from 'react';
import {HEROES,Team} from './data';
import {TACTICS} from './engine';
import {heroPool,USE} from './Analisis';
import {Avatar,Crest,Tile} from './ui';
const FORMAT={
 'MPL':'bF bS bF bS bF bS pF pS pS pF pF pS bS bF bS bF pS pF pF pS',
 '1-2-2':'bF bS bS bF bF bS bS bF bF bS pF pS pS pF pF pS pS pF pF pS'};
const SPEECH=['Tenang, kita masih bisa balikkan keadaan.','Jangan lengah, tutup seri ini.','Main lepas, percaya sama draft kita.'];
const LANE=['EXP','Jungler','Mid','Gold','Roamer'];
export default function Draft({team,opp,game,score,onSwap,onStart}:{team:Team;opp:Team;game:number;score:number[];onSwap:(a:number,b:number)=>void;onStart:(picks:number[][],tactic:number,boost:number)=>void}){
 const [fmt,setFmt]=useState<keyof typeof FORMAT>('MPL'),[first,setFirst]=useState<boolean|null>(null),[acts,setActs]=useState<number[]>([]),[tac,setTac]=useState(1),[time,setTime]=useState(30),[pick,setLane]=useState(-1),[talk,setTalk]=useState(0);
 const seq=FORMAT[fmt].split(' ').map(s=>({ban:s[0]==='b',side:(s[1]==='F')===(first??true)?0:1}));
 const turn=first===null?undefined:seq[acts.length];
 const list=(side:number,ban:boolean)=>acts.filter((_,i)=>seq[i].side===side&&seq[i].ban===ban);
 const valid=(i:number)=>{if(!turn||acts.includes(i))return false;const role=HEROES[i].role;
  if(turn.ban)return HEROES.filter((h,k)=>h.role===role&&!acts.includes(k)).length>2;
  return !list(turn.side,false).some(k=>HEROES[k].role===role)};
 const best=()=>HEROES.map((h,i)=>i).filter(valid).sort((a,b)=>HEROES[b].power-HEROES[a].power);
 const choose=(i:number)=>{setActs([...acts,i]);setTime(30);setLane(-1)};
 useEffect(()=>{if(!turn)return;
  if(turn.side===1){const t=setTimeout(()=>{const b=best();
   // Pick lawan mengikuti hero andalan yang tampil di analisis.
   if(!turn.ban){const roles=[0,1,2,3,4].filter(r=>!list(1,false).some(k=>HEROES[k].role===r)),r=roles[Math.floor(Math.random()*roles.length)];
    const pool=heroPool(opp.players[r].name,r).map((h,k)=>({h,w:USE[k]})).filter(x=>valid(x.h));
    let n=Math.random()*pool.reduce((v,x)=>v+x.w,0);const hit=pool.find(x=>(n-=x.w)<0);
    choose(hit?hit.h:b.find(i=>HEROES[i].role===r)??b[0]);return}choose(b[Math.floor(Math.random()*Math.min(3,b.length))])},900);return()=>clearTimeout(t)}
  const t=setTimeout(()=>time>0?setTime(time-1):choose(turn.ban?-1:best()[0]),1000);return()=>clearTimeout(t)},[acts.length,time,first]);
 const slot=(i:number|undefined,ban:boolean)=><span className={`grid place-items-center rounded-full text-xs font-bold w-8 h-8 border ${ban?'border-rose-500 bg-rose-950':'border-sky-400 bg-slate-900'}`} title={HEROES[i??-1]?.name}>{i===undefined||i<0?(ban?'⊘':'?'):HEROES[i].name.slice(0,3)}</span>;
 const column=(t:Team,side:number)=><div className="flex-1 min-w-0">{t.players.slice(0,5).map((p,n)=>{const h=list(side,false).find(k=>HEROES[k].role===n);
  return <div key={n} className={`flex items-center gap-1 my-1 p-1 rounded ${side?'flex-row-reverse text-right bg-rose-950/40':'bg-sky-950/40'}`}><Avatar name={p.name} team={t.name} size={32}/><span className="flex-1 min-w-0 text-[11px] truncate">{p.name}<small className="block text-amber-300">{h===undefined?LANE[n]:HEROES[h].name}</small></span></div>})}</div>;
 // Motivasi yang cocok dengan skor seri memberi bonus, yang salah mengurangi.
 const boost=()=>{const need=score[0]<score[1]?0:score[0]>score[1]?1:2;return talk===need?2:-.5};
 const header=<><div className="flex justify-between items-center"><Crest name={team.name}/><b className="num text-2xl">Game {game}: {score[0]} - {score[1]}</b><Crest name={opp.name}/></div></>;
 if(first===null)return <>{header}<h2>Susunan pemain</h2>{team.players.slice(0,5).map((p,n)=><label key={n} className="row"><span>{LANE[n]}</span><select className="bg-slate-900 rounded p-1" value={n} onChange={e=>onSwap(n,+e.target.value)}><option value={n}>{p.name}</option>{team.players.map((q,k)=>k>=5&&q.role===p.role?<option key={k} value={k}>{q.name} (sub)</option>:null)}</select></label>)}
  <h2>Format draft</h2><div className="flex gap-2">{(Object.keys(FORMAT) as (keyof typeof FORMAT)[]).map(f=><button key={f} className={`row justify-center! ${fmt===f?'sel':''}`} onClick={()=>setFmt(f)}>{f}</button>)}</div>
  <button className="btn mt-3" onClick={()=>setFirst(true)}>Ambil first pick</button><button className="btn mt-2" onClick={()=>setFirst(false)}>Ambil second pick</button></>;
 return <>{header}
  <div className="flex justify-between my-2">{[0,1].map(s=><div key={s} className={`flex gap-1 ${s?'flex-row-reverse':''}`}>{[0,1,2,3,4].map(n=><span key={n}>{slot(list(s,true)[n],true)}</span>)}</div>)}</div>
  <div className={`text-center rounded-lg py-2 ${turn?.ban?'bg-rose-900':'bg-sky-900'}`} aria-live="polite"><b className="num text-2xl">{turn?`${turn.ban?'Banning':'Picking'} ${turn.side?opp.name:team.name}`:'Draft selesai'}</b>{turn&&<div className="num text-3xl">00:{String(time).padStart(2,'0')}</div>}</div>
  <div className="flex gap-2">{column(team,0)}{column(opp,1)}</div>
  {turn?<><p className="text-center my-2 font-bold">{turn.side?'Lawan sedang memilih...':`Giliran kamu: pilih lane, lalu hero untuk di-${turn.ban?'ban':'pick'}`}</p>
  <div className="flex gap-1">{LANE.map((l,r)=><button key={l} disabled={turn.side===1||(!turn.ban&&list(0,false).some(k=>HEROES[k].role===r))} className={`row justify-center! text-xs ${pick===r?'sel':''}`} onClick={()=>setLane(r)}>{l}</button>)}</div>
  <div className="grid grid-cols-3 gap-x-2">{HEROES.map((h,i)=>h.role===pick&&turn.side===0&&<Tile key={i} role={h.role} l={h.name} r={`${LANE[h.role]} ${h.power}`} off={!valid(i)} on={()=>choose(i)}/>)}</div></>
  :<><h2>Motivasi tim</h2>{SPEECH.map((m,i)=><button key={i} className={`row ${talk===i?'sel':''}`} onClick={()=>setTalk(i)}>{m}</button>)}<h2>Taktik map</h2>{TACTICS.map((t,i)=><button key={t} className={`row ${tac===i?'sel':''}`} onClick={()=>setTac(i)}>{t}</button>)}<button className="btn mt-3" onClick={()=>onStart([0,1].map(s=>LANE.map((_,r)=>list(s,false).find(k=>HEROES[k].role===r)!)),tac,boost())}>Mulai game {game}</button></>}
 </>}
