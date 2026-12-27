import {useEffect,useState} from 'react';
const CSS=`.lg{position:fixed;inset:0;z-index:5;overflow:auto;display:flex;padding:32px 24px;background:#0d1430}
.lg-box{margin:auto;width:100%;max-width:360px}
.lg-box img{width:64px;height:64px;border-radius:14px;margin-bottom:24px}
.lg-box h1{font-size:3rem;line-height:1;margin:0 0 8px;text-align:left}
.lg-sub{color:#aab4d8;line-height:1.5}
.lg-list{margin:28px 0;border-top:1px solid #26305c}
.lg-list li{padding:12px 0;border-bottom:1px solid #26305c;line-height:1.4}
.lg-login{width:100%;min-height:52px;border-radius:8px;background:#fff;color:#111827;font-weight:700;font-size:1.05rem}
.lg-login:hover{background:#e8ecf8}.lg-box button:focus-visible,.lg-box a:focus-visible{outline:2px solid #ffd971;outline-offset:3px}
.lg-foot{display:block;text-align:center;margin-top:24px;font-size:.85rem;color:#8892b8;text-decoration:underline}`;
export type Profile={type:'google';name:string;email:string};
const PKEY='mpl-profile',SLOTS=[1,2,3],key=(s:number)=>'mpl2-save-'+s;
const CLIENT_ID:string='70552564719-a6j7jisjkt0mp6n1cj2vjci6b55j3gj9.apps.googleusercontent.com';
const DRIVE='https://www.googleapis.com/drive/v3/files',SCOPE='https://www.googleapis.com/auth/drive.appdata';
const saved=():Profile|null=>{try{return JSON.parse(localStorage.getItem(PKEY)!)}catch{return null}};
export const getProfile=():Profile|null=>{try{const p=JSON.parse(localStorage.getItem(PKEY)!);return token&&p?.type==='google'?p:null}catch{return null}};
const gsi=()=>(window as any).google?.accounts.oauth2;
let token='',expires=0;
const loadGsi=()=>{if(gsi()||document.getElementById('gsi'))return;const s=document.createElement('script');s.id='gsi';s.src='https://accounts.google.com/gsi/client';s.onerror=()=>s.remove();document.head.appendChild(s)};
const getToken=()=>new Promise<string>((ok,no)=>{if(token&&Date.now()<expires)return ok(token);const g=gsi();if(!g){loadGsi();return no(new Error('Google belum siap. Cek internet, lalu coba lagi.'))}
 g.initTokenClient({client_id:CLIENT_ID,hint:saved()?.email,prompt:'',scope:'openid email profile '+SCOPE,error_callback:()=>no(new Error('Jendela login ditutup atau diblokir.')),
  callback:(r:any)=>{if(r.error||!g.hasGrantedAllScopes(r,SCOPE))return no(new Error('Izinkan akses data game agar bisa lanjut.'));token=r.access_token;expires=Date.now()+(r.expires_in-60)*1000;ok(token)}}).requestAccessToken()});
const api=async(url:string,init:RequestInit={})=>{const r=await fetch(url,{...init,headers:{...init.headers,Authorization:'Bearer '+await getToken()}});if(!r.ok)throw new Error('Gagal menghubungi Google ('+r.status+').');return r};
const cloudId=async():Promise<string|undefined>=>(await(await api(DRIVE+'?spaces=appDataFolder&q='+encodeURIComponent("name='mpl-save.json'")+'&fields=files(id)')).json()).files[0]?.id;
const collect=()=>{const saves:Record<string,unknown>={};SLOTS.forEach(s=>{try{const d=JSON.parse(localStorage.getItem(key(s))!);if(d)saves[s]=d}catch{}});return JSON.stringify({app:'mpl-manager',version:1,saves})};
const hasData=()=>SLOTS.some(s=>localStorage.getItem(key(s)));
const clearSlots=()=>SLOTS.forEach(s=>localStorage.removeItem(key(s)));
const valid=(d:any)=>!!d&&Array.isArray(d.teams)&&d.teams.every((t:any)=>typeof t?.name==='string'&&Array.isArray(t.players)&&t.players.length>=5)&&!!d.teams[d.me]&&typeof d.season==='number'&&typeof d.week==='number'&&Array.isArray(d.games)&&Array.isArray(d.champs);
const parse=(text:string)=>{const j=JSON.parse(text);if(j.app!=='mpl-manager'||j.version!==1)throw new Error('Bukan data MPL Manager.');
 const list=SLOTS.filter(s=>j.saves[s]).map(s=>[s,j.saves[s]] as [number,any]);if(!list.every(x=>valid(x[1])))throw new Error('Data rusak.');return list};
const write=(list:[number,any][])=>{const old=list.map(([s])=>[s,localStorage.getItem(key(s))] as const);
 try{list.forEach(([s,d])=>localStorage.setItem(key(s),JSON.stringify({...d,slot:s})))}
 catch{old.forEach(([s,v])=>v===null?localStorage.removeItem(key(s)):localStorage.setItem(key(s),v));throw new Error('Penyimpanan penuh. Data lama tetap aman.')}};
const download=async()=>{const id=await cloudId();return id?(await api(DRIVE+'/'+id+'?alt=media')).text():null};
const push=async(body:string)=>{const id=await cloudId()??(await(await api(DRIVE,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'mpl-save.json',parents:['appDataFolder']})})).json()).id;
 await api('https://www.googleapis.com/upload/drive/v3/files/'+id+'?uploadType=media',{method:'PATCH',body});localStorage.setItem('mpl-synced',body)};
let ready=false,busySync=false;
const sync=async()=>{if(!ready||busySync||Date.now()>=expires)return;const body=collect();if(body===localStorage.getItem('mpl-synced'))return;
 busySync=true;try{await push(body)}catch{}busySync=false};
setInterval(sync,10000);document.addEventListener('visibilitychange',sync);
const pull=async(email:string)=>{const owner=localStorage.getItem('mpl-owner');if(owner&&owner!==email){clearSlots();localStorage.removeItem('mpl-synced')}
 const cloud=await download();
 if(cloud&&cloud!==localStorage.getItem('mpl-synced')){const list=parse(cloud);if(hasData())localStorage.setItem('mpl-backup',collect());clearSlots();write(list);localStorage.setItem('mpl-synced',cloud)}
 else if(hasData()||cloud)await push(collect());
 localStorage.setItem('mpl-owner',email);ready=true};

function Download(){
 const ua=navigator.userAgent;
 if(matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||document.referrer.startsWith('android-app://'))return null;
 if(/iPhone|iPad/.test(ua))return <p className="text-sm my-3">Pasang di iPhone: buka di Safari, ketuk Bagikan, lalu “Tambah ke Layar Utama”.</p>;
 return <a className="block text-center rounded-lg border border-slate-600 py-3 mt-3" href="/mrl-manager.apk" download>Download aplikasi Android</a>}

export default function Account({profile,onProfile}:{profile:Profile|null;onProfile:(p:Profile|null)=>void}){
 const [msg,setMsg]=useState(''),[pending,setPending]=useState<[number,any][]|null>(null),[del,setDel]=useState(false),[busy,setBusy]=useState(false);
 useEffect(loadGsi,[]);
 const run=async(f:()=>Promise<void>)=>{setBusy(true);setMsg('');try{await f()}catch(e){setMsg((e as Error).message)}setBusy(false)};
 const login=()=>run(async()=>{const u=await(await api('https://www.googleapis.com/oauth2/v3/userinfo')).json();
  await pull(u.email);
  const p:Profile={type:'google',name:u.name,email:u.email};localStorage.setItem(PKEY,JSON.stringify(p));onProfile(p)});
 const exportData=()=>{const body=collect();if(!hasData()){setMsg('Belum ada karier untuk diekspor.');return}
  const url=URL.createObjectURL(new Blob([body],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='mpl-manager-cadangan.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setMsg('File cadangan diunduh.')};
 const pick=async(f?:File)=>{setPending(null);if(!f)return;try{const list=parse(await f.text());if(!list.length)throw 0;setPending(list);setMsg('')}catch{setMsg('File tidak bisa dibaca.')}};
 const restore=()=>{try{write(pending!);setMsg('Data berhasil diimpor. Buka Muat karier.')}catch(e){setMsg((e as Error).message)}setPending(null)};
 const logout=async()=>{await sync();ready=false;expires=0;token='';localStorage.removeItem(PKEY);onProfile(null)};
 const wipe=()=>{if(!del){setDel(true);return}run(async()=>{ready=false;const id=await cloudId();if(id)await api(DRIVE+'/'+id,{method:'DELETE'});gsi()?.revoke(token);clearSlots();['mpl-synced','mpl-owner','mpl-backup'].forEach(k=>localStorage.removeItem(k));logout()})};
 const status=msg&&<p role="status" className="text-amber-300 my-2">{msg}</p>;

 if(!profile)return <div className="lg"><style>{CSS}</style><div className="lg-box">
  <img src="/icon-192.png" alt=""/><h1>MRL Manager</h1><p className="lg-sub">Pimpin klub Land of Down Anda dan bangun dinasti juara.</p>
  <ul className="lg-list"><li>Atur draft, taktik, dan ruang ganti</li><li>Negosiasi sponsor dan bursa transfer</li><li>Karier tersimpan di akun Google Anda</li></ul>
  <button className="lg-login" disabled={busy} onClick={login}>{busy?'Menghubungkan…':'Masuk dengan Google'}</button>
  <Download/>{status}<a className="lg-foot" href="/privacy.html" target="_blank" rel="noreferrer">Kebijakan privasi</a></div></div>;
 return <><h2>Akun & data</h2>
  <div className="panel my-2"><b>{profile.name}</b><small className="block">{profile.email}</small>
   <button className="text-sky-300" onClick={logout}>Keluar</button></div>
  <div className="panel my-2"><p>Karier tersimpan otomatis ke akun Google Anda.</p>
   <button className="btn my-2" onClick={exportData}>Ekspor data</button>
   <label className="block">Impor data<input type="file" accept=".json,application/json" className="block w-full my-2" onChange={e=>{pick(e.target.files?.[0]);e.target.value=''}}/></label>
   {pending&&<div><p>Slot berikut akan ditimpa:</p>{pending.map(([s,d])=><p key={s}>Slot {s}: {d.teams[d.me].name}, musim {d.season}</p>)}
    <button className="btn my-2" onClick={restore}>Timpa dan impor</button><button className="text-sky-300" onClick={()=>setPending(null)}>Batal</button></div>}
   {status}</div>
  <button className="text-rose-300" disabled={busy} onClick={wipe}>{del?'Ketuk lagi: hapus permanen akun dan semua karier':'Hapus akun dan data'}</button><Download/></>}
