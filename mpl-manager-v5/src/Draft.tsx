import {useEffect,useMemo,useState} from 'react';
import {HEROES,Team} from './data';
import {TACTICS} from './engine';
import {heroPool,USE} from './Analisis';
import {Avatar,Crest} from './ui';
const FORMAT={
 'MPL':'bF bS bF bS bF bS pF pS pS pF pF pS bS bF bS bF pS pF pF pS',
 '1-2-2':'bF bS bS bF bF bS bS bF bF bS pF pS pS pF pF pS pS pF pF pS'};
const SPEECH=['Tenang, kita masih bisa balikkan keadaan.','Jangan lengah, tutup seri ini.','Main lepas, percaya sama draft kita.'];
const LANE=['EXP','Jungler','Mid','Gold','Roamer'];

// Portrait asli hero MLBB dari koleksi gambar hero. Nama file dipetakan eksplisit
// agar tidak bergantung pada API Wiki yang sebelumnya gagal dimuat di browser.
const HERO_PORTRAITS:Record<string,string>={
 'Miya':'Miya - Hero011.png','Balmond':'Balmond - Hero021.png','Saber':'Saber - Hero031.png','Alice':'Alice - Hero041.png','Nana':'Nana - Hero051.png','Tigreal':'Tigreal - Hero061.png','Alucard':'Alucard - Hero071.png','Karina':'Karina - Hero081.png','Akai':'Akai - Hero091.png','Franco':'Franco - Hero101.png','Bane':'Bane - Hero111.png','Bruno':'Bruno - Hero121.png','Clint':'Clint - Hero131.png','Rafaela':'Rafaela - Hero141.png','Eudora':'Eudora - Hero151.png','Zilong':'Zilong - Hero161.png','Fanny':'Fanny - Hero171.png','Layla':'Layla - Hero181.png','Minotaur':'Minotaur - Hero191.png','Lolita':'Lolita - Hero201.png','Hayabusa':'Hayabusa - Hero211.png','Freya':'Freya - Hero221.png','Gord':'Gord - Hero231.png','Natalia':'Natalia - Hero241.png','Kagura':'Kagura - Hero251 (Revamped).png','Chou':'Chou - Hero261.png','Sun':'Sun - Hero271.png','Alpha':'Alpha - Hero281.png','Ruby':'Ruby - Hero291.png','Yi Sun-shin':'Yi Sun-shin - Hero301.png','Moskov':'Moskov - Hero311.png','Johnson':'Johnson - Hero321.png','Cyclops':'Cyclops - Hero331.png','Estes':'Estes - Hero341.png','Hilda':'Hilda - Hero351.png','Aurora':'Aurora - Hero361.png','Lapu-Lapu':'Lapu-Lapu - Hero371.png','Vexana':'Vexana - Hero381.png','Roger':'Roger - Hero391.png','Karrie':'Karrie - Hero401.png','Gatotkaca':'Gatotkaca - Hero411.png','Harley':'Harley - Hero421.png','Irithel':'Irithel - Hero431.png','Grock':'Grock - Hero441.png','Argus':'Argus - Hero451.png','Odette':'Odette - Hero461 (Revamped).png','Lancelot':'Lancelot - Hero471 (Revamped).png','Diggie':'Diggie - Hero481.png','Hylos':'Hylos - Hero491.png','Zhask':'Zhask - Hero501.png','Helcurt':'Helcurt - Hero511.png','Pharsa':'Pharsa - Hero521.png','Lesley':'Lesley - Hero531.png','Jawhead':'Jawhead - Hero541.png','Angela':'Angela - Hero551.png','Gusion':'Gusion - Hero561.png','Valir':'Valir - Hero571.png','Martis':'Martis - Hero581.png','Uranus':'Uranus - Hero591.png','Hanabi':'Hanabi - Hero601.png',"Chang'e":"Chang'e - Hero611.png",'Kaja':'Kaja - Hero621.png','Selena':'Selena - Hero631.png','Aldous':'Aldous - Hero641 .png','Claude':'Claude - Hero651.png','Vale':'Vale - Hero661.png','Leomord':'Leomord - Hero671.png','Lunox':'Lunox - Hero681.png','Hanzo':'Hanzo - Hero691.png','Belerick':'Belerick - Hero701.png','Kimmy':'Kimmy - Hero711.png','Thamuz':'Thamuz - Hero721.png','Harith':'Harith - Hero731.png','Minsitthar':'Minsitthar - Hero741.png','Kadita':'Kadita - Hero751.png','Faramis':'Faramis - Hero761.png','Badang':'Badang - Hero771.png','Khufra':'Khufra - Hero781.png','Granger':'Granger - Hero791.png','Guinevere':'Guinevere - Hero801.png','Esmeralda':'Esmeralda - Hero811.png','Terizla':'Terizla - Hero821.png','X.Borg':'Xborg - Hero831.png','Ling':'Ling - Hero841.png','Dyrroth':'Dyrroth - Hero851.png','Lylia':'Lylia - Hero861.png','Baxia':'Baxia - Hero871.png','Masha':'Masha - Hero881.png','Wanwan':'Wanwan - Hero891.png','Silvanna':'Silvanna - Hero901.png','Cecilion':'Cecilion - Hero911.png','Carmilla':'Carmilla - Hero921.png','Atlas':'Atlas - Hero931.png','Popol and Kupa':'Popol and Kupa - Hero941.png','Yu Zhong':'Yu Zhong - Hero951.png','Luo Yi':'Luo yi - Hero961.png','Benedetta':'Benedetta - Hero971.png','Khaleed':'Khaleed - Hero981.png','Barats':'Barats - Hero991.png','Brody':'Brody - Hero1001.png','Yve':'Yve - Hero1011.png','Mathilda':'Mathilda - Hero1021.png','Paquito':'Paquito - Hero1031.png','Gloo':'Gloo - Hero1041.png','Beatrix':'Beatrix - Hero1051.png','Phoveus':'Phoveus - Hero1061.png','Natan':'Natan - Hero1071.png','Aulus':'Aulus - Hero1081.png','Aamon':'Aamon - Hero1091.png','Valentina':'Valentina - Hero1101.png','Floryn':'Floryn - Hero1121.png'
};
const EXTRA='Arlott Cici Hirara Lukas Sora Fredrinn Joy Julian Nolan Suyou Yin Novaria Xavier Zhuxin Zetian Ixia Melissa Obsidia Chip Edith Kalea Marcel'.split(' ');
const PORTRAIT_BASE='https://raw.githubusercontent.com/Lara3924/Lara_Image/main/';
function heroPortraitUrl(name:string){
 if(EXTRA.includes(name))return `https://raw.githubusercontent.com/ryujin-hue/mlbb-historical-database/HEAD/images/heroes/${name.toLowerCase()}.png`;
 if(name==='Dori')return 'https://liquipedia.net/commons/images/thumb/6/6b/Dori_Shepherd_of_Smiles_Skin.jpg/800px-Dori_Shepherd_of_Smiles_Skin.jpg';
 const file=HERO_PORTRAITS[name];
 // Untuk hero yang belum ada di koleksi lama, gunakan halaman file Wiki sebagai sumber gambar.
 return file?PORTRAIT_BASE+encodeURIComponent(file):`https://mobile-legends.fandom.com/wiki/Special:FilePath/${encodeURIComponent(name)}.png`;
}
function HeroPortrait({name}:{name:string}){
 const [failed,setFailed]=useState(false);
 const [fallbackFailed,setFallbackFailed]=useState(false);
 const src=heroPortraitUrl(name);
 return <div className="relative w-full aspect-[4/5] overflow-hidden rounded-lg bg-slate-900 border border-slate-700">
  {!failed?<img src={src} alt={`Hero ${name}`} loading="lazy" referrerPolicy="no-referrer" className="w-full h-full object-cover object-top" onError={()=>setFailed(true)}/>:!fallbackFailed?<img src={`https://static.wikia.nocookie.net/mobile-legends/images/${encodeURIComponent(name)}.png`} alt={`Hero ${name}`} loading="lazy" className="w-full h-full object-cover object-top" onError={()=>setFallbackFailed(true)}/>:<div className="w-full h-full grid place-items-center"><Avatar name={name} team="Mobile Legends" size={76}/></div>}
  <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/95 to-transparent pointer-events-none"/>
  <span className="absolute bottom-1 left-1 right-1 text-center text-[11px] font-extrabold leading-tight drop-shadow">{name}</span>
 </div>
}

export default function Draft({team,opp,game,score,onSwap,onStart}:{team:Team;opp:Team;game:number;score:number[];onSwap:(a:number,b:number)=>void;onStart:(picks:number[][],tactic:number,boost:number)=>void}){
 const [fmt,setFmt]=useState<keyof typeof FORMAT>('MPL'),[first,setFirst]=useState<boolean|null>(null),[acts,setActs]=useState<number[]>([]),[tac,setTac]=useState(1),[time,setTime]=useState(30),[pick,setLane]=useState(-1),[talk,setTalk]=useState(0),[search,setSearch]=useState(''),[pos,setPos]=useState<Record<number,number>>({});
 // pos: hero -> lane yang dipilih (bebas, tidak harus lane bawaan hero).
 const seq=FORMAT[fmt].split(' ').map(s=>({ban:s[0]==='b',side:(s[1]==='F')===(first??true)?0:1}));
 const turn=first===null?undefined:seq[acts.length];
 const list=(side:number,ban:boolean)=>acts.filter((_,i)=>seq[i].side===side&&seq[i].ban===ban);
 const valid=(i:number)=>!!turn&&i>=0&&!acts.includes(i);
 const laneTaken=(side:number,r:number)=>list(side,false).some(k=>k>=0&&pos[k]===r);
 const best=()=>HEROES.map((h,i)=>i).filter(valid).sort((a,b)=>HEROES[b].power-HEROES[a].power);
 const choose=(i:number,lane?:number)=>{if(lane!==undefined&&i>=0)setPos(p=>({...p,[i]:lane}));setActs([...acts,i]);setTime(30);setLane(-1);setSearch('')};
 useEffect(()=>{if(!turn)return;
  if(turn.side===1){const t=setTimeout(()=>{const b=best();if(!b.length){choose(-1);return}
   if(!turn.ban){const roles=[0,1,2,3,4].filter(r=>!laneTaken(1,r)),r=roles[Math.floor(Math.random()*roles.length)];
    const pool=heroPool(opp.players[r].name,r).map((h,k)=>({h,w:USE[k]})).filter(x=>x.h>=0&&valid(x.h));let n=Math.random()*pool.reduce((v,x)=>v+x.w,0);const hit=pool.find(x=>(n-=x.w)<0);choose(hit?hit.h:b.find(i=>HEROES[i].role===r)??b[0],r);return}
   choose(b[Math.floor(Math.random()*Math.min(3,b.length))])},900);return()=>clearTimeout(t)}
  const t=setTimeout(()=>{if(time>0){setTime(time-1);return}if(turn.ban){choose(-1);return}
   const r=pick>=0&&!laneTaken(0,pick)?pick:[0,1,2,3,4].find(x=>!laneTaken(0,x))!;choose(best().find(i=>HEROES[i].role===r)??best()[0]??-1,r)},1000);return()=>clearTimeout(t)
 },[acts.length,time,first]);
 const slot=(i:number|undefined,ban:boolean)=><span className={`grid place-items-center rounded-lg text-[10px] font-bold w-9 h-9 border ${ban?'border-rose-500 bg-rose-950':'border-sky-400 bg-slate-900'}`} title={i!==undefined&&i>=0?HEROES[i]?.name:'Kosong'}>{i===undefined||i<0?(ban?'⊘':'?'):HEROES[i].name.slice(0,3).toUpperCase()}</span>;
 const column=(t:Team,side:number)=><div className="flex-1 min-w-0 rounded-xl bg-slate-900/70 border border-slate-700 p-2">{t.players.slice(0,5).map((p,n)=>{const h=list(side,false).find(k=>k>=0&&pos[k]===n);return <div key={n} className={`flex items-center gap-2 my-1 p-1.5 rounded-lg ${side?'flex-row-reverse text-right bg-rose-950/30':'bg-sky-950/30'}`}><Avatar name={p.name} team={t.name} size={34}/><span className="flex-1 min-w-0 text-[11px] truncate">{p.name}<small className="block text-amber-300">{h===undefined?LANE[n]:HEROES[h].name}</small></span></div>})}</div>;
 const boost=()=>{const need=score[0]<score[1]?0:score[0]>score[1]?1:2;return talk===need?2:-.5};
 const header=<div className="flex justify-between items-center gap-2"><Crest name={team.name}/><b className="num text-xl text-center">Game {game}: {score[0]} - {score[1]}</b><Crest name={opp.name}/></div>;
 // Semua hero tampil; yang lane bawaannya sama ditaruh paling atas.
 const visible=useMemo(()=>HEROES.map((h,i)=>({h,i})).filter(x=>x.h.name.toLowerCase().includes(search.trim().toLowerCase())).sort((a,b)=>+(b.h.role===pick)-+(a.h.role===pick)||b.h.power-a.h.power),[pick,search]);
 if(first===null)return <>{header}<h2>Susunan pemain</h2>{team.players.slice(0,5).map((p,n)=><label key={n} className="row"><span>{LANE[n]}</span><select className="bg-slate-900 rounded p-1" value={n} onChange={e=>onSwap(n,+e.target.value)}><option value={n}>{p.name}</option>{team.players.map((q,k)=>k>=5&&q.role===p.role?<option key={k} value={k}>{q.name} (sub)</option>:null)}</select></label>)}
  <h2>Format draft</h2><div className="flex gap-2">{(Object.keys(FORMAT) as (keyof typeof FORMAT)[]).map(f=><button key={f} className={`row justify-center! ${fmt===f?'sel':''}`} onClick={()=>setFmt(f)}>{f}</button>)}</div><button className="btn mt-3" onClick={()=>setFirst(true)}>Ambil first pick</button><button className="btn mt-2" onClick={()=>setFirst(false)}>Ambil second pick</button></>;
 return <>{header}
  <div className="flex justify-between my-2 gap-1">{[0,1].map(s=><div key={s} className={`flex gap-1 ${s?'flex-row-reverse':''}`}>{[0,1,2,3,4].map(n=><span key={n}>{slot(list(s,true)[n],true)}</span>)}</div>)}</div>
  <div className={`text-center rounded-xl py-2 border ${turn?.ban?'bg-rose-950 border-rose-700':'bg-sky-950 border-sky-700'}`} aria-live="polite"><b className="num text-xl">{turn?`${turn.ban?'BAN HERO':'PICK HERO'} · ${turn.side?opp.name:team.name}`:'DRAFT SELESAI'}</b>{turn&&<div className="num text-3xl">00:{String(time).padStart(2,'0')}</div>}</div>
  <div className="flex gap-2 my-2">{column(team,0)}{column(opp,1)}</div>
  {turn?<><p className="text-center my-2 font-bold">{turn.side?'Lawan sedang memilih...':`Giliran kamu: pilih lane, lalu hero apa saja untuk di-${turn.ban?'ban':'pick'}`}</p>
  <div className="grid grid-cols-5 gap-1">{LANE.map((l,r)=><button key={l} disabled={turn.side===1||(!turn.ban&&laneTaken(0,r))} className={`row justify-center! text-[11px] px-1 ${pick===r?'sel':''}`} onClick={()=>{setLane(r);setSearch('')}}>{l}</button>)}</div>
  {turn.side===0&&pick>=0&&<><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Cari nama hero..." className="w-full my-2 rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-sky-400"/>
  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">{visible.map(({h,i})=><button key={h.name} disabled={!valid(i)} onClick={()=>choose(i,turn.ban?undefined:pick)} className={`min-w-0 rounded-xl border p-1.5 text-center transition ${valid(i)?'border-slate-600 bg-slate-900 hover:border-sky-400':'border-slate-800 bg-slate-950 opacity-35'}`}><HeroPortrait name={h.name}/><div className="flex justify-between items-center mt-1 px-1"><small className="text-slate-400">{LANE[h.role]}</small><small className="text-amber-300">EXP {h.power}</small></div></button>)}</div>
  {!visible.length&&<p className="text-center text-sm text-slate-400 py-4">Hero tidak ditemukan.</p>}</>}
  </>:<><h2>Motivasi tim</h2>{SPEECH.map((m,i)=><button key={i} className={`row ${talk===i?'sel':''}`} onClick={()=>setTalk(i)}>{m}</button>)}<h2>Taktik map</h2>{TACTICS.map((t,i)=><button key={t} className={`row ${tac===i?'sel':''}`} onClick={()=>setTac(i)}>{t}</button>)}<button className="btn mt-3" onClick={()=>onStart([0,1].map(s=>LANE.map((_,r)=>list(s,false).find(k=>k>=0&&pos[k]===r)??0)),tac,boost())}>Mulai game {game}</button></>}
 </>;
}
