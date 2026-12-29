/* Data pelajaran, minat, soal, dan permainan kecil */
const $=s=>document.querySelector(s);
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),rp=n=>'Rp'+n.toLocaleString('id-ID'),wait=ms=>new Promise(r=>setTimeout(r,ms));
const jam=t=>String(Math.floor(t/60)%24).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0');
const HARI=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'];
const MINAT={tek:{n:'Teknologi',e:'Robotik',r:'labkom',g:'kode'},seni:{n:'Seni musik',e:'Band',r:'studio',g:'nada'},raga:{n:'Olahraga',e:'Basket',r:'lapangan',g:'lempar'},sains:{n:'Sains',e:'Kelompok Ilmiah',r:'labsains',g:'ipa'},bisnis:{n:'Bisnis',e:'Kewirausahaan',r:'ekskul',g:'kasir'}};
const RUANG={kelas:'Ruang kelas',labkom:'Lab komputer',labsains:'Lab sains',perpus:'Perpustakaan',studio:'Studio seni',kantin:'Kantin',lapangan:'Lapangan',ekskul:'Ruang ekskul'};
const MP={mtk:{n:'Matematika',r:'kelas',s:{sains:1.5,tek:1.5}},info:{n:'Informatika',r:'labkom',s:{tek:3},g:'kode'},ipa:{n:'IPA',r:'labsains',s:{sains:3}},ing:{n:'Bahasa Inggris',r:'kelas',s:{bisnis:1.5,seni:1}},raga:{n:'Olahraga',r:'lapangan',s:{raga:3},g:'lempar'},indo:{n:'Bahasa Indonesia',r:'kelas',s:{seni:1.5,bisnis:1}},seni:{n:'Seni budaya',r:'studio',s:{seni:3},g:'nada'},ekon:{n:'Ekonomi',r:'kelas',s:{bisnis:3}},ujian:{n:'Ujian semester',r:'kelas',s:{}},proyek:{n:'Proyek minat',s:{}}};
const JADWAL=[['mtk','info'],['ipa','ing'],['raga','indo'],['seni','ekon'],['ujian','proyek']];
const TEMAN={bima:{n:'Bima',l:4,k:['Aku lagi rakit robot dari kardus. Rodanya masih suka copot.','Kalau macet ngoding, coba jelaskan masalahnya pelan-pelan.','Nanti kuliah aku mau bikin alat buat pantau banjir.']},sari:{n:'Sari',l:5,k:['Band kita kurang satu pemain. Kamu bisa main apa?','Aku nulis lagu tentang hujan di halte. Masih jelek, tapi jujur.','Tampil itu selalu deg-degan. Tarik napas, lalu mulai.']},danu:{n:'Danu',l:6,k:['Keripik buatan ibuku laku dua puluh bungkus kemarin!','Catat uang masuk dan keluar. Dari situ kelihatan bocornya.','Aku mau buka warung kopi yang ada perpustakaannya.']},laras:{n:'Laras',l:7,k:['Tanaman di lab tumbuh miring ke jendela. Itu fototropisme!','Aku catat pelajaran pakai gambar, jadi lebih nempel.','Takut salah itu wajar. Percobaan memang isinya salah dulu.']}};
/* soal: tanya|benar|salah|salah|salah */
const SOAL={
ipa:[`Satuan gaya dalam SI adalah|Newton|Joule|Watt|Pascal
Organel tempat respirasi sel menghasilkan energi|Mitokondria|Ribosom|Vakuola|Lisosom
Rumus kimia air adalah|H₂O|CO₂|O₂|NaCl
Larutan dengan pH 3 bersifat|Asam|Basa|Netral|Garam
Alat untuk mengukur suhu|Termometer|Barometer|Amperemeter|Neraca`,
`Energi yang dimiliki benda karena geraknya|Energi kinetik|Energi potensial|Energi kimia|Energi nuklir
Pembuluh yang membawa darah menjauhi jantung|Arteri|Vena|Kapiler saja|Limfa
Benda 2 kg dipercepat 3 m/s². Gayanya|6 N|5 N|1,5 N|9 N
Zat yang mempercepat reaksi tanpa habis bereaksi|Katalis|Reaktan|Produk|Pelarut
Tempat pertukaran oksigen di paru-paru|Alveolus|Trakea|Laring|Diafragma`,
`Hambatan 4 Ω dialiri arus 3 A. Tegangannya|12 V|7 V|1,3 V|0,75 V
Pembelahan yang menghasilkan sel kelamin|Meiosis|Mitosis|Amitosis|Budding
Pada reaksi redoks, zat yang melepas elektron mengalami|Oksidasi|Reduksi|Netralisasi|Hidrolisis
Basa nitrogen pada RNA yang menggantikan timin|Urasil|Adenin|Guanin|Sitosin
Alat pengubah besar tegangan arus bolak-balik|Transformator|Kapasitor|Resistor|Dioda`],
ing:[`She ___ to school every day.|goes|go|going|gone
Lawan kata "ancient"|modern|old|huge|quiet
They ___ playing basketball now.|are|is|was|be
Bentuk lampau dari "buy"|bought|buyed|brought|buying
"Library" artinya|Perpustakaan|Toko buku|Laboratorium|Kantin`,
`If it rains, I ___ stay home.|will|would|had|am
The cake ___ by my mother yesterday.|was made|made|is make|has make
I have lived here ___ 2020.|since|for|at|during
Sinonim "important"|crucial|minor|empty|late
He is the ___ student in class.|tallest|taller|most tall|tall`,
`If I ___ you, I would apologize.|were|am|will be|have been
She said that she ___ tired.|was|is being|be|were to
By 5 pm, they ___ finished the project.|will have|will|are|has
"Despite" harus diikuti oleh|noun atau gerund|klausa lengkap|to infinitive saja|kata tanya
"Scholarship" artinya|Beasiswa|Ilmuwan|Sekolah|Wisuda`],
indo:[`Teks yang berisi langkah-langkah disebut teks|Prosedur|Narasi|Eksposisi|Deskripsi
Penulisan yang baku|Apotek|Apotik|Apotic|Hapotek
Ide pokok paragraf disebut juga|Gagasan utama|Kalimat penjelas|Amanat|Latar
Majas "angin berbisik di telingaku"|Personifikasi|Hiperbola|Ironi|Metonimia
Pantun memiliki pola rima|a-b-a-b|a-a-b-b saja|a-b-b-a|bebas`,
`Pesan moral dalam cerita disebut|Amanat|Alur|Tokoh|Latar
Penulisan yang baku|Risiko|Resiko|Risico|Reziko
Teks yang berisi pendapat disertai alasan|Argumentasi|Narasi|Prosedur|Pantun
Kata penghubung pertentangan|Tetapi|Karena|Lalu|Sehingga
Bagian cerita saat konflik memuncak|Klimaks|Orientasi|Resolusi|Koda`,
`Kalimat efektif adalah kalimat yang|Jelas dan hemat kata|Panjang sekali|Penuh istilah asing|Tanpa subjek
Penulisan yang baku|Analisis|Analisa|Analisys|Analisiz
Daftar sumber di akhir karya ilmiah|Daftar pustaka|Kata pengantar|Abstrak|Lampiran
Ringkasan singkat isi karya ilmiah|Abstrak|Glosarium|Indeks|Prolog
Surat lamaran kerja termasuk surat|Resmi|Pribadi|Undangan|Kuasa`],
ekon:[`Masalah dasar ekonomi adalah|Kelangkaan|Inflasi|Pajak|Ekspor
Jika harga naik, jumlah permintaan umumnya|Turun|Naik|Tetap|Tak terbatas
Kegiatan menghasilkan barang atau jasa|Produksi|Konsumsi|Distribusi|Impor
Modal Rp50.000, terjual Rp65.000. Labanya|Rp15.000|Rp10.000|Rp115.000|Rp5.000
Bank sentral Indonesia adalah|Bank Indonesia|OJK|LPS|Bursa Efek`,
`Kenaikan harga umum secara terus-menerus|Inflasi|Deflasi|Devaluasi|Resesi
Kerja sama saham membentuk badan usaha|PT|Firma|CV saja|Koperasi
Menjual barang ke luar negeri|Ekspor|Impor|Barter|Subsidi
Biaya yang tetap walau produksi berubah|Biaya tetap|Biaya variabel|Biaya marginal|Laba
Pasar dengan satu penjual|Monopoli|Oligopoli|Monopsoni|Persaingan sempurna`,
`Persamaan dasar akuntansi|Harta = Utang + Modal|Harta = Utang − Modal|Modal = Harta + Utang|Utang = Harta + Modal
Laporan yang menunjukkan laba atau rugi|Laporan laba rugi|Neraca|Buku kas|Faktur
Titik saat pendapatan sama dengan biaya|Titik impas|Titik jenuh|Laba bersih|Margin
Pembagian laba kepada pemegang saham|Dividen|Bunga|Royalti|Pajak
Kebijakan yang memakai pajak dan belanja negara|Fiskal|Moneter|Tarif|Kuota`]};
const mc=(q,a,w)=>{const s=new Set(w.map(String));s.delete(String(a));let k=1;while(s.size<3){if(typeof a=='number')s.add(String(a+k*(k%2?1:-1)));k++;s.delete(String(a))}return[q,String(a),...[...s].slice(0,3)]};
const MTK=[[()=>{const x=2+rnd(8),a=2+rnd(5),b=1+rnd(9);return mc(`${a}x + ${b} = ${a*x+b}. Nilai x?`,x,[x+1,x-1,x+2])},()=>{const p=pick([10,20,25,50]),n=pick([80,120,200,400]);return mc(`${p}% dari ${n} adalah`,p*n/100,[p*n/100+10,p*n/100-5,p*n/50])},()=>{const a=2+rnd(2),b=2+rnd(2),c=1+rnd(2);return mc(`${a}^${b} × ${a}^${c} =`,a**(b+c),[a**(b*c)+1,a**(b+c)+a,a**(b+c-1)])}],
[()=>{const a=2+rnd(5),d=2+rnd(5),n=8+rnd(5);return mc(`Barisan ${a}, ${a+d}, ${a+2*d}, … Suku ke-${n}?`,a+(n-1)*d,[a+n*d,a+(n-2)*d,n*d])},()=>{const[a,b,c,d]=[3+rnd(4),1+rnd(3),1+rnd(3),3+rnd(4)];return mc(`Determinan matriks [${a} ${b}; ${c} ${d}]`,a*d-b*c,[a*d+b*c,a*b-c*d,a*d])},()=>{const p=1+rnd(4),q=p+1+rnd(4);return mc(`Akar terbesar dari x² − ${p+q}x + ${p*q} = 0`,q,[p,p+q,q+1])}],
[()=>{const a=2+rnd(5),n=2+rnd(3);return mc(`Turunan dari ${a}x^${n} di x = 1`,a*n,[a+n,a*n+1,a])},()=>{const n=4+rnd(4);return mc(`Banyak cara memilih 2 dari ${n} siswa`,n*(n-1)/2,[n*(n-1),n*2,n*(n-1)/2+2])},()=>{const a=2+rnd(4),b=1+rnd(6);return mc(`Limit (${a}x + ${b}) saat x → 2`,2*a+b,[a+b,2*a,2*a+b+2])}]];
const soal=(m,k,n)=>{const g=k-10;if(m=='mtk')return Array.from({length:n},(_,i)=>MTK[g][i%3]());return shuf(SOAL[m][g].split('\n')).slice(0,n).map(l=>l.trim().split('|'))};
const kasir=n=>Array.from({length:n},()=>{const h=(5+rnd(40))*500,b=[10,20,50].map(x=>x*1000).find(x=>x>h),k=b-h;const o=new Set([k+500,k+1000,k-500,k+2000].filter(x=>x>0));return[`Belanja ${rp(h)}, dibayar ${rp(b)}. Kembaliannya?`,rp(k),...[...o].slice(0,3).map(rp)]});
const JUR=[['tek','Sistem Informasi',60,70],['tek','Informatika',150,80],['seni','Desain Komunikasi',60,70],['seni','Seni Musik',150,78],['raga','Kepelatihan Olahraga',60,68],['raga','Ilmu Keolahragaan',150,76],['sains','Biologi',60,72],['sains','Kedokteran',160,86],['bisnis','Akuntansi',60,72],['bisnis','Manajemen Bisnis',150,80]];
/* ---------- mini game ---------- */
async function kuis(judul,qs){let ok=0,help=KAWAN.filter(k=>G.teman[k]>=4).length;help=Math.min(2,help)+(sebelah.bantu||0);const lama=(G.energi<20?13:22)+(G.siap?6:0);
for(let i=0;i<qs.length;i++){const[q,a,...w]=qs[i],op=shuf([a,...w]);const b=open(`<h2>${judul}</h2><p>Soal ${i+1} dari ${qs.length}</p><div class="bar"><i id="tb" style="width:100%"></i></div><p style="font-size:20px;font-weight:800;margin:14px 0"></p><div class="ch"></div><p style="margin:12px 0 0"><button id="hp" ${help?'':'disabled'}>Tanya teman (${help})</button></p>`);b.querySelectorAll('p')[1].textContent=q;
const r=await new Promise(res=>{const t0=performance.now();let dn=0;const iv=setInterval(()=>{const p=1-(performance.now()-t0)/lama/1000;$('#tb').style.width=Math.max(0,p*100)+'%';if(p<=0)fin(null)},100);
const fin=o=>{if(dn)return;dn=1;clearInterval(iv);b.querySelectorAll('.ch button').forEach(x=>{x.disabled=true;x.style.opacity=1;if(x.textContent==a)x.classList.add('ok');else if(x.textContent==o)x.classList.add('no')});o==a?S.ok():S.no();setTimeout(()=>res(o==a),o==a?800:1800)};
op.forEach(o=>{const x=document.createElement('button');x.textContent=o;x.onclick=()=>fin(o);b.querySelector('.ch').append(x)});
$('#hp').onclick=()=>{if(dn||!help)return;help--;$('#hp').disabled=true;let n=0;b.querySelectorAll('.ch button').forEach(x=>{if(x.textContent!=a&&n<2){x.disabled=true;n++}})}});
if(r)ok++}close();return Math.round(ok/qs.length*100)}

async function kode(judul){let tot=0;const D={'↑':[0,-1],'↓':[0,1],'←':[-1,0],'→':[1,0]};
for(let ro=0;ro<1;ro++){let W,path;do{W=new Set();while(W.size<5+G.kelas-10+ro){const p=rnd(25);if(p!=20&&p!=4)W.add(p)}path=(()=>{const s=[[20,0]],v=new Set([20]);while(s.length){const[p,d]=s.shift();if(p==4)return d;for(const[dx,dy]of Object.values(D)){const x=p%5+dx,y=(p/5|0)+dy,n=y*5+x;if(x<0||y<0||x>4||y>4||W.has(n)||v.has(n))continue;v.add(n);s.push([n,d+1])}}return 0})()}while(!path);
let pt=50,done=false,cmd=[];
while(!done&&pt>0){done=await new Promise(res=>{const b=open(`<h2>${judul}</h2><p>Susun perintah agar robot (R) sampai ke bendera (B), lalu jalankan.</p><div class="grid">${Array.from({length:25},(_,i)=>`<div id="k${i}"></div>`).join('')}</div><p id="cm" class="jd" style="min-height:30px;font-size:22px;text-align:center;overflow-wrap:anywhere"></p><div class="g4">${Object.keys(D).map(k=>`<button class="dr" aria-label="Arah ${k}" style="font-size:22px">${k}</button>`).join('')}</div><div class="g2" style="margin-top:9px"><button id="hps">Hapus</button><button id="run" class="go">Jalankan</button></div>`);
let run=0;const dr=p=>{for(let i=0;i<25;i++){const e=$('#k'+i);e.textContent=i==p?'R':i==4?'B':'';e.style.background=W.has(i)?'#5b3a26':i==p?'#ffc83d':i==4?'#d63a2f':'';e.style.color=i==4&&i!=p?'#fff':''}},sh=()=>$('#cm').textContent=cmd.join(' ')||'Belum ada perintah';dr(20);sh();
b.querySelectorAll('.dr').forEach(e=>e.onclick=()=>{if(!run&&cmd.length<18){cmd.push(e.textContent);S.tap();sh()}});$('#hps').onclick=()=>{if(!run){cmd.pop();sh()}};
$('#run').onclick=async()=>{if(run||!cmd.length)return;run=1;let p=20,bad=0;for(const c of cmd){const x=p%5+D[c][0],y=(p/5|0)+D[c][1],n=y*5+x;if(x<0||y<0||x>4||y>4||W.has(n)){bad=1;break}p=n;dr(p);bip(500+p*10,.05);await wait(190);if(p==4)break}
if(p==4&&!bad){S.ok();$('#cm').textContent='Berhasil!';await wait(700);res(true)}else{S.no();$('#cm').textContent=bad?'Robot menabrak. Perbaiki perintahnya.':'Belum sampai. Lanjutkan perintahnya.';await wait(1200);res(false)}}});if(!done)pt-=15}
tot+=Math.max(0,pt)}close();return tot*2}

async function lempar(judul,satu='Lemparan',tb='Lempar'){let sc=0;const n=5;for(let i=0;i<n;i++){const w=Math.max(12,24-(G.kelas-10)*4-i),z=10+rnd(80-w);const b=open(`<h2>${judul}</h2><p>${satu} ${i+1} dari ${n}. Tekan saat garis masuk ke area hijau. Tengahnya bernilai penuh.</p><div id="tm"><i style="left:${z}%;width:${w}%;background:#7cc68a"></i><i style="left:${z+w*.35}%;width:${w*.3}%;background:#187a78"></i><i id="mk" style="width:6px;background:#d63a2f"></i></div><p id="hs" style="min-height:24px;text-align:center"></p><button id="lp" class="go" style="width:100%;min-height:64px">${tb}</button>`);
const p=await new Promise(res=>{let dn=0,t0=performance.now(),x=0;const sp=(G.energi<20?1.5:1.1)+(G.kelas-10)*.15+i*.08,f=t=>{if(dn)return;x=50-50*Math.cos((t-t0)/1000*sp*2.4);$('#mk').style.left=`calc(${x}% - 3px)`;requestAnimationFrame(f)};requestAnimationFrame(f);$('#lp').onclick=()=>{if(dn)return;dn=1;const inn=x>=z&&x<=z+w,mid=x>=z+w*.35&&x<=z+w*.65;$('#hs').textContent=mid?'Masuk bersih!':inn?'Masuk!':'Meleset.';inn?S.ok():S.no();setTimeout(()=>res(mid?20:inn?15:4),750)}});sc+=p}close();return sc}

async function nada(judul,N=['Do','Mi','Sol','Si'],kata='Lagu',pes='Dengarkan'){const F=[523,659,784,988],C=['#d63a2f','#187a78','#b0650a','#54489c'];let sc=0;const b=open(`<h2>${judul}</h2><p id="ns">Ingat urutannya.</p><div class="g2">${C.map((c,i)=>`<button class="pad" id="p${i}" style="background:${c}">${N[i]}</button>`).join('')}</div>`);
const lit=async(i,ms)=>{$('#p'+i).classList.add('lit');bip(F[i],.3,'triangle',.12);await wait(ms);$('#p'+i)?.classList.remove('lit')};
for(let r=0;r<2;r++){const s=Array.from({length:3+r+(G.kelas-10)},()=>rnd(4));$('#ns').textContent=`${kata} ${r+1} dari 2. ${pes}…`;await wait(800);for(const i of s){await lit(i,380);await wait(130)}$('#ns').textContent='Giliranmu, ulangi urutannya.';
const ok=await new Promise(res=>{let k=0,dn=0;C.forEach((_,i)=>$('#p'+i).onclick=()=>{if(dn)return;lit(i,180);if(i!=s[k]){dn=1;S.no();$('#ns').textContent='Kurang tepat.';setTimeout(()=>res(k/s.length),900)}else if(++k==s.length){dn=1;$('#ns').textContent='Tepat!';setTimeout(()=>res(1),700)}})});C.forEach((_,i)=>$('#p'+i).onclick=null);sc+=ok*50}close();return Math.round(clamp(sc,0,100))}
const main=(g,j)=>g=='kode'?kode(j):g=='nada'?nada(j):g=='lempar'?(/Futsal/.test(j)||ringDekat().d>14?lempar(j):tembak3D(j,30)):g=='kasir'?kuis(j,kasir(3)):kuis(j,soal(g,G.kelas,3));

