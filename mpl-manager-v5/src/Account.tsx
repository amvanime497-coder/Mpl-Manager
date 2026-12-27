import {useEffect,useRef,useState} from 'react';
export type Profile={type:'guest'|'google';name:string;email?:string};
const PKEY='mpl-profile',SLOTS=[1,2,3],key=(s:number)=>'mpl2-save-'+s;
const CLIENT_ID:string|undefined=(import.meta as any).env.VITE_GOOGLE_CLIENT_ID;
export const getProfile=():Profile|null=>{try{return JSON.parse(localStorage.getItem(PKEY)!)}catch{return null}};
const decode=(jwt:string)=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(jwt.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
const valid=(d:any)=>!!d&&Array.isArray(d.teams)&&d.teams.every((t:any)=>typeof t?.name==='string'&&Array.isArray(t.players)&&t.players.length>=5)&&!!d.teams[d.me]&&typeof d.season==='number'&&typeof d.week==='number'&&Array.isArray(d.games)&&Array.isArray(d.champs);

export default function Account({profile,onProfile}:{profile:Profile|null;onProfile:(p:Profile|null)=>void}){
 const gbtn=useRef<HTMLDivElement>(null),[msg,setMsg]=useState(''),[pending,setPending]=useState<[number,any][]|null>(null),[del,setDel]=useState(false);
 const signIn=(p:Profile)=>{try{localStorage.setItem(PKEY,JSON.stringify(p))}catch{}onProfile(p)};
 useEffect(()=>{if(!CLIENT_ID||profile?.type==='google')return;
  const init=()=>{const g=(window as any).google?.accounts.id;if(!g||!gbtn.current)return;
   g.initialize({client_id:CLIENT_ID,callback:(r:{credential:string})=>{try{const u=decode(r.credential);signIn({type:'google',name:u.name,email:u.email})}catch{setMsg('Login gagal. Coba lagi.')}}});
   g.renderButton(gbtn.current,{theme:'filled_blue',size:'large',text:'signin_with',width:280})};
  if((window as any).google){init();return}
  const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=init;s.onerror=()=>setMsg('Login Google butuh internet. Anda bisa main sebagai tamu.');document.head.appendChild(s)},[profile]);

 const exportData=()=>{const saves:Record<string,unknown>={};SLOTS.forEach(s=>{try{const d=JSON.parse(localStorage.getItem(key(s))!);if(d)saves[s]=d}catch{}});
  if(!Object.keys(saves).length){setMsg('Belum ada karier untuk diekspor.');return}
  const url=URL.createObjectURL(new Blob([JSON.stringify({app:'mpl-manager',version:1,saves})],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download=`mpl-manager-${new Date().toISOString().slice(0,10)}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  setMsg('File cadangan diunduh. Pindahkan ke perangkat baru, lalu pilih Impor data.')};
 const pick=async(f?:File)=>{setPending(null);if(!f)return;
  try{if(f.size>8e6)throw 0;const j=JSON.parse(await f.text());if(j.app!=='mpl-manager'||j.version!==1)throw 0;
   const list=SLOTS.filter(s=>j.saves[s]).map(s=>[s,j.saves[s]] as [number,any]);
   if(!list.length||!list.every(x=>valid(x[1])))throw 0;setPending(list);setMsg('')}
  catch{setMsg('File tidak bisa dibaca. Pilih file cadangan MPL Manager yang asli.')}};
 const restore=()=>{const old=pending!.map(([s])=>[s,localStorage.getItem(key(s))] as const);
  try{pending!.forEach(([s,d])=>localStorage.setItem(key(s),JSON.stringify({...d,slot:s})));setMsg('Data berhasil diimpor. Buka Muat karier.')}
  catch{old.forEach(([s,v])=>v===null?localStorage.removeItem(key(s)):localStorage.setItem(key(s),v));setMsg('Impor gagal: penyimpanan penuh. Data lama tetap aman.')}
  setPending(null)};
 const logout=()=>{(window as any).google?.accounts.id.disableAutoSelect();localStorage.removeItem(PKEY);onProfile(null)};
 const wipe=()=>{if(!del){setDel(true);return}SLOTS.forEach(s=>localStorage.removeItem(key(s)));logout()};
 const privacy=<a className="text-sky-300 underline block my-3" href="/privacy.html" target="_blank" rel="noreferrer">Kebijakan privasi</a>;
 const status=msg&&<p role="status" className="text-amber-300 my-2">{msg}</p>;
 const google=profile?.type!=='google'&&CLIENT_ID&&<div ref={gbtn} className="flex justify-center my-3"/>;

 if(!profile)return <div className="text-center py-10"><h1>MRL Manager</h1><p>Masuk untuk mulai bermain</p>{google}
  <button className="btn my-3" onClick={()=>signIn({type:'guest',name:'Tamu'})}>Main sebagai tamu</button>{privacy}{status}</div>;
 return <><h2>Akun & data</h2>
  <div className="panel my-2"><b>{profile.name}</b><small className="block">{profile.email??'Mode tamu'}</small>{google}
   <button className="text-sky-300" onClick={logout}>Keluar</button></div>
  <div className="panel my-2"><p>Kemajuan disimpan di perangkat ini. Sebelum ganti perangkat, ekspor dulu.</p>
   <button className="btn my-2" onClick={exportData}>Ekspor data</button>
   <label className="block">Impor data<input type="file" accept=".json,application/json" className="block w-full my-2" onChange={e=>{pick(e.target.files?.[0]);e.target.value=''}}/></label>
   {pending&&<div><p>Slot berikut akan ditimpa:</p>{pending.map(([s,d])=><p key={s}>Slot {s}: {d.teams[d.me].name}, musim {d.season}</p>)}
    <button className="btn my-2" onClick={restore}>Timpa dan impor</button><button className="text-sky-300" onClick={()=>setPending(null)}>Batal</button></div>}
   {status}</div>
  <button className="text-rose-300" onClick={wipe}>{del?'Ketuk lagi: hapus permanen akun dan semua karier':'Hapus akun dan data'}</button>{privacy}</>}
