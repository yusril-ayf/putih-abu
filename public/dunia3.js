/* Perluasan timur: Universitas Harapan, padang kuda di kaki gunung, dan sirkuit sepeda. */
/* sirkuit: persegi bersudut bulat mengelilingi kampus. Titik pertama adalah garis start. */
const SIR=(()=>{const a=[],x0=154,x1=200,z0=40,z1=94,r=8,sd=(x,z,X,Z)=>{const l=Math.hypot(X-x,Z-z),n=Math.max(1,Math.round(l/3));for(let i=0;i<n;i++)a.push([x+(X-x)*i/n,z+(Z-z)*i/n])},bl=(cx,cz,s)=>{for(let i=0;i<5;i++){const q=s-i*Math.PI/10;a.push([cx+Math.cos(q)*r,cz+Math.sin(q)*r])}};sd(170,z1,x1-r,z1);bl(x1-r,z1-r,Math.PI/2);sd(x1,z1-r,x1,z0+r);bl(x1-r,z0+r,0);sd(x1-r,z0,x0+r,z0);bl(x0+r,z0+r,-Math.PI/2);sd(x0,z0+r,x0,z1-r);bl(x0+r,z1-r,-Math.PI);sd(x0+r,z1,170,z1);return a})();
const SIRs=(()=>{const s=[0];for(let i=1;i<=SIR.length;i++){const a=SIR[i-1],b=SIR[i%SIR.length];s.push(s[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}return s})(),SIRL=SIRs.at(-1);
const diSir=d=>{d=((d%SIRL)+SIRL)%SIRL;let i=0;while(i<SIR.length-1&&SIRs[i+1]<d)i++;const a=SIR[i],b=SIR[(i+1)%SIR.length],f=(d-SIRs[i])/(SIRs[i+1]-SIRs[i]||1);return{x:a[0]+(b[0]-a[0])*f,z:a[1]+(b[1]-a[1])*f,r:Math.atan2(b[0]-a[0],b[1]-a[1])}};
/* lintasan kuda: oval dengan rintangan */
const KDC=[177,19.5],OVK=Array.from({length:14},(_,i)=>{const a=Math.PI-(i+1)/14*Math.PI*2;return[KDC[0]+Math.cos(a)*18,KDC[1]+Math.sin(a)*9.5]}),RTG=[1.5,3.5,5.5,8.5,10.5,12.5].map(i=>{const a=Math.PI-i/14*Math.PI*2;return{x:KDC[0]+Math.cos(a)*18,z:KDC[1]+Math.sin(a)*9.5,r:Math.atan2(18*Math.sin(a),-9.5*Math.cos(a))}});
const tKa=luk(150,0,56,112,18,({g,q,bin,jl,rum,pv,S})=>{q(150,0,56,112,'#82b754');rum(260);
q(150,96.8,56,3.4,'#f0d9a0');bin(150,96.8,56,3.4,7,.05);q(150,99.6,56,.8,'#dfc48a');q(150,100.2,56,12,'#4f93a8');
const el=(w,c)=>{g.strokeStyle=c;g.lineWidth=w*S;g.beginPath();g.ellipse((KDC[0]-150)*S,KDC[1]*S,18*S,9.5*S,0,0,7);g.stroke()};el(4.6,'rgba(110,90,50,.35)');el(4.2,'#cfa876');el(.12,'rgba(255,255,255,.35)');bin(157,8,40,24,3,.04);
jl([[150,28],[156,28],[159,24]],2,'#cfa876');jl([[158.4,12],[160,16],[162,18]],1.8,'#cfa876');jl([[178,29],[178,38]],2,'#cfa876');
/* jalan kampus */
pv(157.6,53,38.8,2.6);pv(157.6,74,38.8,2.6);pv(157.6,86.4,38.8,2.6);pv(169.3,53,2,36);pv(182.8,53,2,23.6);pv(150,83,20,3);pv(170,56,14,9,'#e0cfae');
const jr=(w,c)=>{g.lineJoin='round';g.strokeStyle=c;g.lineWidth=w*S;g.beginPath();SIR.forEach(([x,z],i)=>g[i?'lineTo':'moveTo']((x-150)*S,z*S));g.closePath();g.stroke()};jr(5,'#f4efe2');jr(4.5,'#5d6070');g.setLineDash([1.4*S,1.2*S]);jr(.14,'#f4efe2');g.setLineDash([]);
for(let i=0;i<8;i++)for(let k=0;k<3;k++){g.fillStyle=(i+k)%2?'#fff':'#22242c';g.fillRect((169.4+k*.4-150)*S,(91.8+i*.55)*S,.4*S,.55*S)}
for(const d of[45,95,140,175]){const p=diSir(d);g.save();g.translate((p.x-150)*S,p.z*S);g.rotate(-p.r);g.fillStyle='#ffc83d';for(let k=0;k<3;k++){g.beginPath();g.moveTo(-1*S,(k*.8-1)*S);g.lineTo(0,(k*.8-.3)*S);g.lineTo(1*S,(k*.8-1)*S);g.lineTo(1*S,(k*.8-.6)*S);g.lineTo(0,(k*.8+.1)*S);g.lineTo(-1*S,(k*.8-.6)*S);g.fill()}g.restore()}});
const PADB=[45,95,140,175].map(diSir);
{const m=new T3.Mesh(new T3.PlaneGeometry(56,112),new T3.MeshLambertMaterial({map:teks(tKa)}));m.rotation.x=-Math.PI/2;m.position.set(178,0,56);m.receiveShadow=true;scene.add(m)}
/* batas dan pintu masuk wilayah baru */
blok(150,0,206,1.5);blok(204.5,0,206,112);blok(150,97.6,206,112);blok(148,82.6,150.6,86.4,0);blok(148,26,150.6,30.4,0);blok(148,36,150.6,42,0);
ST=new Bentuk();
/* gedung kampus */
const FAK=[['tek','Fakultas Teknologi','#3f7a9c',158,45],['sains','Fakultas Sains','#3f8a6a',171.5,45],['seni','Fakultas Seni','#a0528a',185,45],['bisnis','Fakultas Bisnis','#b0650a',158,66],['raga','Fakultas Olahraga','#cf4330',185,66]];
FAK.forEach(([k,n,c,x,z],i)=>{gedung({x,z,w:11,d:8,h:3.4,wc:'#f3efe4',rc:c,atap:'datar',etalase:i==3?c:0,pintu:{s:'s',a:x+4.5},ubin:'#dfe4e6',lantai:'#eef1f0',nama:n,sc:c});RUANG['fak'+i]=n});
for(const x of[160,162.2,165.2,167.4])for(const z of[47,49.6])F.pc(x,z);
for(const x of[174.4,179.6])for(const z of[47.6,50]){F.meja(x,z,2.4,.9,'#f1f3f0');ST.cyl(x-.6,.72,z,.12,.2,'#6fc3d9');ST.cyl(x+.1,.72,z,.07,.3,'#e8574a');ST.sph(x+.7,.86,z,.14,.14,.14,'#8fd06a')}ST.cyl(177,.05,46.2,.16,1.5,'#f4f1ea');ST.sph(177,1.75,46.2,.17,.2,.17,'#f4f1ea');ST.box(177,1.1,46.2,.5,.08,.2,'#f4f1ea');
ST.box(188,.05,46.4,1.9,1.1,.7,'#3a2a26');ST.box(188,.8,46.86,1.8,.08,.35,'#fff');blok(187,46,189,46.9);for(const x of[191,193.6]){ST.box(x,.05,48,.06,1.5,.06,'#8a5632');ST.box(x+.6,.05,48,.06,1.5,.06,'#8a5632');ST.box(x+.3,.7,48.05,1,.8,.06,'#fff');ST.box(x+.3,.85,48.09,.8,.5,.03,x<192?'#8fd0e6':'#f3a0b0');blok(x-.2,47.8,x+.9,48.3)}F.meja(188.4,50,2.2,1);
F.meja(163.5,69.6,3.6,1.3,'#8a5632');for(const x of[162.2,163.5,164.8]){F.kursi(x,70.8,'#54689c')}ST.box(163.5,1,66.5,3,1.3,.08,'#fff');for(let i=0;i<5;i++)ST.box(162.4+i*.5,1.1,66.56,.3,.25+i*.18,.03,['#2f8a86','#cf4330','#ffc83d'][i%3]);F.buku(159.6,66.9,1.8);
ST.box(190.5,.02,70.4,7.4,.05,3.6,'#d98a4a');for(const x of[187.6,193.4]){ST.cyl(x,.05,68,.05,1.1,'#4d4f5c');ST.add(UC,x,.6,68,'#3a3f4d',.09,1.4,.09,0,0,Math.PI/2);for(const s of[-1,1])ST.add(UC,x+s*.6,.6,68,'#22242c',.5,.14,.5,0,0,Math.PI/2);blok(x-.8,67.7,x+.8,68.3)}ST.sph(190.5,.3,67.6,.26,.26,.26,'#e8833a');
FAK.forEach((f,i)=>spot('fak'+i,f[3]+5.5,f[4]+6.1,['Kelas teknologi','Kelas sains','Kelas seni','Kelas bisnis','Kelas olahraga'][i],1.7));
gedung({x:171.5,z:66,w:10,d:8,h:3.4,wc:'#f0e6d2',rc:'#7a4a2b',atap:'datar',pintu:{s:'s',a:175.5},nama:'Perpustakaan Kampus',sc:'#7a4a2b'});for(const x of[173.2,175.2,177.8,179.8])F.buku(x,66.9);F.meja(174,70,2,1);F.meja(179,70,2,1);spot('perpusk',176.5,70.6,'Baca buku');
gedung({x:158,z:79,w:9,d:6,wc:'#fbe8bf',rc:'#d98a2f',pintu:{s:'s',a:161.5},ubin:'#f0d9a8',lantai:'#f8ebcd',nama:'Kantin Kampus',sc:'#d98a2f'});F.konter(163.6,80.6,4,'#d98a2f');F.meja(159.8,82.6,1.3,.8);
gedung({x:181,z:79,w:15,d:7,h:3.8,wc:'#e9e4f2',rc:'#5a4a8a',atap:'datar',pintu:{s:'s',a:187.5},lantai:'#c98a50',nama:'Aula Wisuda',sc:'#5a4a8a'});ST.rbox(188.5,.05,80.7,9,.4,1.9,'#8a3a4a',.05);blok(184,79.6,193,81.6);for(const x of[183.4,193.6])F.pot(x,80.4,1.2);
/* taman tengah, gerbang, dan sirkuit */
ST.cyl(177,0,60.5,1.7,.4,'#d9d4c8');ST.cyl(177,.34,60.5,1.5,.06,'#6fc3d9');ST.cyl(177,.3,60.5,.2,1.5,'#d9d4c8');ST.cyl(177,1.5,60.5,.75,.12,'#d9d4c8');ST.sph(177,1.9,60.5,.3,.3,.3,'#6fc3d9');blok(175.3,58.8,178.7,62.2);F.bangku(173,58);F.bangku(181,58);F.bangku(173,64);F.bangku(181,64);
for(const z of[82,87]){ST.rbox(157.2,0,z,.8,3.4,.8,'#5a4a8a',.06);ST.rbox(157.2,3.4,z,1.05,.2,1.05,'#fff3da',.05);blok(156.8,z-.4,157.6,z+.4)}{const s=huruf('Universitas Harapan',5,.9,'#5a4a8a');s.position.set(157.4,4.1,84.6);scene.add(s);ST.box(157.2,3.5,84.5,.16,.16,5,'#5a4a8a')}
for(const z of[91.5,96.5])ST.cyl(170,0,z,.09,3.6,'#3a3f4d');ST.box(170,3.3,94,.12,.6,5.1,'#cf4330');{const s=huruf('Sirkuit Sepeda',3.6,.8,'#cf4330');s.position.set(170,4.3,94.2);scene.add(s)}spot('balap',167.4,91,'Balap sepeda',1.9);
for(const[x,z,k]of[[171.8,87.7,'Kampus'],[180.6,36.6,'Padang kuda']]){ST.box(x,0,z,.1,2.4,.1,'#4d4f5c');ST.rbox(x,2.1,z,.8,.8,.1,'#2f7ab0',.1);ST.rbox(x,2.28,z+.06,.5,.32,.03,'#fff',.02);spot('halte:'+k,x,z,'Naik bus');blok(x-.2,z-.2,x+.2,z+.2)}
for(const[x,z]of[[168.6,57],[168.6,72.4],[185.6,57],[185.6,78],[158.6,88.9],[176,89.6],[190,89.6]]){ST.cyl(x,0,z,.07,3.3,'#3a4a4a');ST.sph(x,3.4,z,.2,.24,.2,'#fff2c0',0);blok(x-.1,z-.1,x+.1,z+.1)}
/* padang kuda */
gedung({x:153,z:4.6,w:9,d:6,wc:'#e6c08d',rc:'#8a4a2a',lantai:'#e6cf8a',pintu:{s:'s',a:156.5},nama:'Istal Kuda',sc:'#8a4a2a'});for(const x of[154.4,160.4])ST.rbox(x,.05,6.4,1.3,.7,1,'#ffe08a',.12);
pgr(151.6,3,151.6,25.8);pgr(151.6,30.6,151.6,35);pgr(151.6,35,176.4,35);pgr(179.8,35,203.6,35);pgr(203.6,3,203.6,35);pgr(151.6,3,203.6,3);
for(const h of RTG){const c=Math.cos(h.r),s=Math.sin(h.r);for(const k of[-1,1])ST.cyl(h.x+c*k*1.7,0,h.z-s*k*1.7,.09,.95,'#fff8e6');for(const y of[.28,.52])ST.add(UB,h.x,y+.05,h.z,y>.4?'#cf4330':'#fff8e6',3.4,.1,.1,h.r)}
{const s=huruf('Padang Kuda',3,.7,'#8a4a2a');s.position.set(178,2.9,35.2);scene.add(s);ST.box(176.5,0,35,.16,3,.16,'#8a5632');ST.box(179.7,0,35,.16,3,.16,'#8a5632')}
spot('kuda',158.6,13,'Berkuda',2);
/* papan panah di Lapangan Olahraga */
const PNH=[79.8,13.6];ST.box(PNH[0]-.35,0,PNH[1]-.25,.08,1.9,.08,'#8a5632');ST.box(PNH[0]+.35,0,PNH[1]-.25,.08,1.9,.08,'#8a5632');blok(PNH[0]-.6,PNH[1]-.4,PNH[0]+.6,PNH[1]);
const papanP=(()=>{const g=new T3.Group,b=new Bentuk;[[.75,'#fff8e6'],[.6,'#2a2c36'],[.45,'#4a9bc4'],[.3,'#d9382a'],[.15,'#ffc83d']].forEach(([r,c],i)=>b.add(UC,0,0,i*.012,c,r*2,.06,r*2,0,Math.PI/2,0,0));g.add(b.mesh());g.position.set(PNH[0],1.35,PNH[1]);scene.add(g);return g})();spot('panah',79.8,25.4,'Memanah',1.6);
ST.pecah();
/* pohon dan bunga */
{const A=[],B=[];const tm=(l,x,z,s=.85+R()*.4)=>{l.push([x,z,s]);blok(x-.3,z-.3,x+.3,z+.3)};for(const[x,z]of[[172,57],[182,57],[172,65],[182,65],[168,60],[186.6,62],[160,58.6],[164,61.6],[190,59],[194,61.8],[168.4,78],[173,79.6],[177.4,79.6],[175.4,83.6],[160,63],[194.6,57.4]])tm(R()<.45?B:A,x,z);for(let x=159;x<197;x+=5.4)if(x<166||x>173)tm(A,x,90.3,.7);for(let z=46;z<90;z+=5.4)tm(A,197,z,.65);for(let z=2;z<98;z+=3.2)tm(A,204,z,.8);for(let x=152;x<204;x+=3.2)tm(A,x,1.6,.8);for(const[x,z]of[[170,19],[184,20],[177,16],[166,32.6],[190,32.4],[200,30],[199,8],[165,6]])tm(R()<.5?B:A,x,z);tebar(P1,A);tebar(P2,B);
const BN=bung.map(()=>[]);for(let i=0;i<170;i++){const x=152+R()*51,z=4+R()*88;if(bebas(x,z)&&!tutup.some(t=>x>t.x-.3&&x<t.x1+.3&&z>t.z-.3&&z<t.z1+.3)&&SIR.every(p=>Math.hypot(p[0]-x,p[1]-z)>3.4)&&Math.abs(Math.hypot((x-KDC[0])/18,(z-KDC[1])/9.5)-1)>.28)BN[i%5].push([x,z,.8+R()*.5])}bung.forEach((b,i)=>BN[i].length&&tebar(b,BN[i],false))}
zona.unshift(['Kantin Kampus','kantink',158,79,167,85],['Aula Wisuda','aula',181,79,196,86],['Perpustakaan Kampus','perpusk',171.5,66,181.5,74],...FAK.map((f,i)=>[f[1],'fak'+i,f[3],f[4],f[3]+11,f[4]+8]));zona.push(['Kampus','kampus',156.4,42.4,197.6,91.6],['Padang Kuda','pkuda',151,2,204,36],['Sirkuit Sepeda','sirkuit',150,36,204,97.6]);
/* kuda */
const kudaBaru=(c='#8a5632',s='#3a2a26')=>{const g=new T3.Group,b=new Bentuk;b.add(US,0,1.02,0,c,.62,.66,1.45);b.add(US,0,1.08,-.45,c,.64,.66,.7);b.add(UC,0,1.42,.72,c,.3,.85,.36,0,.6,0);b.add(US,0,1.78,1.02,c,.3,.34,.62,0,.35,0);b.add(US,0,1.66,1.28,c,.24,.24,.3,0,.2,0);for(const k of[-1,1]){b.add(UK,k*.09,2.02,.86,c,.09,.2,.08);b.sph(k*.14,1.84,1.1,.03,.04,.03,'#1a1216',0);b.sph(k*.06,1.68,1.41,.022,.022,.015,'#1a1216',0)}for(let i=0;i<6;i++)b.sph(0,1.95-i*.13,.72-i*.085,.075,.13,.12,s,.1);b.add(US,0,1,-.95,s,.17,.85,.2,0,-.35,0);b.rbox(0,1.3,-.08,.5,.12,.62,'#cf4330',.05);b.rbox(0,1.4,-.1,.34,.1,.5,'#5b3020',.04);b.add(UC,0,1.72,1.2,'#3a2a26',.29,.05,.27,0,Math.PI/2+.3,0);g.add(b.mesh());g.userData.kk=[];for(const x of[-.19,.19])for(const z of[.48,-.5]){const l=new Bentuk;l.cyl(0,-.45,0,.075,.5,c,.095);l.cyl(0,-.82,0,.055,.42,c);l.cyl(0,-.88,.01,.075,.1,s);const m=l.mesh();m.position.set(x,.88,z);g.add(m);g.userData.kk.push(m)}return g};
const kudaLari=(g,t,v)=>{const k=g.userData.kk,a=v>.3?Math.min(.85,.25+v*.07):0,w=t*(3+Math.min(10,v)*.95);k[0].rotation.x=Math.sin(w)*a;k[1].rotation.x=Math.sin(w+2.6)*a;k[2].rotation.x=Math.sin(w+.7)*a;k[3].rotation.x=Math.sin(w+3.3)*a};
for(const[x,z,r,c,s]of[[165,25,.8,'#b5713f','#5b3a26'],[185,14.6,-1,'#e8dcc8','#b9a88a'],[172,22.4,2.2,'#4a3428','#1c1410']]){const g=kudaBaru(c,s);g.position.set(x,0,z);g.rotation.y=r;scene.add(g)}
const kudaP=kudaBaru();kudaP.scale.setScalar(1.12);kudaP.visible=false;scene.add(kudaP);
