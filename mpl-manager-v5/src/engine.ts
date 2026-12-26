import {COACHES} from './coaches';
import {Team,Hero,HEROES,ovr} from './data';
export const TACTICS=['1-3-1: tekan lane samping','1-2-2: standar','4-1: split push','Ambush: sembunyi di semak'];
export type Ev={min:number;side:number;type:'farm'|'jungle'|'gank'|'fight'|'turtle'|'lord'|'lordPush'|'lordDefense'|'turret'|'base';text:string;lane:number;kills:number[];towers:number[];game?:number;pushIndex?:number;streak?:string;ambush?:boolean};
export type Result={winner:number;events:Ev[];mvp:string;gameScores?:number[][];pts?:Record<string,number>};
export const autoPick=(taken:number[],role:number)=>{const choices=HEROES.map((h,i)=>({h,i})).filter(x=>x.h.role===role&&!taken.includes(x.i));return (choices.sort((a,b)=>b.h.power-a.h.power)[0]??{i:0}).i};
export const counters=(a:Hero,b:Hero)=>(a.cls+1)%5===b.cls;
export function simulate(a:Team,b:Team,picks:number[][]=[],tactic=[0,0],rnd=Math.random,changes:{min:number;t:number}[]=[]):Result{
 if(!picks.length){const taken:number[]=[];picks=[[],[]];for(let role=0;role<5;role++)for(let side=0;side<2;side++){const h=autoPick(taken,role);taken.push(h);picks[side].push(h)}}
 const T=[a,b],events:Ev[]=[],kills=[0,0],towers=[9,9],laneTowers=[[3,3,3],[3,3,3]],gold=[0,0],score:Record<string,number>={};
 const lineup=(side:number)=>T[side].players.slice(0,5);
 const jungler=(side:number)=>lineup(side).find(p=>p.role==='Jungler')??lineup(side)[1];
 // Taktik tim kita bisa diganti di tengah game (scrim).
 const tc=(side:number,m:number)=>(side===0?changes.filter(c=>c.min<=m).pop()?.t:undefined)??tactic[side];
 // Comeback hanya mungkin di sebagian kecil game.
 const canEpic=rnd()<.4;
 const teamRating=(side:number)=>{const ps=lineup(side),avg=ps.reduce((v,p)=>v+ovr(p),0)/5;const roles=ps.filter(p=>['EXP','Jungler','Mid','Gold','Roamer'].includes(p.role)).length;return avg+(roles===5?1.3:-1.5)+(COACHES[T[side].coach??0]?.boost??0)+(T[side].bonus??0)};
 const strength=(side:number,min:number)=>{let v=teamRating(side);lineup(side).forEach((p,i)=>{const h=HEROES[picks[side][i]??autoPick([],i)];v+=(h.power-80)*.075+((p.cond??90)-90)*.035+((p.morale??70)-70)*.025;if(picks[1-side]?.some(j=>counters(h,HEROES[j])))v+=.35});const t=tc(side,min);if(canEpic&&min>=14&&kills[1-side]-kills[side]>=8)v+=1.5;if(t===0)v+=min>=8?.8:0;if(t===2)v+=min<12?-.5:1.2;if(t===3)v+=min<14?1.2:-.6;const pl:number[]=(T[side] as any).plan??[];v+=(pl[0]??0)*.6+(pl[4]??0)*.6;if(min<=10)v+=(pl[1]??0)*1.2;if(lordCount>0)v+=(pl[2]??0)*1.2;if(kills[1-side]>kills[side])v+=(pl[3]??0)*1.2;return v+gold[side]*.018};
 const duel=(min:number,bonus=[0,0])=>{const d=(strength(0,min)+bonus[0])-(strength(1,min)+bonus[1]);const chance=Math.max(.12,Math.min(.88,1/(1+Math.exp(-d/13))));return rnd()<chance?0:1};
 // Perintah dari ruang ganti untuk tim kita (side 0).
 const orders:string[]=(a as any).orders??[],has=(x:string)=>orders.includes(x),said=new Set<string>();
 const NOTE:Record<string,[Ev['type'],string]>={lord:['lord','kumpul di pit Lord'],turtle:['turtle','rotasi ambil Turtle'],guard:['gank','Roamer menjaga teman'],ambush:['gank','menyergap dari semak'],kill:['fight','kejar kill'],farm:['jungle','farming camp'],base:['base','langsung hancurkan base']};
 const lanes=['EXP','Mid','Gold'];let min=1,lordCount=0,comeback=false;
 // Durasi diacak 14-30 menit. Kalau kekuatan tim jomplang, game cenderung lebih cepat.
 let duration=14+Math.floor(rnd()*17);
 if(Math.abs(teamRating(0)-teamRating(1))>4&&rnd()<.5)duration=Math.max(14,duration-5);
 // Fase pengepungan: war penentu, turret jatuh satu per satu (jeda 2 menit), lalu base.
 const siegeStart=duration-7;
 // Turret jatuh satu per satu. Pemenang wajib menghabiskan 9 turret sebelum base.
 let lordBy=-1;
 const spread=(n:number,from:number,to:number)=>[...Array(n)].map((_,i)=>from+Math.round(i*(to-from)/Math.max(1,n-1)));
 // Turret direbut lewat war: tim yang menang duel yang menghancurkan.
 const slots=spread(6+Math.floor(rnd()*5),3,siegeStart-1);
 const breakTurret=(s:number)=>{const e=1-s,max=Math.max(...laneTowers[e]);if(max<=0)return -1;
  const open=[0,1,2].filter(i=>laneTowers[e][i]===max),l=open[Math.floor(rnd()*open.length)],tier=3-max,lord=lordBy===s;if(lord)lordBy=-1;
  laneTowers[e][l]--;towers[e]--;gold[s]+=1.7;
  add(s,lord?'lordPush':'turret',`${lord?'Lord dan ':''}${T[s].name} menghancurkan turret ${['outer','inner','base'][tier]} di ${lanes[l]} lane`,l,{pushIndex:tier});return l};
 const add=(side:number,type:Ev['type'],text:string,lane:number,extra:Partial<Ev>={})=>{const k=side===0?orders.find(o=>NOTE[o]?.[0]===type&&!said.has(o)):undefined;if(k){said.add(k);text=`Sesuai instruksi (${NOTE[k][1]}): ${text}`}events.push({min,side,type,text,lane,kills:[...kills],towers:[...towers],...extra})};
 // Turret outer baru bisa jatuh menit 4, inner menit 8, base turret menit 12.
 const unlock=[4,8,12];
 while(min<siegeStart){
  const lane=Math.floor(rnd()*3),roll=rnd();
  // Farming jungle adalah aktivitas rutin, bukan setiap menit team fight.
  const type:Ev['type']=min<3?'farm':roll<.34?'jungle':roll<.44?'gank':roll<.52?'fight':roll<.69?'turret':min<=10&&roll<.82?'turtle':'farm';
  const s=duel(min,type==='turtle'?[has('turtle')?12:0,has('noturtle')?12:0]:type==='gank'&&(has('guard')||has('ambush'))?[10,0]:[0,0]),hero=Math.floor(rnd()*5),p=T[s].players[hero];let text='';
  if(type==='farm'){gold[s]+=.7;text=`${T[s].name} mengamankan minion wave di ${lanes[lane]} lane`;add(s,type,text,lane)}
  if(type==='jungle'){const j=jungler(s),camps=['Purple Buff','Red Buff','Lithowanderer','Fire Beetle','Lava Golem','Scaled Lizard','Crab'];const camp=camps[Math.floor(rnd()*camps.length)];gold[s]+=1.15;score[j.name]=(score[j.name]||0)+.5;text=`${j.name} (${T[s].name}) melakukan jungling dan mengamankan ${camp}`;add(s,type,text,lane)}
  if(type==='gank'){kills[s]++;gold[s]+=1;const j=jungler(s);const ambush=rnd()<(s===0&&has('ambush')?.95:tc(s,min)===3?.8:.2);text=ambush?`AMBUSH! ${j.name} muncul dari semak di ${lanes[lane]} lane`:`${j.name} melakukan rotasi dan gank di ${lanes[lane]} lane`;score[j.name]=(score[j.name]||0)+1;add(s,type,text,lane,{ambush})}
  if(type==='fight'){const epic=canEpic&&!comeback&&min>=12&&kills[1-s]-kills[s]>=8;if(epic){comeback=true;gold[s]+=8;kills[s]+=3;}const x=rnd(),k=x<.03?5:x<.12?4:x<.28?3:x<.58?2:1,streak=['','','DOUBLE KILL','TRIPLE KILL','MANIAC','SAVAGE'][k];kills[s]+=k+Math.floor(rnd()*3);kills[1-s]+=Math.floor(rnd()*3);gold[s]+=1.5;text=streak?`${streak}! ${p.name} (${T[s].name}) di ${lanes[lane]} lane`:`${p.name} mendapat kill di team fight ${lanes[lane]} lane`;score[p.name]=(score[p.name]||0)+k*2;add(s,type,epic?`EPIC COMEBACK! ${T[s].name} membalikkan keadaan lewat war di ${lanes[lane]} lane`:text,lane,{streak:epic?'EPIC COMEBACK':streak})}
  if(type==='turtle'){gold[s]+=1.8;kills[s]+=2;kills[1-s]+=1;text=`${T[s].name} mengamankan Turtle`;add(s,type,text,lane)}
  if(type==='turret'){text=`${T[s].name} menekan pertahanan lawan`;add(s,'farm',text,lane)}
  if(min>=7&&min%6===1&&type!=='turtle'&&type!=='turret'){
   // Lord hanya bergerak di satu lane. Tim lawan dapat melakukan defense sebelum turret terkena hit.
   lordCount++;const L=has('lord')?duel(min,[14,0]):has('skiplord')?duel(min,[0,14]):s,lordLane=lane,enemy=1-L;gold[L]+=2.5;kills[L]+=3+Math.floor(rnd()*3);kills[1-L]+=Math.floor(rnd()*3);const lordWinner=duel(min,[1.8,1.8]);
   add(L,'lord',`${T[L].name} mengamankan Lord setelah perebutan objektif`,lordLane);
   if(lordWinner!==L){add(enemy,'lordDefense',`${T[enemy].name} berhasil mengusir Lord dari area pit sebelum push`,lordLane);}
   else lordBy=L;
  }
  if(slots.includes(min)){const x=duel(min);if(towers[1-x]>3)breakTurret(x)}
  min++;
 }
 // Penyerang ditentukan dari keadaan game saat itu (kekuatan, gold, kill), jadi comeback tetap bisa terjadi.
 // War terakhir dimenangkan tim yang turretnya lebih banyak; kalau sama, baru diadu.
 const w=towers[0]===towers[1]?duel(siegeStart):towers[0]>towers[1]?0:1,e=1-w;let l=Math.floor(rnd()*3);
 kills[w]+=3;kills[e]+=Math.floor(rnd()*2);gold[w]+=2;
 const star=lineup(w)[Math.floor(rnd()*5)];score[star.name]=(score[star.name]||0)+3;
 if(w===0){if(has('kill'))kills[0]+=5;if(has('farm')){gold[0]+=3;duration+=3}if(has('base'))duration=Math.max(siegeStart+3,duration-3)}
 add(w,'fight',`WAR PENENTUAN! ${T[w].name} memenangkan team fight dan mulai mengepung ${lanes[l]} lane`,l);
 const left=towers[e],span=duration-1-siegeStart;
 for(let k=0;k<left;k++){min=siegeStart+1+Math.floor(k*span/left);l=breakTurret(w)}
 min=duration;
 add(w,'base',`${T[w].name} menghancurkan base lawan di menit ${duration}!`,l);
 return {winner:w,events,mvp:[...lineup(w)].sort((x,y)=>(score[y.name]||0)-(score[x.name]||0))[0].name,pts:score};
}
export const sumPts=(games:Result[])=>games.reduce((t,g)=>{Object.entries(g.pts??{}).forEach(([k,v])=>t[k]=(t[k]??0)+v);return t},{} as Record<string,number>);
export function simulateBO3(a:Team,b:Team,picks:number[][]=[],tactic=[0,0],rnd=Math.random):Result{
 const games:Result[]=[];let wins=[0,0];for(let g=0;g<3&&Math.max(...wins)<2;g++){const r=simulate(a,b,g===0?picks:[],tactic,rnd);games.push(r);wins[r.winner]++}
 const last=games[games.length-1],winner=wins[0]>wins[1]?0:1;const all=games.flatMap((g,i)=>g.events.map(e=>({...e,game:i+1,min:e.min})));return {winner,pts:sumPts(games),events:all,mvp:last.mvp,gameScores:games.map(g=>[g.winner===0?1:0,g.winner===1?1:0])};
}
export const rounds=(n:number)=>n%2?n:n-1;
export const weeks=(n:number)=>rounds(n)*2;
export const stages=(n:number)=>n<6?['Semifinal','Grand final']:['Play-in','Upper semifinal','Lower semifinal','Upper final','Lower final','Grand final'];
export function schedule(n:number):number[][][]{const ids=[...Array(n+n%2).keys()];return [...Array(rounds(n))].map(()=>{const w=[...Array(ids.length/2)].map((_,i)=>[ids[i],ids[ids.length-1-i]]).filter(f=>f.every(x=>x<n));ids.splice(1,0,ids.pop()!);return w})}
export type Game={week:number;a:number;b:number;winner:number;score:number[]};
export function standings(n:number,games:Game[]){const t=[...Array(n)].map((_,id)=>({id,w:0,l:0,diff:0}));games.filter(g=>g.week<weeks(n)).forEach(g=>[g.a,g.b].forEach((id,s)=>{g.winner===id?t[id].w++:t[id].l++;t[id].diff+=g.score[s]-g.score[1-s]}));return t.sort((x,y)=>y.w-x.w||y.diff-x.diff)}
export function fixtures(week:number,games:Game[],n:number):number[][]{const W=weeks(n),k=week-W;if(k<0){const all=schedule(n);return all[week%all.length]}
 const s=standings(n,games).map(t=>t.id),g=(x:number)=>games.filter(m=>m.week===W+x),win=(x:number,i=0)=>g(x)[i].winner,lose=(x:number,i=0)=>g(x)[i].a+g(x)[i].b-g(x)[i].winner;
 if(n<6)return k===0?[[s[0],s[3]],[s[1],s[2]]]:k===1?[[win(0,0),win(0,1)]]:[];
 const f=[()=>[[s[2],s[5]],[s[3],s[4]]],()=>[[s[0],win(0,1)],[s[1],win(0,0)]],()=>[[lose(1,0),lose(1,1)]],()=>[[win(1,0),win(1,1)]],()=>[[lose(3),win(2)]],()=>[[win(3),win(4)]]];return f[k]?.()??[]}
