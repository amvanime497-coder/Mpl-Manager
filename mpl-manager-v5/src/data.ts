// Semua nama tim dan pemain di game ini adalah nama samaran; atribut hanya angka simulasi.
import {ROSTERS} from './rosters';
export const ROLES=['EXP','Jungler','Mid','Gold','Roamer'] as const;
export const ACTIVE_MAP={id:-1};
export const MAPS=[
 {id:0,name:'Emberfall Rift',desc:'Erupsi tiap menit ke-3 selama 30 detik.'},
 {id:1,name:'Skyveil Dominion',desc:'Jalur awan: rotasi 30% lebih cepat.'},
 {id:2,name:'Shardwood Hollow',desc:'Semak lebat: hero tersembunyi kecuali musuh ikut masuk.'},
 {id:3,name:'Abyssal Throne',desc:'Air pasang tiap menit ke-3: river melambat 30% dan pusaran menarik hero.'}
] as const;
export const CLASSES=['Fighter','Assassin','Mage','Marksman','Tank'] as const;
const L=(id:string,name:string,t:string)=>({id,name,teams:t.split(',')});
export const LEAGUES=[
 L('id','MRL Indonesia S18','Team Likuid ID,Natus Vincera,Alter Eco,Bigatron by Vitalis,EVOX,ONIX,Dewa Unite Esports,RRK Hosi,Geek Fun ID'),
 L('ph','MRL Philippines','Team Likuid PH,Team Falkon PH,Aurona Gaming PH,ONIX Philippines,TNK Pro Team,Twisted Mines PH,Omega Esports,AP.Brent'),
 L('my','MRL Malaysia','Selangor Red Titans,Team Ray,Team Vamoz,RRK Tora,Bigatron MY by VIS,Team Flaz,Invictos Gaming,AK Esports'),
 L('kh','MRL Cambodia','Galaxi Legenz,CFW Gaming,Burn x Flaz,See You Sun,Impuniti KH,Vigor Apez'),
 L('mena','MRL MENA','Team Falkon,Twisted Mines,Geekey Esports,Team Okupy,Fire Flax,Ulvhednar'),
 L('latam','Liga LATAM','RRK Akira,Viva Keid Stars,Arena 77,Entiti7,Influx Rage,Bestya'),
 L('cn','Liga China','YBNGAME,DianFengYaoGui,Guangzhu Gaming,Wolvez'),
 L('eeca','Liga EECA','Team Spirits,Virtos.pro,Deus Volt,Insillo')];
export type Player={name:string;role:string;mech:number;sense:number;team:number;cons:number;mental:number;comm:number;xp:number;pot:number;age:number;years:number;salary:number;cond?:number;morale?:number;apps?:number;mvp?:number};
export type Team={name:string;players:Player[];coach?:number;bonus?:number};
export type Hero={name:string;role:number;cls:number;power:number};
const r=(a:number,b:number)=>a+Math.floor(Math.random()*(b-a+1));
const mplRoster:Record<string,{role:string;name:string;rating:number}[]>= {
 'Team Likuid ID':[
  {role:'EXP',name:'Aran',rating:84},{role:'Jungler',name:'Kevyn',rating:83},{role:'Mid',name:'Drichal',rating:82},{role:'Gold',name:'Kevan',rating:84},{role:'Roamer',name:'Lyon',rating:82},{role:'Mid',name:'Anavar',rating:78}],
 'Natus Vincera':[
  {role:'EXP',name:'Karas',rating:82},{role:'Jungler',name:'Josua',rating:83},{role:'Mid',name:'Jizay',rating:80},{role:'Gold',name:'Zeon',rating:81},{role:'Roamer',name:'Aphro',rating:82},{role:'EXP',name:'Peb',rating:77},{role:'Jungler',name:'Andoru',rating:81}],
 'Alter Eco':[
  {role:'EXP',name:'Nyno',rating:85},{role:'Jungler',name:'Afan',rating:82},{role:'Mid',name:'Dalvin',rating:81},{role:'Gold',name:'Dingarai',rating:82},{role:'Roamer',name:'Aleksander',rating:82},{role:'Jungler',name:'Reyz',rating:80},{role:'Mid',name:'Halim',rating:78},{role:'Roamer',name:'Ivann',rating:77}],
 'Bigatron by Vitalis':[
  {role:'EXP',name:'Shogan',rating:86},{role:'Jungler',name:'Nael',rating:87},{role:'Mid',name:'Morenno',rating:86},{role:'Gold',name:'EMEN',rating:88},{role:'Roamer',name:'Fyn',rating:85},{role:'Flex',name:'Migel',rating:79}],
 'EVOX':[
  {role:'EXP',name:'Rendi',rating:83},{role:'Jungler',name:'Albret',rating:87},{role:'Mid',name:'Ryza',rating:82},{role:'Gold',name:'Erlan',rating:84},{role:'Roamer',name:'Muiza',rating:83},{role:'EXP',name:'Vhel',rating:78},{role:'Mid',name:'DryanW',rating:79}],
 'ONIX':[
  {role:'EXP',name:'Lutpyi',rating:87},{role:'Jungler',name:'Kywri',rating:91},{role:'Mid',name:'S E N Z',rating:89},{role:'Gold',name:'Kelar',rating:90},{role:'Roamer',name:'Kiboi',rating:88},{role:'Roamer',name:'Samwel',rating:79},{role:'Mid',name:'Kilua',rating:78}],
 'Dewa Unite Esports':[
  {role:'EXP',name:'QIUN',rating:83},{role:'Jungler',name:'Hazlei',rating:83},{role:'Mid',name:'Okta',rating:82},{role:'Gold',name:'Maybi',rating:84},{role:'Roamer',name:'Itoshi Kaisu',rating:83},{role:'Roamer',name:'Shany',rating:78},{role:'Flex',name:'RuL Gud',rating:77}],
 'RRK Hosi':[
  {role:'EXP',name:'Linch',rating:82},{role:'Jungler',name:'Demonkyte',rating:88},{role:'Mid',name:'Rynz',rating:83},{role:'Gold',name:'Kuroki',rating:82},{role:'Roamer',name:'Idong',rating:83},{role:'Mid',name:'Klay',rating:81},{role:'Jungler',name:'Josua',rating:78},{role:'Gold',name:'Artur',rating:78},{role:'Gold',name:'Habiel',rating:77},{role:'Roamer',name:'Excelent99',rating:77}],
 'Geek Fun ID':[
  {role:'EXP',name:'Marsal',rating:83},{role:'Jungler',name:'Nizara',rating:82},{role:'Mid',name:'A B O I',rating:85},{role:'Gold',name:'KenzySky',rating:83},{role:'Roamer',name:'Frenzi',rating:81},{role:'EXP',name:'Febry',rating:77},{role:'Jungler',name:'Maykid',rating:78},{role:'Roamer',name:'AudiTzy',rating:79}]
};
export const makePlayer=(name:string,role:string,base:number):Player=>{const v=(d:number)=>Math.max(55,Math.min(96,base+d));return {name,role,mech:v(r(-2,3)),sense:v(r(-3,3)),team:v(r(-2,2)),cons:v(r(-3,2)),mental:v(r(-2,3)),comm:v(r(-2,2)),xp:v(r(-4,2)),pot:Math.min(97,base+r(3,9)),age:r(18,27),years:r(1,5),salary:Math.max(4,Math.round((base-55)/3)),cond:92,morale:72}};
// Nama fiktif untuk tim atau posisi cadangan yang rosternya belum terverifikasi.
const A=['Ar','Bi','Ca','Di','El','Fa','Gi','Hi','Iq','Ja','Ka','Lu','Mi'],B=['ko','zen','rex','van','mir','dra','nix','lo','ray','sei'];
const fake=(n:number)=>A[n%13]+B[Math.floor(n/13)%10];
export const makeTeams=(league:string):Team[]=>LEAGUES.find(l=>l.id===league)!.teams.map((n,t)=>{
 if(league==='id'&&mplRoster[n])return {name:n,players:mplRoster[n].map(p=>makePlayer(p.name,p.role,p.rating)),coach:1};
 const seed=LEAGUES.slice(0,LEAGUES.findIndex(l=>l.id===league)).reduce((v,l)=>v+l.teams.length,0)+t,real=ROSTERS[n];
 if(!real)return {name:n,players:[...ROLES,...ROLES].map((role,i)=>makePlayer(fake(seed*10+i),role,i<5?78+r(-5,5):70+r(-6,4)))};
 const [base,list]=real,players=list.split(',').map((x,i)=>{const [name,role]=x.split(':');return makePlayer(name,role??ROLES[i],base+(i<5?r(-2,2):-6))});
 ROLES.forEach((role,i)=>{if(!players.slice(5).some(p=>p.role===role))players.push(makePlayer(fake(seed*10+i),role,68+r(-4,4)))});
 return {name:n,players};
});
export const HEROES:Hero[]=[
// Daftar hero mengacu pada katalog Legenda Arena; role di sini adalah lane utama untuk kebutuhan draft simulator.
`Aldos, Alfa, Alukard, Argos, Arlod, Badong, Balmon, Ban, Benedeta, Chow, Sisi, Dirot, Esmeralde, Freyna, Guinevera, Hylda, Hiranah, Jawhed, Khalid, Lapu-Lapo, Leomor, Lukaz, Martin, Masya, Minsitar, Pakito, Phovius, Rubi, Sylvana, Soran, Sin, Terisla, Thamus, Uranos, X.Bork, Yu Chong, Zilung`,
`Amon, Aulos, Barat, Baksia, Fani, Fredin, Gusian, Hanzu, Harlei, Hayabuza, Helkurt, Joi, Yulian, Karin, Lanselot, Leng, Natalya, Nolah, Rojer, Sabre, Suyo, Yi San-sin, Yen`,
`Alise, Aurona, Sesilion, Chang'a, Siklops, Eudara, Faramiz, Gorda, Harits, Kadhita, Kagira, Luo Ye, Lunax, Lilya, Nanna, Novarya, Odetta, Farsha, Selina, Vail, Valentin, Valor, Veksana, Xaviar, Yva, Zask, Zusin, Zetien, Dora`,
`Beatriks, Brodi, Brono, Klaud, Klint, Granjer, Hanabi, Iritel, Iksia, Karri, Kimi, Laila, Lesli, Melisa, Miyu, Moskof, Natan, Obsidya, Popol dan Kupa, Wanwan`,
`Akey, Anjela, Atlaz, Belerik, Karmila, Cip, Digie, Edit, Estas, Florin, Franko, Gatotkoco, Glu, Grok, Hylas, Jonson, Kaza, Kalia, Kufra, Lolyta, Marsel, Matilda, Minotor, Rafaelle, Tigril`
].flatMap((g,role)=>g.split(',').map((name,i)=>({name:name.trim(),role,cls:(i+role)%5,power:72+(i*7+role*3)%17})));
// Meta hero untuk simulasi.
const META:Record<string,number>={Freyna:97,Hiranah:96,Atlaz:96,Pakito:95,Marsel:94,Fani:93,Uranos:92,Nolah:92,Belerik:91,Barat:91,Karmila:91,Selina:90,Eudara:90,Melisa:90,Zusin:90,Rafaelle:89,Klaud:89,Aulos:89,Matilda:89,Minotor:88};
HEROES.forEach(h=>h.power=META[h.name]??Math.min(84,h.power));
export const ovr=(p:Player)=>Math.round((p.mech+p.sense+p.team+p.cons+p.mental+p.comm+p.xp)/7);
