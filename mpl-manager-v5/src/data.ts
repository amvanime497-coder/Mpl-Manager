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
