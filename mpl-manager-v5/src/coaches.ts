// Nama pelatih nyata (roster Season 18); gaji dan kekuatan hanya angka game.
export type Coach={name:string;region:string;cost:number;boost:number};
const mk=(region:string,list:[string,number][]):Coach[]=>list.map(([name,cost])=>({name,region,cost,boost:cost/2}));
export const COACHES:Coach[]=[{name:'Asisten internal',region:'',cost:0,boost:0},
 ...mk('ID',[['CW',8],['K Dot',8],['Adi',6],['Aldo',6],['YnoT',5],['Xepher',5],['Right',4],['Honjaw',4],['Erpang',3]]),
 ...mk('PH',[['Aeon',8],['Duckey',8],['Master the Basics',7],['Pheww',6],['Wurah',5],['Lyrick',4],['E2MAX',4],['Bitoy',3]]),
 ...mk('MY',[['Arcadia',6],['SaintDeLucaz',4],['Sasa',4],['Kenji',3],['Valdo',3],['SoraPayung',2]])];
