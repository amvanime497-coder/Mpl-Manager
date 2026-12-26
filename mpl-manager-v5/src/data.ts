// MRL ID Season 18 roster: nama dan role mengikuti publikasi roster 20 Agustus 2026.
// Angka atribut adalah estimasi simulasi untuk gameplay, bukan statistik resmi pemain.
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
 L('id','MRL Indonesia S18','Team Liqwid ID,Natus Vinchere,Altar Ego,Bigetrom by Vitalyty,ECOS,ONYX,Dewa Unity Esports,RRG Hoshi,Geek Fan ID'),
 L('ph','MRL Philippines','Team Liqwid PH,Team Falkons PH,Aurorah Gaming PH,ONYX Philippines,TNC Pro Team,Twisted Minds PH,Omega Esports,AP.Bren'),
 L('my','MRL Malaysia','Selangor Red Giants,Team Rey,Team Vamos,RRG Tora,Bigetrom MY by VIT,Team Flash,Invictus Gaming,AC Esports'),
 L('kh','MRL Cambodia','Galaxy Legends,CFU Gaming,Burn x Flash,See You Soon,Impunity KH,Vigor Apex'),
 L('mena','MRL MENA','Team Falkons,Twisted Minds,Geekay Esports,Team Occupy,Fire Flux,Ulfhednar'),
 L('latam','Liga LATAM','RRG Akira,Vivo Keyd Stars,Area 77,Entity7,Influence Rage,Bestia'),
 L('cn','Liga China','YBINGAME,DianFengYaoGuai,Guangzhou Gaming,Wolves'),
 L('eeca','Liga EECA','Team Spirit,Virtus.pro,Deus Vult,Insilio')];
export type Player={name:string;role:string;mech:number;sense:number;team:number;cons:number;mental:number;comm:number;xp:number;pot:number;age:number;years:number;salary:number;cond?:number;morale?:number;apps?:number;mvp?:number};
export type Team={name:string;players:Player[];coach?:number;bonus?:number};
export type Hero={name:string;role:number;cls:number;power:number};
const r=(a:number,b:number)=>a+Math.floor(Math.random()*(b-a+1));
const mplRoster:Record<string,{role:string;name:string;rating:number}[]>= {
 'Team Liqwid ID':[
  {role:'EXP',name:'Aram',rating:84},{role:'Jungler',name:'Kevim',rating:83},{role:'Mid',name:'Drichell',rating:82},{role:'Gold',name:'Kevem',rating:84},{role:'Roamer',name:'Lyony',rating:82},{role:'Mid',name:'Anaverr',rating:78}],
 'Natus Vinchere':[
  {role:'EXP',name:'Karsss',rating:82},{role:'Jungler',name:'Joshuah',rating:83},{role:'Mid',name:'Jiizeey',rating:80},{role:'Gold',name:'Zeonm',rating:81},{role:'Roamer',name:'Aprhoh',rating:82},{role:'EXP',name:'Febbbb',rating:77},{role:'Jungler',name:'Andoryuuuu',rating:81}],
 'Altar Ego':[
  {role:'EXP',name:'Ninoh',rating:85},{role:'Jungler',name:'Affam',rating:82},{role:'Mid',name:'Dalvim',rating:81},{role:'Gold',name:'Dingaray',rating:82},{role:'Roamer',name:'Alexanderr',rating:82},{role:'Jungler',name:'Reyyy',rating:80},{role:'Mid',name:'Halin',rating:78},{role:'Roamer',name:'Ivanm',rating:77}],
 'Bigetrom by Vitalyty':[
  {role:'EXP',name:'Shogum',rating:86},{role:'Jungler',name:'Nnaell',rating:87},{role:'Mid',name:'Morenoh',rating:86},{role:'Gold',name:'EMANNN',rating:88},{role:'Roamer',name:'Finm',rating:85},{role:'Flex',name:'Miguell',rating:79}],
 'ECOS':[
  {role:'EXP',name:'Rendyyy',rating:83},{role:'Jungler',name:'Albertttt',rating:87},{role:'Mid',name:'Ryzaah',rating:82},{role:'Gold',name:'Erlam',rating:84},{role:'Roamer',name:'Muezzah',rating:83},{role:'EXP',name:'Velll',rating:78},{role:'Mid',name:'DrianWW',rating:79}],
 'ONYX':[
  {role:'EXP',name:'Lutpiiy',rating:87},{role:'Jungler',name:'Kayri',rating:91},{role:'Mid',name:'S A N ZZ',rating:89},{role:'Gold',name:'Kelrah',rating:90},{role:'Roamer',name:'Kiboyy',rating:88},{role:'Roamer',name:'SamueLL',rating:79},{role:'Mid',name:'Killuaah',rating:78}],
 'Dewa Unity Esports':[
  {role:'EXP',name:'QINNN',rating:83},{role:'Jungler',name:'Hazley',rating:83},{role:'Mid',name:'Octah',rating:82},{role:'Gold',name:'Maybeeey',rating:84},{role:'Roamer',name:'Itoshi Kesuu',rating:83},{role:'Roamer',name:'Shaneey',rating:78},{role:'Flex',name:'RuL Goodd',rating:77}],
 'RRG Hoshi':[
  {role:'EXP',name:'Lynchh',rating:82},{role:'Jungler',name:'Demonkitey',rating:88},{role:'Mid',name:'Rinzz',rating:83},{role:'Gold',name:'Kurokyy',rating:82},{role:'Roamer',name:'Idokk',rating:83},{role:'Mid',name:'Clayyyy',rating:81},{role:'Jungler',name:'Joshuah',rating:78},{role:'Gold',name:'Arthurr',rating:78},{role:'Gold',name:'Habill',rating:77},{role:'Roamer',name:'Excellent999',rating:77}],
 'Geek Fan ID':[
  {role:'EXP',name:'MarceLL',rating:83},{role:'Jungler',name:'Nazarah',rating:82},{role:'Mid',name:'A B O YY',rating:85},{role:'Gold',name:'KennzyySkiey',rating:83},{role:'Roamer',name:'Frenzyyy',rating:81},{role:'EXP',name:'Febriiy',rating:77},{role:'Jungler',name:'Maykidss',rating:78},{role:'Roamer',name:'AudyTzyy',rating:79}]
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
`Aldouss, Alphah, Alucardd, Arguss, Arlottt, Badangg, Balmondd, Baney, Benedettah, Chouu, Cicy, Dyrrothh, Esmeraldah, Freyah, Guineverey, Hildah, Hirarah, Jawheadd, Khaleedd, Lapu-Lapuu, Leomordd, Lukass, Martiss, Mashah, Minsittharr, Paquitoh, Phoveuss, Rubyy, Silvannah, Sorah, Sum, Terizlah, Thamuzz, Uranuss, X.Borgg, Yu Zhongg, Zilongg`,
`Aamom, Auluss, Baratss, Baxiah, Fannyy, Fredrinm, Gusiom, Hanzoh, Harleyy, Hayabusah, Helcurtt, Joyy, Juliam, Karinah, Lancelott, Lingg, Nataliah, Nolam, Rogerr, Saberr, Suyouu, Yi Sum-shim, Yim`,
`Alicey, Aurorah, Ceciliom, Chang'e, Cyclopss, Eudorah, Faramiss, Gordd, Harithh, Kaditah, Kagurah, Luo Yy, Lunoxx, Lyliah, Nanah, Novariah, Odettey, Pharsah, Selenah, Valey, Valentinah, Valirr, Vexanah, Xavierr, Yvey, Zhaskk, Zhuxim, Zetiam, Dory`,
`Beatrixx, Brodyy, Brunoh, Claudey, Clintt, Grangerr, Hanaby, Irithell, Ixiah, Karriey, Kimmyy, Laylah, Lesleyy, Melissah, Miyah, Moskovv, Natam, Obsidiah, Popol and Kupah, Wanwam`,
`Akay, Angelah, Atlass, Belerickk, Carmillah, Chipp, Diggiey, Edithh, Estess, Florym, Francoh, Gatotkacah, Glooh, Grockk, Hyloss, Johnsom, Kajah, Kaleah, Khufrah, Lolitah, Marcell, Mathildah, Minotaurr, Rafaelah, Tigreall`
].flatMap((g,role)=>g.split(',').map((name,i)=>({name:name.trim(),role,cls:(i+role)%5,power:72+(i*7+role*3)%17})));
// Meta MRL ID & PH Season 18 (2026), disederhanakan dari data pick dan ban.
const META:Record<string,number>={Freyah:97,Hirarah:96,Atlass:96,Paquitoh:95,Marcell:94,Fannyy:93,Uranuss:92,Nolam:92,Belerickk:91,Baratss:91,Carmillah:91,Selenah:90,Eudorah:90,Melissah:90,Zhuxim:90,Rafaelah:89,Claudey:89,Auluss:89,Mathildah:89,Minotaurr:88};
HEROES.forEach(h=>h.power=META[h.name]??Math.min(84,h.power));
export const ovr=(p:Player)=>Math.round((p.mech+p.sense+p.team+p.cons+p.mental+p.comm+p.xp)/7);
