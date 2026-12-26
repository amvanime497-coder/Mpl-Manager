// Portrait 2D orisinal digambar di perangkat (tanpa unduhan).
const C=new Map<string,HTMLCanvasElement>(),U=new Map<string,string>();
export function paint(n:string){let c=C.get(n);if(c)return c;c=document.createElement('canvas');c.width=160;c.height=200;const g=c.getContext('2d')!;
 let h=0;for(const x of n)h=(h*31+x.charCodeAt(0))>>>0;const hue=h%360;
 const k=/^(Minotaur|Balmond|Hylos|Belerick|Uranus)/.test(n)?0:/^(Akai|Popol|Barats|Fredrin|Chip|Diggie)/.test(n)?1:/^(Yu Zhong|Thamuz|Zhask|X\.Borg|Argus|Baxia)/.test(n)?2:/^(Alice|Dyrroth|Moskov|Vexana|Leomord|Faramis|Phoveus|Terizla|Helcurt)/.test(n)?3:4;
 const P=(col:string,p:number[])=>{g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fillStyle=col;g.fill();g.lineWidth=3;g.strokeStyle='#0b0b16';g.stroke()};
 const O=(col:string,x:number,y:number,r:number)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=col;g.fill();g.stroke()};
 const bg=g.createRadialGradient(80,80,5,80,90,150);bg.addColorStop(0,`hsl(${hue},90%,60%)`);bg.addColorStop(1,`hsl(${(hue+60)%360},60%,8%)`);g.fillStyle=bg;g.fillRect(0,0,160,200);
 const armor=`hsl(${(hue+200)%360},55%,32%)`,lite=`hsl(${(hue+200)%360},65%,55%)`,skin=['#8a5a3b','#eee','#3f9e6a','#7b4a9e',lite][k];
 if(h&1)P('#d9dde8',[118,200,138,40,148,22,150,44,132,200]);
 P(armor,[20,200,34,135,80,118,126,135,140,200]);P(lite,[8,150,48,122,56,158]);P(lite,[152,150,112,122,104,158]);P(`hsl(${hue},100%,65%)`,[80,140,96,162,80,190,64,162]);
 if(k===0){P('#f3d9a0',[52,66,10,50,6,12,30,38,62,46]);P('#f3d9a0',[108,66,150,50,154,12,130,38,98,46])}
 if(k===1){O('#222',44,42,18);O('#222',116,42,18)}
 if(k===2||k===3){P('#f0c14b',[52,56,28,8,72,40]);P('#f0c14b',[108,56,132,8,88,40])}
 P(skin,[44,62,62,36,98,36,116,62,108,108,80,126,52,108]);
 if(k===0){P('#c99772',[58,90,102,90,98,118,62,118]);O('#222',70,104,4);O('#222',90,104,4)}
 if(k===1){O('#222',63,72,13);O('#222',97,72,13);P('#222',[72,92,88,92,80,102])}
 if(k===4){P(armor,[46,62,80,22,114,62,104,54,80,46,56,54]);P('#0b0b16',[52,68,108,68,98,84,85,84,80,108,75,84,62,84]);P('#f0c14b',[74,34,80,6,86,34,80,48])}
 g.shadowColor=g.fillStyle=`hsl(${(hue+40)%360},100%,70%)`;g.shadowBlur=14;for(const x of[64,96]){g.beginPath();g.ellipse(x,75,8,4,x<80?.35:-.35,0,7);g.fill()}
 C.set(n,c);return c}
export const artUrl=(n:string)=>{let u=U.get(n);if(!u)U.set(n,u=paint(n).toDataURL('image/webp',.85));return u};
