// MPL ID Season 18 roster: nama dan role mengikuti publikasi roster 20 Agustus 2026.
// Angka atribut adalah estimasi simulasi untuk gameplay, bukan statistik resmi pemain.
import {ROSTERS} from './rosters';
export const ROLES=['EXP','Jungler','Mid','Gold','Roamer'] as const;
export const MAPS=[
 {id:0,name:'Sanctum Island',desc:'Map utama MLBB dengan tiga lane dan area jungle.'},
 {id:1,name:'The Western Expanse',desc:'Tema battlefield klasik dengan nuansa gurun dan hijau.'},
 {id:2,name:'Imperial Sanctuary',desc:'Tema battlefield hutan dan reruntuhan Moniyan.'}
] as const;
export const CLASSES=['Fighter','Assassin','Mage','Marksman','Tank'] as const;
const L=(id:string,name:string,t:string)=>({id,name,teams:t.split(',')});
export const LEAGUES=[
 L('id','MPL Indonesia S18','Team Liquid ID,Natus Vincere,Alter Ego,Bigetron by Vitality,EVOS,ONIC,Dewa United Esports,RRQ Hoshi,Geek Fam ID'),
 L('ph','MPL Philippines','Team Liquid PH,Team Falcons PH,Aurora Gaming PH,ONIC Philippines,TNC Pro Team,Twisted Minds PH,Omega Esports,AP.Bren'),
 L('my','MPL Malaysia','Selangor Red Giants,Team Rey,Team Vamos,RRQ Tora,Bigetron MY by VIT,Team Flash,Invictus Gaming,AC Esports'),
 L('kh','MPL Cambodia','Galaxy Legends,CFU Gaming,Burn x Flash,See You Soon,Impunity KH,Vigor Apex'),
 L('mena','MPL MENA','Team Falcons,Twisted Minds,Geekay Esports,Team Occupy,Fire Flux,Ulfhednar'),
 L('latam','Liga LATAM','RRQ Akira,Vivo Keyd Stars,Area 77,Entity7,Influence Rage,Bestia'),
 L('cn','Liga China','YBINGAME,DianFengYaoGuai,Guangzhou Gaming,Wolves'),
 L('eeca','Liga EECA','Team Spirit,Virtus.pro,Deus Vult,Insilio')];
export type Player={name:string;role:string;mech:number;sense:number;team:number;cons:number;mental:number;comm:number;xp:number;pot:number;age:number;years:number;salary:number;cond?:number;morale?:number;apps?:number;mvp?:number};
export type Team={name:string;players:Player[];coach?:number;bonus?:number};
export type Hero={name:string;role:number;cls:number;power:number};
const r=(a:number,b:number)=>a+Math.floor(Math.random()*(b-a+1));
const mplRoster:Record<string,{role:string;name:string;rating:number}[]>= {
 'Team Liquid ID':[
  {role:'EXP',name:'Aran',rating:84},{role:'Jungler',name:'Kevin',rating:83},{role:'Mid',name:'Drichel',rating:82},{role:'Gold',name:'Keven',rating:84},{role:'Roamer',name:'Lyoni',rating:82},{role:'Mid',name:'Anaver',rating:78}],
 'Natus Vincere':[
  {role:'EXP',name:'Karss',rating:82},{role:'Jungler',name:'Joshua',rating:83},{role:'Mid',name:'Jiizee',rating:80},{role:'Gold',name:'Zeonn',rating:81},{role:'Roamer',name:'Aprho',rating:82},{role:'EXP',name:'Febbb',rating:77},{role:'Jungler',name:'Andoryuuu',rating:81}],
 'Alter Ego':[
  {role:'EXP',name:'Nino',rating:85},{role:'Jungler',name:'Affan',rating:82},{role:'Mid',name:'Dalvin',rating:81},{role:'Gold',name:'Dingarai',rating:82},{role:'Roamer',name:'Alexander',rating:82},{role:'Jungler',name:'Reyy',rating:80},{role:'Mid',name:'Halim',rating:78},{role:'Roamer',name:'Ivann',rating:77}],
 'Bigetron by Vitality':[
  {role:'EXP',name:'Shogun',rating:86},{role:'Jungler',name:'Nnael',rating:87},{role:'Mid',name:'Moreno',rating:86},{role:'Gold',name:'EMANN',rating:88},{role:'Roamer',name:'Finn',rating:85},{role:'Flex',name:'Miguel',rating:79}],
 'EVOS':[
  {role:'EXP',name:'Rendyy',rating:83},{role:'Jungler',name:'Alberttt',rating:87},{role:'Mid',name:'Ryzaa',rating:82},{role:'Gold',name:'Erlan',rating:84},{role:'Roamer',name:'Muezza',rating:83},{role:'EXP',name:'Vell',rating:78},{role:'Mid',name:'DrianW',rating:79}],
 'ONIC':[
  {role:'EXP',name:'Lutpiii',rating:87},{role:'Jungler',name:'Kairi',rating:91},{role:'Mid',name:'S A N Z',rating:89},{role:'Gold',name:'Kelra',rating:90},{role:'Roamer',name:'Kiboy',rating:88},{role:'Roamer',name:'SamueL',rating:79},{role:'Mid',name:'Killuaa',rating:78}],
 'Dewa United Esports':[
  {role:'EXP',name:'QINN',rating:83},{role:'Jungler',name:'Hazle',rating:83},{role:'Mid',name:'Octa',rating:82},{role:'Gold',name:'Maybeee',rating:84},{role:'Roamer',name:'Itoshi Kesu',rating:83},{role:'Roamer',name:'Shanee',rating:78},{role:'Flex',name:'RuL Good',rating:77}],
 'RRQ Hoshi':[
  {role:'EXP',name:'Lynch',rating:82},{role:'Jungler',name:'Demonkite',rating:88},{role:'Mid',name:'Rinz',rating:83},{role:'Gold',name:'Kuroky',rating:82},{role:'Roamer',name:'Idok',rating:83},{role:'Mid',name:'Clayyy',rating:81},{role:'Jungler',name:'Joshua',rating:78},{role:'Gold',name:'Arthur',rating:78},{role:'Gold',name:'Habil',rating:77},{role:'Roamer',name:'Excellent99',rating:77}],
 'Geek Fam ID':[
  {role:'EXP',name:'MarceL',rating:83},{role:'Jungler',name:'Nazara',rating:82},{role:'Mid',name:'A B O Y',rating:85},{role:'Gold',name:'KennzyySkie',rating:83},{role:'Roamer',name:'Frenzyy',rating:81},{role:'EXP',name:'Febriii',rating:77},{role:'Jungler',name:'Maykids',rating:78},{role:'Roamer',name:'AudyTzy',rating:79}]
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
// Daftar hero mengacu pada katalog MLBB; role di sini adalah lane utama untuk kebutuhan draft simulator.
`Aldous, Alpha, Alucard, Argus, Arlott, Badang, Balmond, Bane, Benedetta, Chou, Cici, Dyrroth, Esmeralda, Freya, Guinevere, Hilda, Hirara, Jawhead, Khaleed, Lapu-Lapu, Leomord, Lukas, Martis, Masha, Minsitthar, Paquito, Phoveus, Ruby, Silvanna, Sora, Sun, Terizla, Thamuz, Uranus, X.Borg, Yu Zhong, Zilong`,
`Aamon, Aulus, Barats, Baxia, Fanny, Fredrinn, Gusion, Hanzo, Harley, Hayabusa, Helcurt, Joy, Julian, Karina, Lancelot, Ling, Natalia, Nolan, Roger, Saber, Suyou, Yi Sun-shin, Yin`,
`Alice, Aurora, Cecilion, Chang'e, Cyclops, Eudora, Faramis, Gord, Harith, Kadita, Kagura, Luo Yi, Lunox, Lylia, Nana, Novaria, Odette, Pharsa, Selena, Vale, Valentina, Valir, Vexana, Xavier, Yve, Zhask, Zhuxin, Zetian, Dori`,
`Beatrix, Brody, Bruno, Claude, Clint, Granger, Hanabi, Irithel, Ixia, Karrie, Kimmy, Layla, Lesley, Melissa, Miya, Moskov, Natan, Obsidia, Popol and Kupa, Wanwan`,
`Akai, Angela, Atlas, Belerick, Carmilla, Chip, Diggie, Edith, Estes, Floryn, Franco, Gatotkaca, Gloo, Grock, Hylos, Johnson, Kaja, Kalea, Khufra, Lolita, Marcel, Mathilda, Minotaur, Rafaela, Tigreal`
].flatMap((g,role)=>g.split(',').map((name,i)=>({name:name.trim(),role,cls:(i+role)%5,power:72+(i*7+role*3)%17})));
// Meta MPL ID & PH Season 18 (2026), disederhanakan dari data pick dan ban.
const META:Record<string,number>={Freya:97,Hirara:96,Atlas:96,Paquito:95,Marcel:94,Fanny:93,Uranus:92,Nolan:92,Belerick:91,Barats:91,Carmilla:91,Selena:90,Eudora:90,Melissa:90,Zhuxin:90,Rafaela:89,Claude:89,Aulus:89,Mathilda:89,Minotaur:88};
HEROES.forEach(h=>h.power=META[h.name]??Math.min(84,h.power));
export const ovr=(p:Player)=>Math.round((p.mech+p.sense+p.team+p.cons+p.mental+p.comm+p.xp)/7);
