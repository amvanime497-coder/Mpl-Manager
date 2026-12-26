import {makePlayer,ROLES,Team} from './data';
import {rookie} from './manage';
export const LIGA2=[{id:'mdl',name:'MDL Indonesia S14'},{id:'lignas',name:'Liga Nasional (Lignas) 2025'},{id:'mdlph',name:'MDL Philippines'},{id:'malmy',name:'MAL Malaysia (liga akademi)'}];
// Nama pemain dari publikasi roster/turnamen. Urutan: EXP, Jungler, Mid, Gold, Roamer, lalu cadangan.
// MDL ID S14: nama dari daftar pemain turnamen; untuk sebagian besar tim posisinya perkiraan game, belum terverifikasi.
const TEAMS:Record<string,Record<string,string>>={
 mdl:{
  'ONYX Prime':'R1CKJ,Frans,xMagic,BENZ,Virgiii,Fenzu,Kzuki',
  'RRG Sena':'Gentz,Zuneskie,Rexlona,ToYy,Daniel,Chenn,Hanzzyd',
  'ECOS Icon':'Fluffy,Reyna,DrianWW,Xzorr,Alevaa,Daniel',
  'Altar Ego X':'Radoo,Gebe,Jubrettt,Garrtzy,Alvinn,Fawndeer',
  'Bigetrom Academy':'Glenn,Sanera,Ebioway,Digimon Digi,Vanz,Andy,Alliandzo',
  'Dewa Unity Heka':'Gwinskie,Vlosee,Reitsuu,Restlessss,Shaneey,Davil',
  'Geek Fan ID Jr':'Bryann,Lionel,Zyles,Shevv,Yanboy,Frenzyyy',
  'NAVI Junior':'DAVIANNN,Renn,Pinzz,Kell,Kazeemen',
  'Team Liqwid Academy ID':'Valderaa,woshipaul,Yagaqt,Kryos,Widy,Firzaa',
  'Ixon TRB':'Ikooo,Hans Asviana,Jenkminaire,Zwhywhy,Uzivert',
  'Kagendra':'Ghizaoo,Nanjet,Gangrimm,MingFei,Bosskiddzy',
  'Shadow Esports':'Yummy,Ciell,Soleh,Norea,NIL',
  'Cosmic Frogs':'Adoyzz,Levkun,Lamelo,Maul,Drianlex',
  'VL Team':'Zixe,Pierre,Nicolenicole,Inaya,ParhanZ',
  'Vesakha Esports':'Hirai,Soraqt,Ditzz,Luci,Nelsennn',
  'ONYX Pertiwi':'Navillera,Muthh,Shine,Y1PPY,Yrvee'},
 // Lignas 2025. Gold ECOS Holy (Artzyskie) berasal dari bocoran, belum resmi.
 lignas:{
  'ECOS Holy':'Saykots,Reyna,Tompuu,Artzyskie,Regii',
  'Dewa Unity Osiris':'Gwinskie,Vlosee,Spencer,Restless,Itoshi Kesuu',
  'VL Esports':'Kurokyy,Just Garrr,Treackyy,marceL,Shacco'},
 // Liquid Academy & Minerva: S8. Aurorah Hunters & Falcons Academy: roster S6 (lebih lama).
 mdlph:{
  'Team Liqwid Academy PH':'Kram,Leix,Starboy,Aizu,Dekuu',
  'Minerva Esports':'SULTANNN,SDash,Maw,Payam,Renz',
  'Aurorah Hunters':'VLADD,DENJIRO,Eskapo,Atams,Zehm',
  'Falcons Akademi PH':'Rwizz,Dream God,Yuna Drei,Salam,Wicked'},
 // SRG Academy: 2026 (posisi perkiraan). Vamos Viper & TODAK: roster MAL S3 (lebih lama).
 malmy:{
  'SRG Akademi':'Gojes,Zyydannn,Melqt,A la Venj,Didie',
  'Vamos Viper':'Wak Nut,Puttskie,Kiara,Apantiji,Sambal',
  'TODAK':'Gangsta,Arissa,Smurfy,Cynn,Zeskiy'}};
export const makeLiga2=(id:string):Team[]=>Object.entries(TEAMS[id]).map(([name,list])=>{
 const players=list.split(',').map((n,i)=>makePlayer(n,ROLES[i%5],70+Math.floor(Math.random()*7)));
 // Jaga-jaga kalau daftar kurang dari lima pemain.
 ROLES.slice(players.length).forEach(role=>players.push(rookie(role)));
 return {name,players}});
