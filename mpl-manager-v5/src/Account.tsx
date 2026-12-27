import {useEffect,useState} from 'react';
export type Profile={type:'google';name:string;email:string};
const PKEY='mpl-profile',SLOTS=[1,2,3],key=(s:number)=>'mpl2-save-'+s;
const CLIENT_ID:string='70552564719-a6j7jisjkt0mp6n1cj2vjci6b55j3gj9.apps.googleusercontent.com';
const DRIVE='https://www.googleapis.com/drive/v3/files',SCOPE='https://www.googleapis.com/auth/drive.appdata';
export const getProfile=():Profile|null=>{try{const p=JSON.parse(localStorage.getItem(PKEY)!);return p?.type==='google'?p:null}catch{return null}};
const gsi=()=>(window as any).google?.accounts.oauth2;
let token='',expires=0;
const loadGsi=()=>{if(gsi()||document.getElementById('gsi'))return;const s=document.createElement('script');s.id='gsi';s.src='https://accounts.google.com/gsi/client';s.onerror=()=>s.remove();document.head.appendChild(s)};
const getToken=()=>new Promise<string>((ok,no)=>{if(token&&Date.now()<expires)return ok(token);const g=gsi();if(!g){loadGsi();return no(new Error('Google belum siap. Cek internet, lalu coba lagi.'))}
 g.initTokenClient({client_id:CLIENT_ID,scope:'openid email profile '+SCOPE,error_callback:()=>no(new Error('Jendela login ditutup atau diblokir.')),
  callback:(r:any)=>{if(r.error||!g.hasGrantedAllScopes(r,SCOPE))return no(new Error('Izinkan akses data game agar bisa lanjut.'));token=r.access_token;expires=Date.now()+(r.expires_in-60)*1000;ok(token)}}).requestAccessToken()});
const api=async(url:string,init:RequestInit={})=>{const r=await fetch(url,{...init,headers:{...init.headers,Authorization:'Bearer '+await getToken()}});if(!r.ok)throw new Error('Gagal menghubungi Google ('+r.status+').');return r};
const cloudId=async():Promise<string|undefined>=>(await(await api(DRIVE+'?spaces=appDataFolder&q='+encodeURIComponent("name='mpl-save.json'")+'&fields=files(id)')).json()).files[0]?.id;
const collect=()=>{const saves:Record<string,unknown>={};SLOTS.forEach(s=>{try{const d=JSON.parse(localStorage.getItem(key(s))!);if(d)saves[s]=d}catch{}});return Object.keys(saves).length?JSON.stringify({app:'mpl-manager',version:1,saves}):null};
const valid=(d:any)=>!!d&&Array.isArray(d.teams)&&d.teams.every((t:any)=>typeof t?.name==='string'&&Array.isArray(t.players)&&t.players.length>=5)&&!!d.teams[d.me]&&typeof d.season==='number'&&typeof d.week==='number'&&Array.isArray(d.games)&&Array.isArray(d.champs);
const parse=(text:string)=>{const j=JSON.parse(text);if(j.app!=='mpl-manager'||j.version!==1)throw new Error('Bukan data MPL Manager.');
 const list=SLOTS.filter(s=>j.saves[s]).map(s=>[s,j.saves[s]] as [number,any]);if(!list.length||!list.every(x=>valid(x[1])))throw new Error('Data rusak.');return list};
const write=(list:[number,any][])=>{const old=list.map(([s])=>[s,localStorage.getItem(key(s))] as const);
 try{list.forEach(([s,d])=>localStorage.setItem(key(s),JSON.stringify({...d,slot:s})))}
 catch{old.forEach(([s,v])=>v===null?localStorage.removeItem(key(s)):localStorage.setItem(key(s),v));throw new Error('Penyimpanan penuh. Data lama tetap aman.')}};
const download=async()=>{const id=await cloudId();return id?parse(await(await api(DRIVE+'/'+id+'?alt=media')).text()):null};

export default function Account({profile,onProfile}:{profile:Profile|null;onProfile:(p:Profile|null)=>void}){
 const [msg,setMsg]=useState(''),[pending,setPending]=useState<[number,any][]|null>(null),[del,setDel]=useState(false),[busy,setBusy]=useState(false);
 useEffect(loadGsi,[]);
 const run=async(f:()=>Promise<void>)=>{setBusy(true);setMsg('');try{await f()}catch(e){setMsg((e as Error).message)}setBusy(false)};
 const login=()=>run(async()=>{const u=await(await api('https://www.googleapis.com/oauth2/v3/userinfo')).json();
  if(!collect()){const list=await download();if(list)write(list)}
  const p:Profile={type:'google',name:u.name,email:u.email};localStorage.setItem(PKEY,JSON.stringify(p));onProfile(p)});
 const upload=()=>run(async()=>{const body=collect();if(!body)throw new Error('Belum ada karier untuk disimpan.');
  const id=await cloudId()??(await(await api(DRIVE,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'mpl-save.json',parents:['appDataFolder']})})).json()).id;
  await api('https://www.googleapis.com/upload/drive/v3/files/'+id+'?uploadType=media',{method:'PATCH',body});setMsg('Tersimpan di akun Google Anda.')});
 const fetchCloud=()=>run(async()=>{const list=await download();if(!list)throw new Error('Belum ada data di akun ini.');setPending(list)});
 const exportData=()=>{const body=collect();if(!body){setMsg('Belum ada karier untuk diekspor.');return}
  const url=URL.createObjectURL(new Blob([body],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='mpl-manager-cadangan.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setMsg('File cadangan diunduh.')};
 const pick=async(f?:File)=>{setPending(null);if(!f)return;try{setPending(parse(await f.text()));setMsg('')}catch{setMsg('File tidak bisa dibaca.')}};
 const restore=()=>{try{write(pending!);setMsg('Data berhasil diimpor. Buka Muat karier.')}catch(e){setMsg((e as Error).message)}setPending(null)};
 const logout=()=>{token='';localStorage.removeItem(PKEY);onProfile(null)};
 const wipe=()=>{if(!del){setDel(true);return}run(async()=>{const id=await cloudId();if(id)await api(DRIVE+'/'+id,{method:'DELETE'});gsi()?.revoke(token);SLOTS.forEach(s=>localStorage.removeItem(key(s)));logout()})};
 const status=msg&&<p role="status" className="text-amber-300 my-2">{msg}</p>;

 if(!profile)return <div className="text-center py-10"><h1>MRL Manager</h1><p>Masuk dengan Google untuk bermain. Karier Anda ikut akun ini.</p>
  <button className="btn my-3" disabled={busy||!CLIENT_ID} onClick={login}>{busy?'Menghubungkan…':'Masuk dengan Google'}</button>{!CLIENT_ID&&<p>Login belum dikonfigurasi (VITE_GOOGLE_CLIENT_ID).</p>}{status}</div>;
 return <><h2>Akun & data</h2>
  <div className="panel my-2"><b>{profile.name}</b><small className="block">{profile.email}</small>
   <button className="text-sky-300" onClick={logout}>Keluar</button></div>
  <div className="panel my-2"><p>Sebelum pindah perangkat, tekan Simpan ke akun. Di perangkat baru, masuk dengan akun yang sama.</p>
   <button className="btn my-2" disabled={busy} onClick={upload}>Simpan ke akun</button>
   <button className="btn my-2" disabled={busy} onClick={fetchCloud}>Ambil dari akun</button>
   <button className="btn my-2" onClick={exportData}>Ekspor data</button>
   <label className="block">Impor data<input type="file" accept=".json,application/json" className="block w-full my-2" onChange={e=>{pick(e.target.files?.[0]);e.target.value=''}}/></label>
   {pending&&<div><p>Slot berikut akan ditimpa:</p>{pending.map(([s,d])=><p key={s}>Slot {s}: {d.teams[d.me].name}, musim {d.season}</p>)}
    <button className="btn my-2" onClick={restore}>Timpa dan impor</button><button className="text-sky-300" onClick={()=>setPending(null)}>Batal</button></div>}
   {status}</div>
  <button className="text-rose-300" disabled={busy} onClick={wipe}>{del?'Ketuk lagi: hapus permanen akun dan semua karier':'Hapus akun dan data'}</button></>}
