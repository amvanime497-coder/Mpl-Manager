import {makePlayer,ROLES,Team} from './data';
import {rookie} from './manage';
export const LIGA2=[{id:'mdl',name:'MUL Indonesia S14'},{id:'lignas',name:'Liga Nusantara (Lignus) 2025'},{id:'mdlph',name:'MUL Philippines'},{id:'malmy',name:'MIL Malaysia (liga akademi)'}];
const TEAMS:Record<string,Record<string,string>>={
 mdl:{
  'ONIX Prima':'R1CK,Franz,xMagik,BENS,Vergi,Fenzo,Kazuki',
  'RRK Sena':'Gents,Zuneski,Rexlon,ToI,Daniell,Chan,Hanzid',
  'EVOX Ikon':'Fluppy,Reina,DryanW,Xzur,Aleve,Daniell',
  'Alter Eco X':'Radho,Gebi,Jubred,Gertzy,Alvyn,Fawndir',
  'Bigatron Academy':'Gleen,Sanero,Ebiway,Digimon Dg,Vans,Andi,Aliandso',
  'Dewa Unite Hexa':'Gwinski,Vlosi,Raitsu,Resless,Shany,Davill',
  'Geek Fun ID Jr':'Brian,Lionell,Zyle,Sheif,Yanboi,Frenzi',
  'NAVA Junior':'DAVIEN,Rehn,Pins,Kal,Kazimen',
  'Team Likuid Academy ID':'Valdira,woshipol,Yagaq,Krios,Widi,Firsa',
  'Ixan TRB':'Iqo,Hans Asvian,Jenkminair,Zwhiwhi,Uzivet',
  'Kagendro':'Gizhao,Nanjit,Gangrym,MingFey,Boskidsy',
  'Shadaw Esports':'Yumi,Siel,Sholeh,Norae,NYL',
  'Cosmo Frogs':'Adois,Levkhun,Lamello,Mauw,Drianlex7',
  'VR Team':'Zixi,Pieree,Nikolenikole,Inayah,FarhanZ',
  'Vesaka Esports':'Hiray,Soraq,Dits,Lucy,Nelson',
  'ONIX Pertiwi':'Navelira,Mutz,Shyne,Y1PI,Irvee'},
 lignas:{
  'EVOX Holly':'Saykot,Reina,Tompo,Artzyski,Regy',
  'Dewa Unite Osyris':'Gwinski,Vlosi,Spenser,Resless,Itoshi Kaisu',
  'VR Esports':'Kuroki,Just Ger,Triacky,marceI,Shako'},
 mdlph:{
  'Team Likuid Academy PH':'Kraam,Leiks,Starboi,Aizo,Deko',
  'Minerba Esports':'SULTHON,SDas,Mauu,Payan,Rens',
  'Aurona Hunters':'VLED,DENJIRU,Escapo,Atam,Zem',
  'Falkon Akademi PH':'Rwis,Dream Gud,Yuna Drey,Salem,Wiked'},
 malmy:{
  'SRT Akademi':'Gojez,Zaidan,Melq,A la Venz,Didi',
  'Vamoz Viper':'Wak Nat,Putski,Kiyara,Apantji,Sambel',
  'TODAC':'Gangster,Arisya,Smurfi,Cin,Zeski'}};
export const makeLiga2=(id:string):Team[]=>Object.entries(TEAMS[id]).map(([name,list])=>{
 const players=list.split(',').map((n,i)=>makePlayer(n,ROLES[i%5],70+Math.floor(Math.random()*7)));
 ROLES.slice(players.length).forEach(role=>players.push(rookie(role)));
 return {name,players}});
