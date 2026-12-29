/* Jam bersama: waktu game dihitung dari jam server, jadi semua pemain mengalami jam, hari, dan cuaca yang sama.
   1 detik nyata = 1 menit di game. Siang 06:00-23:00 = 17 menit nyata, malam 23:00-06:00 = 30 detik nyata. */
const SIANG=1020,MALAM=30,SIKLUS=SIANG+MALAM,EPO=Date.UTC(2026,0,5);
let selisih=0,geserUji=0;
const waktuK=()=>{const s=(Date.now()+selisih+geserUji-EPO)/1000,D=Math.floor(s/SIKLUS),r=s-D*SIKLUS;return r<SIANG?{D,t:360+r,malam:false,sisa:0}:{D,t:1380+(r-SIANG)/MALAM*420,malam:true,sisa:SIKLUS-r}};
const SMT=(D=waktuK().D)=>Math.floor(D/14)%2+1;
const cuacaH=D=>{let x=(D*7919+13)%2147483647;for(let i=0;i<4;i++)x=(x*16807+11)%2147483647;return x/2147483647<(SMT(D)==2?.42:.12)?1:0};
/* jam HP bisa meleset, jadi disamakan dengan jam server */
const pasSelisih=(ts,a,b)=>{if(typeof ts=='number'&&isFinite(ts)&&b-a<8000)selisih=ts-(a+b)/2};
async function samakanJam(){try{const a=Date.now();if(self.MP_WS){const r=await fetch('/waktu',{cache:'no-store'}),j=await r.json();pasSelisih(j.t,a,Date.now())}else{const r=await fetch('data.js?jam='+a,{method:'HEAD',cache:'no-store'}),h=r.headers.get('date'),b=Date.now(),s=h&&Date.parse(h)+500-(a+b)/2;if(s&&Math.abs(s)>2500)selisih=s}}catch(e){}}
samakanJam();setInterval(samakanJam,240000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)samakanJam()});
/* jam, hari, dan cuaca di data pemain selalu mengikuti jam bersama */
const pasangJam=g=>Object.defineProperties(g,{t:{get:()=>waktuK().t,set(){},enumerable:true,configurable:true},day:{get:()=>((waktuK().D%14)+14)%14,set(){},enumerable:true,configurable:true},hujan:{get:()=>cuacaH(waktuK().D),set(){},enumerable:true,configurable:true}});
/* menutup hari lama lalu membuka hari baru. Hari yang dilewati saat tidak bermain tidak dihitung alpa. */
function gantiHari(D){const l=G.dn,d=G.d,aktif=(d.on||0)>=300,sek=l%7<5;
if(sek&&!d.hadir){if(d.sakit)G.abs[l%14]='S';else if((d.pg||0)>=150){G.abs[l%14]='A';G.alpa=(G.alpa||0)+1;if(G.alpa>2)G.tegur=1}}
const c=sek&&G.abs[l%14];if(c)G.rk[c]=(G.rk[c]||0)+1;if(Math.floor(D/14)!=Math.floor(l/14))G.abs=[];
G.kebun.forEach(k=>{if(k){if(k.s||cuacaH(l))k.u++;k.s=0}});G.ternak.forEach(h=>{if(G.palung>0){G.palung--;h.h=1}else if(aktif)h.l=Math.max(0,h.l-1)});G.palung=0;if(aktif)G.main++;
G.dn=D;G.d={};titip={};htT=14;hariBaru();P.sp=0;{const h=rumahKu();P.x=h.x;P.z=h.z}P.r=0;Kr=null;P.path=P.pend=null;P.jt=null;Br=null;Tg=null;gambarKebun();for(const a of[SP,KP,PG])a.forEach(s=>s.g.visible=true);aturO(1);kamera(1)}
/* berbaring: boleh kapan saja, tapi pagi datang bersamaan untuk semua orang */
let Br=null,Tg=null,malamOn=0;
/* di kota bersama, tiap pemain punya rumah sendiri di Kampung Pemain dan bangun di sana */
const rumahKu=()=>{const k=Sam&&Ku.p>=0?KAV[Ku.p]:null;return k?{x:k.x0+2.9,z:k.z0+1.9,k}:{x:9.4,z:47.4}};
function tidur(kv){if(Br)return;Br={x:P.x,z:P.z,bx:kv?kv.x0+1.5:7.6,bz:kv?kv.z0+2.2:47.8};P.path=P.pend=null;P.v=0;toast('Kamu berbaring, energi pulih pelan-pelan. Semua orang tidur pukul 23:00 dan bangun pukul 06:00.')}
const bangun=()=>{Br=null;S.tap()};
async function malamJalan(){malamOn=1;busy++;Lr=null;if(Fc)selesaiP(0);if(Ly)akhirLay('henti');if(Ht){Ht=null;hantuM.visible=false;setPov(null)}P.path=P.pend=null;const z=diZona(P.x,P.z)?.[1],di=Br?0:z=='rumah'||z=='kpemain'?1:2,e=$('#malam');G.energi=clamp(G.energi+[85,65,45][di],0,100);$('#mlt').textContent=['Kamu tidur nyenyak di kasur.','Kamu ketiduran di rumah.',rumahKu().k?'Kamu ketiduran di luar. Warga mengantarmu pulang.':'Kamu ketiduran di luar. Ibu menjemputmu pulang.'][di];e.style.display='grid';simpan(1);await wait(40);e.style.opacity=1;
while(waktuK().malam){const w=waktuK();$('#mlj').textContent=jam(w.t);$('#mls').textContent=`Seluruh kota tidur. Bangun ${Math.ceil(w.sisa)} detik lagi.`;await wait(200)}
gantiHari(waktuK().D);e.style.opacity=0;await wait(500);e.style.display='none';busy--;malamOn=0;await pagiHari()}
async function pagiHari(){aturO(1);simpan(1);S.bel();if(G.main>=14&&G.nilai.length){G.main=0;G.d.disp=1;await rapor();if(!G)return}await pagi();await cekUtama()}
/* dipanggil tiap frame: menjaga pemain tetap seirama dengan jam bersama */
let hariJ=0;function jagaJam(dt){const w=waktuK();if(!w.malam&&G.dn==w.D){G.d.on=(G.d.on||0)+dt;if(w.t>=405&&w.t<675)G.d.pg=(G.d.pg||0)+dt;if(w.t>1320&&!G.d.ing3){G.d.ing3=1;toast('Pukul 22:00. Satu jam lagi semua orang tidur, pulanglah.')}}
if(malamOn||hariJ)return;const lewat=w.malam||w.D!=G.dn;if(!lewat)return;if(ovOn&&$('#tp'))close();if(busy||adegan||pingsanOn||P.jt)return;if(w.malam){if(G.dn!=w.D)G.dn=w.D;malamJalan()}else{hariJ=1;gelap(()=>{G.energi=clamp(G.energi+45,0,100);gantiHari(w.D)}).then(()=>{hariJ=0;return pagiHari()})}}
