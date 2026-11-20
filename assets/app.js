/* Miaw Everywhere — app */
"use strict";
{
/* ---------- constants ---------- */
const REG = window.MIAW_REGIONS;
const LOGO = '/assets/logo-96.webp';
const PROV = Object.fromEntries(REG.p);
const TERNATE = {lat:0.7905, lng:127.3830};
const WARNA = ['Oren','Hitam','Putih','Tabby','Calico','Tortie','Abu-abu','Lain-lain'];
const KONDISI = ['Liar','Sudah ada pemilik','Rutin difeed','Perlu bantuan'];
const SIFAT = ['Clingy','Pemalu','Cerewet','Minta makan','Cuek','Galak'];
const KATEGORI = ['Kuliner','Kesehatan','Lifestyle','News','Hiburan'];
const KATCOL = {Kuliner:'#FFE3CC',Kesehatan:'#D2F0EB',Lifestyle:'#FFE3EC',News:'#DDE9FB',Hiburan:'#FFF3C4'};
const POIN = {spot:20, momen:10};
const SORTS = {dekat:'Terdekat', baru:'Terbaru terlihat', populer:'Paling disukai', sering:'Paling sering terlihat'};
const KCOL = {'Liar':'#EDE3D6','Sudah ada pemilik':'#DDE9FB','Rutin difeed':'#D2F0EB','Perlu bantuan':'#FFDDD8'};
const FUR = {
  'Oren':{bg:'#FFE3CC',f:'#F29A4A',d:'#D9782B',sw:'#F29A4A',eye:'#9BBF3A'},
  'Hitam':{bg:'#E6E1EC',f:'#2B2833',d:'#1A1820',sw:'#2B2833',eye:'#E8C547'},
  'Putih':{bg:'#DDE9FB',f:'#FBF8F3',d:'#D9D1C5',sw:'#FFFFFF',eye:'#6FB3D9'},
  'Tabby':{bg:'#D2F0EB',f:'#B08D66',d:'#6E5238',sw:'#B08D66',eye:'#A8B83A'},
  'Calico':{bg:'#FFE3EC',f:'#FBF6EF',d:'#E5734A',d2:'#2B2833',sw:'conic-gradient(#FBF6EF 0 33%,#E5734A 0 66%,#2B2833 0)',eye:'#C9A43A'},
  'Tortie':{bg:'#F1E0D3',f:'#4A3224',d:'#C9772F',sw:'conic-gradient(#4A3224 0 55%,#C9772F 0)',eye:'#D9A53A'},
  'Abu-abu':{bg:'#E5E9EE',f:'#8D96A3',d:'#6B7480',sw:'#8D96A3',eye:'#B9C94A'},
  'Lain-lain':{bg:'#FFF3C4',f:'#B89F84',d:'#8E765E',sw:'repeating-linear-gradient(45deg,#B89F84 0 4px,#FFF3C4 4px 8px)',eye:'#9BBF3A'}
};
const S2 = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
const IC = {
  logo:'<svg viewBox="0 0 32 32" fill="currentColor"><path d="M6 6.5 12 11h8l6-4.5V17c0 6.1-4.5 10-10 10S6 23.1 6 17z"/><circle cx="12" cy="17" r="1.9" fill="#2A1E17"/><circle cx="20" cy="17" r="1.9" fill="#2A1E17"/><path d="M14.6 21h2.8L16 22.6z" fill="#2A1E17"/></svg>',
  paw:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="6.5" cy="10" r="2.1"/><circle cx="10" cy="6.2" r="2.1"/><circle cx="14.5" cy="6.2" r="2.1"/><circle cx="18" cy="10" r="2.1"/><path d="M12.2 11.2c3 0 5.6 3.6 5.6 5.8 0 1.8-1.4 2.8-3 2.8-1.3 0-1.9-.7-2.6-.7s-1.4.7-2.7.7c-1.6 0-3-1-3-2.7 0-2.4 2.8-5.9 5.7-5.9z"/></svg>',
  map:`<svg viewBox="0 0 24 24" ${S2}><path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`,
  book:`<svg viewBox="0 0 24 24" ${S2}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M9 8h7"/></svg>`,
  cam:`<svg viewBox="0 0 24 24" ${S2} stroke-width="2.4"><path d="M3.5 8.5h3.2l1.8-3h7l1.8 3h3.2v11h-17z"/><circle cx="12" cy="13.5" r="3.6"/></svg>`,
  album:`<svg viewBox="0 0 24 24" ${S2}><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><path d="M17 13.5v7M13.5 17h7"/></svg>`,
  heart:`<svg viewBox="0 0 24 24" ${S2}><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/></svg>`,
  user:`<svg viewBox="0 0 24 24" ${S2}><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>`,
  search:`<svg viewBox="0 0 24 24" ${S2} stroke-width="2.4"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>`,
  down:`<svg viewBox="0 0 24 24" ${S2} stroke-width="2.6"><path d="M6 9l6 6 6-6"/></svg>`,
  back:`<svg viewBox="0 0 24 24" ${S2} stroke-width="2.6"><path d="M15 5l-7 7 7 7"/></svg>`,
  close:`<svg viewBox="0 0 24 24" ${S2} stroke-width="2.8"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
  locate:`<svg viewBox="0 0 24 24" ${S2}><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>`,
  share:`<svg viewBox="0 0 24 24" ${S2} stroke-width="2.4"><path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 13v7h14v-7"/></svg>`,
  route:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3.5 3.5 10.6l7 2.3 2.3 7z"/></svg>',
  info:`<svg viewBox="0 0 24 24" ${S2} stroke-width="2.4"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.2"/></svg>`,
  img:`<svg viewBox="0 0 24 24" ${S2}><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="M20.5 15.5l-5-5-9.5 9"/></svg>`,
  check:`<svg viewBox="0 0 24 24" ${S2} stroke-width="3"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
  right:`<svg viewBox="0 0 24 24" ${S2} stroke-width="2.6"><path d="M9 5l7 7-7 7"/></svg>`,
  plus:`<svg viewBox="0 0 24 24" ${S2} stroke-width="2.6"><path d="M12 5v14M5 12h14"/></svg>`
};
const ARTIKEL = [
  {id:'k1',kat:'Kuliner',menit:2,judul:'Makanan manusia yang berbahaya buat kucing',ringkas:'Niatnya berbagi, tapi beberapa makanan dapur bisa bikin kucing sakit.',body:[['p','Kucing jalanan sering dikasih sisa makanan. Sebagian aman, tapi ada yang sebaiknya tidak pernah diberikan.'],['ul',['Bawang merah, bawang putih, dan bawang bombay, termasuk yang sudah dimasak atau jadi bumbu. Bawang bisa merusak sel darah merah kucing.','Cokelat, kopi, dan teh. Kandungan teobromin dan kafeinnya beracun untuk kucing.','Anggur dan kismis. Lebih baik dihindari sama sekali.','Tulang ayam atau ikan yang sudah matang, karena bisa pecah menjadi serpihan tajam.','Makanan yang sangat asin atau pedas, seperti ikan asin dan sambal.']],['tip','Kalau mau berbagi, pilih daging atau ikan rebus tanpa bumbu dan tanpa tulang.']]},
  {id:'k2',kat:'Kuliner',menit:2,judul:'Ikan saja cukup? Belum tentu',ringkas:'Kucing butuh gizi lengkap, bukan cuma ikan setiap hari.',body:[['p','Kucing adalah karnivora sejati. Tubuhnya butuh protein hewani dan zat seperti taurin yang tidak bisa dibuat sendiri dalam jumlah cukup.'],['p','Ikan boleh jadi selingan, tapi ikan mentah yang diberikan terus-menerus bisa mengurangi vitamin B1 (tiamin) di tubuh kucing. Makanan kucing komersial yang lengkap gizinya lebih aman sebagai menu utama.'],['tip','Ikan untuk kucing sebaiknya direbus dulu dan dibuang tulangnya.']]},
  {id:'k3',kat:'Kuliner',menit:1,judul:'Susu sapi bukan minuman kucing',ringkas:'Banyak kucing dewasa sulit mencerna laktosa dan malah diare.',body:[['p','Setelah disapih, banyak kucing kehilangan kemampuan mencerna laktosa, gula di susu sapi. Akibatnya perut kembung atau diare.'],['p','Yang paling dibutuhkan kucing jalanan justru air bersih, apalagi saat cuaca panas.'],['tip','Taruh semangkuk air bersih di dekat titik makan, dan ganti setiap hari.']]},
  {id:'s1',kat:'Kesehatan',menit:2,judul:'Tanda kucing perlu segera ke dokter hewan',ringkas:'Beberapa gejala tidak boleh ditunggu sampai besok.',body:[['p','Kucing pandai menyembunyikan rasa sakit. Segera cari dokter hewan kalau melihat tanda berikut:'],['ul',['Mengejan di pasir atau tanah tapi tidak keluar pipis, terutama pada kucing jantan. Ini bisa jadi sumbatan saluran kemih dan termasuk darurat.','Tidak mau makan sama sekali lebih dari sehari.','Muntah atau diare berulang kali dalam sehari.','Bernapas dengan mulut terbuka atau terengah-engah saat diam.','Lemas, terus bersembunyi, atau tidak bisa berdiri.']],['tip','Tandai kucingnya dengan kondisi "Perlu bantuan" supaya warga lain ikut memantau.']]},
  {id:'s2',kat:'Kesehatan',menit:2,judul:'Kenapa steril penting untuk kucing jalanan',ringkas:'Steril membantu populasi tetap terkendali dan kucing lebih sehat.',body:[['p','Program tangkap, steril, lepas kembali (TNR) menangkap kucing jalanan, mensterilkannya di dokter hewan, lalu melepasnya lagi di tempat asal.'],['p','Hasilnya, jumlah anak kucing yang lahir di jalan berkurang, perkelahian antar kucing jantan menurun, dan penyebaran penyakit ikut berkurang.'],['p','Kucing yang sudah disteril lewat program TNR biasanya ditandai dengan ujung telinga yang dipotong sedikit.'],['tip','Cari tahu komunitas pecinta kucing atau dokter hewan di kotamu yang punya program steril murah.']]},
  {id:'l1',kat:'Lifestyle',menit:2,judul:'Cara kenalan sama kucing liar',ringkas:'Pelan-pelan, biarkan kucing yang menentukan.',body:[['p','Kucing liar butuh waktu untuk percaya. Beberapa cara agar dia tidak takut:'],['ul',['Jongkok supaya tubuhmu terlihat lebih kecil.','Jangan dikejar. Biarkan kucing yang mendekat.','Ulurkan satu jari pelan-pelan untuk dia cium.','Kedipkan mata pelan ke arahnya. Bagi kucing, ini tanda ramah.','Perhatikan ekor dan telinga. Telinga rata ke belakang artinya dia sedang tidak nyaman.']],['tip','Kucing dengan sifat "Galak" atau "Pemalu" sebaiknya cukup diamati dari jauh.']]},
  {id:'l2',kat:'Lifestyle',menit:2,judul:'Kasih makan kucing jalanan yang bertanggung jawab',ringkas:'Supaya kucing kenyang dan tetangga tetap nyaman.',body:[['ul',['Pilih jadwal dan tempat yang tetap setiap hari.','Beri porsi secukupnya agar tidak banyak sisa.','Bersihkan sisa makanan dan wadah setelah kucing selesai makan.','Sediakan air bersih.','Pilih tempat yang tidak mengganggu jalan atau pintu rumah orang.']],['p','Kalau titik makannya kamu tandai di aplikasi dengan kondisi "Rutin difeed", feeder lain tahu kucing itu sudah ada yang mengurus.']]},
  {id:'h1',kat:'Hiburan',menit:1,judul:'Kenapa kucing suka banget sama kardus?',ringkas:'Bukan cuma lucu, ada alasannya.',body:[['p','Kotak memberi kucing tempat sembunyi yang terasa aman dan hangat. Dari dalam kotak dia bisa mengamati sekitar tanpa terlihat.'],['p','Sebuah penelitian di penampungan hewan di Belanda menemukan kucing yang diberi kotak beradaptasi lebih cepat dengan lingkungan baru dibanding yang tidak.'],['tip','Kardus bekas yang kering bisa jadi rumah darurat yang disukai kucing jalanan saat hujan.']]},
  {id:'h2',kat:'Hiburan',menit:1,judul:'Tidur 12 sampai 16 jam sehari itu normal',ringkas:'Kucing memang jago rebahan.',body:[['p','Kucing dewasa umumnya tidur 12 sampai 16 jam sehari. Anak kucing dan kucing tua bisa tidur lebih lama lagi.'],['p','Kucing paling aktif saat subuh dan senja. Itu sebabnya kamu lebih sering bertemu kucing jalanan di jam-jam tersebut.'],['tip','Mau menemukan kucing baru? Coba jalan-jalan pagi atau menjelang magrib.']]}
];
const DAILY = [
  'Kedipkan mata pelan ke arah kucing. Itu tanda ramah, siapa tahu dia membalas.',
  'Air bersih sama pentingnya dengan makanan, apalagi saat cuaca panas.',
  'Kucing jantan yang mengejan tanpa keluar pipis perlu ke dokter hewan secepatnya.',
  'Jangan beri makanan berbumbu bawang ke kucing, sekecil apa pun porsinya.',
  'Kucing jalanan yang ujung telinganya terpotong sedikit biasanya sudah disteril.',
  'Beri makan di tempat yang sama setiap hari supaya kucing dan feeder lain gampang menemukan.',
  'Kucing paling aktif saat subuh dan senja, waktu terbaik untuk mencari kucing baru.'
];
const SAMPLE_USERS = ['@nurul.tte','@fadli_mlk','@rara.kie','@ongen99','@sitikucing'];
const SAMPLE_LB = [['@nurul.tte',160],['@fadli_mlk',130],['@rara.kie',90],['@ongen99',60],['@sitikucing',40]];

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2,'0');
const fmt = t => { const d = new Date(t); return `${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()} ${pad(d.getHours())}.${pad(d.getMinutes())}`; };
const fmtDay = t => fmt(t).slice(0,10);
const rel = t => { const m = Math.round((Date.now()-t)/60000); if (m < 1) return 'baru saja'; if (m < 60) return m+' mnt lalu'; const h = Math.round(m/60); if (h < 24) return h+' jam lalu'; return Math.round(h/24)+' hari lalu'; };
const findKota = (code, frag) => (REG.r[code]||[]).find(n => n.includes(frag)) || (REG.r[code]||[])[0];
const warnaText = c => c.warna === 'Lain-lain' ? 'Lain-lain: ' + c.note : c.warna;
const LS = {
  get(k, d){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch(e){ return false; } }
};
function toast(msg){ const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2600); }
function km(a, b){ const R = 6371, r = x => x*Math.PI/180; const dLa = r(b.lat-a.lat), dLo = r(b.lng-a.lng); const h = Math.sin(dLa/2)**2 + Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(dLo/2)**2; return 2*R*Math.asin(Math.sqrt(h)); }
const ref = () => S.loc || TERNATE;
const dist = c => km(ref(), c);
const distLabel = k => k < 1 ? Math.max(1, Math.round(k*1000)) + ' m' : (k < 100 ? k.toFixed(1).replace('.', ',') : Math.round(k).toLocaleString('id-ID')) + ' km';
const gmaps = c => `https://www.google.com/maps/dir/?api=1&destination=${c.lat},${c.lng}`;
const handle = () => S.profile ? '@' + S.profile.u : null;
const who = r => r === '@anonim' ? 'Spotter anonim' : r;
const norm = s => (s||'').toLowerCase().replace(/[^a-z ]/g,' ').split(/\s+/).filter(w => w && !['provinsi','kabupaten','kab','kota','administrasi','daerah','khusus','ibukota','istimewa','dki','di'].includes(w)).join(' ');

const artCache = {};
function catArt(w){
  if (artCache[w]) return artCache[w];
  const f = FUR[w] || FUR['Lain-lain'];
  const line = ` stroke="#2A1E17" stroke-width="4" stroke-linejoin="round"`;
  let extra = '';
  if (w === 'Tabby') extra = `<g stroke="${f.d}" stroke-width="5" stroke-linecap="round" fill="none"><path d="M100 60v18M86 63l4 15M114 63l-4 15M48 108h14M48 122h14M138 108h14M138 122h14"/></g>`;
  if (w === 'Calico') extra = `<path d="M60 70c10-14 30-16 38-6 4 12-8 22-22 24-14 1-22-6-16-18z" fill="${f.d}"/><path d="M118 62c14-6 30 2 32 18-8 8-24 6-32-4z" fill="${f.d2}"/>`;
  if (w === 'Tortie') extra = `<path d="M58 76c10-8 26-6 30 4-2 12-20 16-30 8z" fill="${f.d}"/><path d="M120 120c10-6 24-2 26 8-6 10-22 10-26-8z" fill="${f.d}"/><path d="M108 60c6-2 14 0 16 6-4 6-12 6-16-6z" fill="${f.d}"/>`;
  if (w === 'Lain-lain') extra = `<path d="M70 150c10 8 50 8 60 0" stroke="${f.d}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="${f.bg}"/><g fill="#2A1E17" opacity=".08"><circle cx="30" cy="30" r="6"/><circle cx="170" cy="40" r="5"/><circle cx="20" cy="150" r="5"/><circle cx="180" cy="160" r="6"/></g><ellipse cx="100" cy="200" rx="74" ry="42" fill="${f.f}"${line}/><path d="M50 84 58 26 98 62z" fill="${f.f}"${line}/><path d="M150 84 142 26 102 62z" fill="${f.f}"${line}/><path d="M61 70 64 43 85 61z" fill="#F4A9A0"/><path d="M139 70 136 43 115 61z" fill="#F4A9A0"/><circle cx="100" cy="112" r="58" fill="${f.f}"${line}/>${extra}<ellipse cx="78" cy="110" rx="10" ry="12" fill="${f.eye}" stroke="#2A1E17" stroke-width="2.5"/><ellipse cx="122" cy="110" rx="10" ry="12" fill="${f.eye}" stroke="#2A1E17" stroke-width="2.5"/><ellipse cx="78" cy="111" rx="3.5" ry="8.5" fill="#1B1A1F"/><ellipse cx="122" cy="111" rx="3.5" ry="8.5" fill="#1B1A1F"/><circle cx="81" cy="105" r="2.5" fill="#fff"/><circle cx="125" cy="105" r="2.5" fill="#fff"/><path d="M93 128h14l-7 8z" fill="#E8837A" stroke="#2A1E17" stroke-width="2" stroke-linejoin="round"/><path d="M100 136c-2 6-10 8-14 4M100 136c2 6 10 8 14 4" stroke="#2A1E17" stroke-width="3" fill="none" stroke-linecap="round"/><g stroke="${w === 'Hitam' ? '#A9A3B0' : '#2A1E17'}" stroke-width="2.5" stroke-linecap="round" opacity=".55"><path d="M66 130 34 124M66 136 36 140M134 130l32-6M134 136l30 4"/></g></svg>`;
  return artCache[w] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
const photo = (c, i) => (c.fotos && c.fotos[i]) || catArt(c.warna);

/* ---------- state ---------- */
const KEY = 'miaw_everywhere_v1';
function seed(){
  const now = Date.now(), H = 36e5, D = 864e5;
  const mk = (o, ageD, seenH, moms) => Object.assign({fotos:[], note:'', favs:0, created: now - ageD*D, lastSeen: now - seenH*H, moments: (moms||[]).map((m,i) => ({id:o.id+'m'+i, user:m[0], text:m[1], foto:null, t: now - m[2]*H}))}, o);
  return { cats: [
    mk({id:'c1',nama:'Oyen Gamalama',warna:'Oren',kondisi:'Rutin difeed',sifat:['Minta makan','Clingy'],lat:0.7901,lng:127.3826,prov:'82',kota:'Kota Ternate',alamat:'Pasar Gamalama, Ternate Tengah',reporter:'@nurul.tte',favs:14}, 21, 2, [['@fadli_mlk','Udah dikasih makan pagi ini, lahap banget.',2],['@rara.kie','Nungguin di depan lapak ikan lagi.',26],['@nurul.tte','Pertama kali ketemu, langsung ndusel.',500]]),
    mk({id:'c2',nama:'Belang Benteng',warna:'Tabby',kondisi:'Liar',sifat:['Pemalu','Cuek'],lat:0.7934,lng:127.3814,prov:'82',kota:'Kota Ternate',alamat:'Benteng Oranje, Ternate Tengah',reporter:'@fadli_mlk',favs:9}, 12, 20, [['@ongen99','Kabur pas didekati, tapi sehat.',20]]),
    mk({id:'c3',nama:'Mochi',warna:'Putih',kondisi:'Sudah ada pemilik',sifat:['Clingy','Cerewet'],lat:0.7866,lng:127.3805,prov:'82',kota:'Kota Ternate',alamat:'Kel. Kalumpang, Ternate Tengah',reporter:'@rara.kie',favs:22}, 30, 5, [['@sitikucing','Kalungnya biru, ternyata punya warga sekitar.',5],['@rara.kie','Ngeong terus minta dielus.',50]]),
    mk({id:'c4',nama:'Tiga Warna',warna:'Calico',kondisi:'Perlu bantuan',sifat:['Pemalu'],lat:0.7836,lng:127.3842,prov:'82',kota:'Kota Ternate',alamat:'Pantai Falajawa, Ternate Tengah',reporter:'@ongen99',favs:17}, 3, 8, [['@ongen99','Kaki kiri belakang pincang. Ada yang bisa bantu bawa ke dokter?',8]]),
    mk({id:'c5',nama:'Kopi',warna:'Lain-lain',note:'Cokelat susu, ekor pendek',kondisi:'Liar',sifat:['Cuek','Galak'],lat:0.7979,lng:127.3830,prov:'82',kota:'Kota Ternate',alamat:'Dekat Kedaton Kesultanan, Ternate Utara',reporter:'@sitikucing',favs:6}, 9, 30, []),
    mk({id:'c6',nama:'Abu Bandara',warna:'Abu-abu',kondisi:'Rutin difeed',sifat:['Minta makan'],lat:0.8288,lng:127.3812,prov:'82',kota:'Kota Ternate',alamat:'Dekat Bandara Sultan Babullah',reporter:'@nurul.tte',favs:8}, 15, 12, [['@nurul.tte','Satpam bandara rutin kasih makan sore.',12]]),
    mk({id:'c7',nama:'Momo',warna:'Tortie',kondisi:'Rutin difeed',sifat:['Cerewet','Clingy'],lat:0.6905,lng:127.4050,prov:'82',kota:'Kota Tidore Kepulauan',alamat:'Tidore',reporter:'@rara.kie',favs:11}, 18, 40, []),
    mk({id:'c8',nama:'Hitam Sofifi',warna:'Hitam',kondisi:'Liar',sifat:['Pemalu'],lat:0.7385,lng:127.5715,prov:'82',kota:'Kota Tidore Kepulauan',alamat:'Sofifi, Oba Utara',reporter:'@fadli_mlk',favs:4}, 40, 200, []),
    mk({id:'c9',nama:'Bela',warna:'Oren',kondisi:'Rutin difeed',sifat:['Clingy'],lat:-6.2297,lng:106.8559,prov:'31',kota:findKota('31','Jakarta Selatan'),alamat:'Tebet',reporter:'@sitikucing',favs:3}, 25, 60, [])
  ], favs:[], profile:null, pending:null, points:[], gate:false, loc:null, locOk:false };
}
let S = LS.get(KEY, null);
if (!S || !Array.isArray(S.cats)) S = seed();
function save(){ if (!LS.set(KEY, S)) toast('Penyimpanan browser penuh, perubahan terakhir mungkin tidak tersimpan.'); }
const F = {q:'', prov:'', kota:'', warna:'', kondisi:'', sifat:'', sort:'dekat'};
let kat = 'Semua', afterLogin = null;

/* ---------- map ---------- */
const tiles = () => location.protocol === 'file:'
  ? L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {subdomains:'abcd', maxZoom:20, attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; CARTO'})
  : L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom:19, attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'});
const photoPin = c => L.divIcon({className:'', html:`<div class="pp"><div class="c"><img src="${photo(c,0)}" alt=""></div></div>`, iconSize:[46,54], iconAnchor:[23,54], popupAnchor:[0,-50]});
const dropPin = () => L.divIcon({className:'', html:`<div class="pp me"><div class="c">${IC.paw}</div></div>`, iconSize:[46,54], iconAnchor:[23,54]});
let map = null, mLayer = null, meMarker = null;
const TOUCH = matchMedia('(pointer: coarse)').matches;
const mapOpts = extra => Object.assign({scrollWheelZoom:false, dragging:!TOUCH, tap:false}, extra);
function gestureGuard(m){
  const box = m.getContainer(), wrap = box.parentElement;
  const hint = document.createElement('div'); hint.className = 'maphint'; hint.innerHTML = '<span></span>'; wrap.appendChild(hint);
  let h = 0;
  const show = msg => { hint.firstChild.textContent = msg; hint.classList.add('on'); clearTimeout(h); h = setTimeout(() => hint.classList.remove('on'), 1100); };
  box.addEventListener('wheel', e => {
    if (e.ctrlKey || e.metaKey){ e.preventDefault(); e.deltaY < 0 ? m.zoomIn() : m.zoomOut(); }
    else show(/Mac/.test(navigator.platform) ? 'Tahan ⌘ sambil scroll untuk zoom peta' : 'Tahan Ctrl sambil scroll untuk zoom peta');
  }, {passive:false});
  if (TOUCH) box.addEventListener('touchmove', e => { if (e.touches.length === 1) show('Pakai dua jari untuk menggeser peta'); }, {passive:true});
}
function initMap(){
  if (!window.L){ $('#map').innerHTML = '<p class="empty">Peta tidak bisa dimuat. Cek koneksi internet.</p>'; return; }
  map = L.map('map', mapOpts({zoomControl:false})).setView([ref().lat, ref().lng], 14);
  L.control.zoom({position:'bottomright'}).addTo(map);
  gestureGuard(map);
  tiles().addTo(map);
  mLayer = L.layerGroup().addTo(map);
  map.on('popupopen', e => { const b = e.popup.getElement().querySelector('[data-act="open"]'); if (b) b.addEventListener('click', () => openCat(b.dataset.id)); });
  drawMe();
}
function drawMe(){
  $('#locline').textContent = S.loc ? 'Jarak dihitung dari lokasimu' : 'Jarak dari pusat Kota Ternate';
  if (!map) return;
  if (meMarker) meMarker.remove();
  meMarker = S.loc ? L.circleMarker([S.loc.lat, S.loc.lng], {radius:8, color:'#fff', weight:3, fillColor:'#3D7BE0', fillOpacity:1}).addTo(map).bindTooltip('Kamu di sini') : null;
}
function drawMarkers(list){
  if (!map) return;
  mLayer.clearLayers();
  list.forEach(c => {
    L.marker([c.lat, c.lng], {icon: photoPin(c), title: c.nama})
      .bindPopup(`<div class="pop"><img src="${photo(c,0)}" alt=""><div><b>${esc(c.nama)}</b><span>${esc(warnaText(c))}</span><br><button data-act="open" data-id="${c.id}">Lihat</button></div></div>`)
      .addTo(mLayer);
  });
}

/* ---------- list & filters ---------- */
function filtered(){
  const q = F.q.trim().toLowerCase();
  const list = S.cats.filter(c => (!q || c.nama.toLowerCase().includes(q) || (c.alamat||'').toLowerCase().includes(q))
    && (!F.prov || c.prov === F.prov) && (!F.kota || c.kota === F.kota)
    && (!F.warna || c.warna === F.warna) && (!F.kondisi || c.kondisi === F.kondisi)
    && (!F.sifat || c.sifat.includes(F.sifat)));
  const by = {dekat:(a,b) => dist(a)-dist(b), baru:(a,b) => b.lastSeen-a.lastSeen, populer:(a,b) => b.favs-a.favs, sering:(a,b) => b.moments.length-a.moments.length};
  return list.sort(by[F.sort]);
}
function card(c){
  return `<article class="cc" data-act="open" data-id="${c.id}">
    <div class="ph"><img src="${photo(c,0)}" alt="" loading="lazy"><span class="km">${distLabel(dist(c))}</span><span class="kd" style="background:${KCOL[c.kondisi]}">${esc(c.kondisi)}</span></div>
    <div class="bd"><h4>${esc(c.nama)}</h4>
      <span class="ln">${esc(warnaText(c))}</span>
      <span class="ln">${esc(c.sifat.join(', '))}</span>
      <div class="ft"><span>${rel(c.lastSeen)}</span><a class="rt" href="${gmaps(c)}" target="_blank" rel="noopener" aria-label="Rute ke ${esc(c.nama)}">${IC.route}</a></div></div>
  </article>`;
}
function wilLabel(){ return F.kota ? F.kota : F.prov ? PROV[F.prov] : 'Semua wilayah'; }
function renderChips(){
  const ch = [['wil', wilLabel(), !!(F.prov||F.kota)], ['warna', F.warna || 'Warna', !!F.warna], ['kondisi', F.kondisi || 'Kondisi', !!F.kondisi], ['sifat', F.sifat || 'Sifat', !!F.sifat], ['urut', 'Urutkan', F.sort !== 'dekat']];
  $('#chips').innerHTML = ch.map(([k, l, on]) => `<button class="chip ${on?'on':''}" data-act="filter" data-k="${k}">${k==='wil'?IC.map:''}${esc(l)}${IC.down}</button>`).join('');
}
function renderList(fit){
  const list = filtered();
  renderChips();
  $('#cnt').textContent = list.length + ' kucing di peta';
  $('#sortlbl').textContent = SORTS[F.sort];
  $('#list').innerHTML = list.length ? list.map(card).join('') : `<div class="empty" style="grid-column:1/-1"><b>Belum ada kucing di sini</b>Coba ubah filter, atau jadi yang pertama menandai kucing di wilayah ini.<br><button class="btn sm white" data-act="reset-filter" style="margin-top:14px">Hapus semua filter</button></div>`;
  drawMarkers(list);
  if (fit && map && list.length) map.fitBounds(L.latLngBounds(list.map(c => [c.lat, c.lng])).pad(0.25), {maxZoom:15});
}

/* ---------- sheets ---------- */
function openSheet(html){ $('#sheet-in').innerHTML = html; $('#sheet').classList.add('on'); }
function closeSheet(){ $('#sheet').classList.remove('on'); }
function provOptions(sel, withAll){
  const counts = {}; S.cats.forEach(c => counts[c.prov] = (counts[c.prov]||0) + 1);
  return (withAll ? `<option value="">Semua provinsi</option>` : `<option value="">Pilih provinsi</option>`) + REG.p.map(([c, n]) => `<option value="${c}" ${c===sel?'selected':''}>${esc(n)}${withAll && counts[c] ? ' ('+counts[c]+')' : ''}</option>`).join('');
}
function kotaOptions(code, sel, withAll){
  if (!code) return `<option value="">${withAll ? 'Semua kota/kab.' : 'Kota/kab.'}</option>`;
  return `<option value="">${withAll ? 'Semua kota/kab.' : 'Pilih kota/kab.'}</option>` + (REG.r[code]||[]).map(n => `<option ${n===sel?'selected':''}>${esc(n)}</option>`).join('');
}
function filterSheet(k){
  if (k === 'wil'){
    openSheet(`<h3>Wilayah</h3><div style="display:grid;gap:10px"><select class="inp" id="f-prov" aria-label="Provinsi">${provOptions(F.prov, true)}</select><select class="inp" id="f-kota" aria-label="Kota atau kabupaten">${kotaOptions(F.prov, F.kota, true)}</select></div>
      <div class="acts"><button class="btn white" data-act="wil-reset">Reset</button><button class="btn" data-act="wil-apply">Terapkan</button></div>`);
    return;
  }
  const src = {warna:WARNA, kondisi:KONDISI, sifat:SIFAT}[k];
  const title = {warna:'Warna', kondisi:'Kondisi', sifat:'Sifat', urut:'Urutkan'}[k];
  const items = k === 'urut' ? Object.entries(SORTS) : [['', 'Semua'], ...src.map(v => [v, v])];
  const cur = k === 'urut' ? F.sort : F[k];
  openSheet(`<h3>${title}</h3>` + items.map(([v, l]) => `<button class="list-opt" data-act="pick" data-k="${k}" data-v="${esc(v)}"><span>${k==='warna'&&v?`<i class="sw" style="background:${FUR[v].sw}"></i>`:''}${esc(l)}</span>${v===cur?IC.check:''}</button>`).join(''));
}
function googleBtn(label){ return `<button class="btn gbtn" data-act="google"><span class="g">G</span>${label || 'Masuk dengan Google'}</button>`; }
function loginSheet(why, next){
  afterLogin = next || null;
  openSheet(`<h3>Masuk dulu, yuk</h3><p>${esc(why)}</p>${googleBtn()}<p class="hint" style="text-align:center">Dengan masuk, kamu setuju dengan <button class="lnk" data-act="doc" data-d="privasi">Kebijakan Privasi</button>. Versi uji: login Google masih disimulasikan.</p>`);
}

/* ---------- views & history ---------- */
const stack = [];
function openView(id, replace){
  const el = $('#v-'+id);
  el.classList.add('on'); el.scrollTop = 0;
  document.body.classList.add('lock');
  if (replace && stack.length){ const prev = stack.pop(); if (prev !== id) $('#v-'+prev).classList.remove('on'); stack.push(id); history.replaceState({v:id}, ''); }
  else { stack.push(id); history.pushState({v:id}, ''); }
}
function closeTop(){
  const id = stack.pop(); if (id) $('#v-'+id).classList.remove('on');
  if (!stack.length) document.body.classList.remove('lock');
}
addEventListener('popstate', () => { if ($('#sheet').classList.contains('on')) closeSheet(); if (stack.length) closeTop(); });

/* ---------- detail ---------- */
let mPhoto = null;
function moment(m){
  return `<div class="mo"><header><span class="av">${esc(m.user.replace('@','').charAt(0))}</span><span><b>${esc(m.user)}</b> · ${rel(m.t)}</span></header>${m.text?`<p>${esc(m.text)}</p>`:''}${m.foto?`<img src="${m.foto}" alt="Foto momen">`:''}</div>`;
}
function renderDetail(c){
  const liked = S.favs.includes(c.id), n = Math.max(1, c.fotos.length), recent = Date.now() - c.lastSeen < 7*864e5;
  const mine = c.reporter === handle();
  $('#v-detail .vin').innerHTML = `
    <div class="hero"><div class="slides" id="slides">${Array.from({length:n}, (_, i) => `<img src="${photo(c,i)}" alt="Foto ${esc(c.nama)} ${i+1}">`).join('')}</div>
      <button class="hbtn l" data-act="back" aria-label="Kembali">${IC.back}</button>
      <button class="hbtn r" data-act="share" data-id="${c.id}" aria-label="Bagikan">${IC.share}</button>
      ${n > 1 ? `<div class="dots" id="dots">${Array.from({length:n}, (_, i) => `<i class="${i?'':'on'}"></i>`).join('')}</div>` : ''}</div>
    <div class="idcard">
      <div class="idtop"><div><h2>${esc(c.nama)}</h2><span class="stamp" style="background:${KCOL[c.kondisi]}">${esc(c.kondisi)}</span>
        <div class="seenl"><span class="dot ${recent?'':'old'}"></span>${recent ? 'Masih di sekitar' : 'Lama tak terlihat'} · terlihat ${rel(c.lastSeen)}</div></div>
        <button class="likebtn ${liked?'on':''}" data-act="like" data-id="${c.id}" aria-pressed="${liked}" aria-label="Suka">${IC.heart}<span>${c.favs}</span></button></div>
      <dl class="rows">
        <div><dt>Warna</dt><dd>${esc(warnaText(c))}</dd></div>
        <div><dt>Sifat</dt><dd class="tags">${c.sifat.map(s => `<span class="tag">${esc(s)}</span>`).join('')}</dd></div>
        <div><dt>Wilayah</dt><dd>${esc(c.kota)}, ${esc(PROV[c.prov]||'')}</dd></div>
        ${c.alamat ? `<div><dt>Patokan</dt><dd>${esc(c.alamat)}</dd></div>` : ''}
        <div><dt>Ditemukan</dt><dd><b>${esc(who(c.reporter))}</b>${mine ? ' (kamu)' : ''} · ${fmtDay(c.created)}</dd></div>
        <div><dt>Terakhir</dt><dd>${fmt(c.lastSeen)}</dd></div>
      </dl>
      <div class="acts2"><a class="btn sm teal" href="${gmaps(c)}" target="_blank" rel="noopener">${IC.route}Rute</a><button class="btn sm white" data-act="share" data-id="${c.id}">${IC.share}Bagikan</button></div>
      ${mine ? `<button class="linkbtn" data-act="cat-del" data-id="${c.id}" style="display:block;margin:8px auto 0">Hapus laporan ini</button>` : ''}
    </div>
    <div class="compose"><h3>Ketemu ${esc(c.nama)}?</h3>
      <div class="crow"><label class="attach" aria-label="Lampirkan foto">${IC.img}<input type="file" accept="image/*" id="m-file" hidden></label><input type="text" id="m-text" maxlength="185" placeholder="Ceritakan momenmu…" aria-label="Tulis momen"><button class="btn sm" data-act="moment" data-id="${c.id}">Kirim</button></div>
      <div id="m-prev"></div>
      <p class="hint">+${POIN.momen} poin setiap berbagi momen. Momen dan fotonya bisa dilihat semua orang.</p></div>
    <h3 class="sec">Momen bersama · ${c.moments.length}</h3>
    ${c.moments.length ? c.moments.map(moment).join('') : '<p class="empty" style="padding:6px 16px">Belum ada momen. Jadi yang pertama!</p>'}`;
  const sl = $('#slides'), dots = $('#dots');
  if (dots) sl.addEventListener('scroll', () => { const i = Math.round(sl.scrollLeft / sl.clientWidth); [...dots.children].forEach((d, j) => d.classList.toggle('on', i === j)); }, {passive:true});
}
function openCat(id, replace){
  const c = S.cats.find(x => x.id === id); if (!c) return;
  mPhoto = null; closeSheet(); if (map) map.closePopup();
  renderDetail(c); openView('detail', replace);
}

/* ---------- images ---------- */
function compress(file, max){
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => { const s = Math.min(1, max / Math.max(img.width, img.height)); const cv = document.createElement('canvas'); cv.width = Math.round(img.width*s); cv.height = Math.round(img.height*s); cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url); res(cv.toDataURL('image/jpeg', 0.78)); };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('bad image')); };
    img.src = url;
  });
}

/* ---------- report form ---------- */
let R = null, rMap = null, rPin = null, geoTimer = null, geoSeq = 0;
function opts(el, list, sel, multi){
  el.innerHTML = list.map(v => `<button type="button" class="opt ${(multi ? sel.includes(v) : sel === v) ? 'on' : ''}" data-act="r-opt" data-f="${el.id}" data-v="${esc(v)}" aria-pressed="${multi ? sel.includes(v) : sel === v}">${el.id==='r-warna'?`<i class="sw" style="background:${FUR[v].sw}"></i>`:''}${esc(v)}</button>`).join('');
}
function renderShots(){
  const cells = R.fotos.map((f, i) => `<div class="shot filled"><img src="${f}" alt="Foto ${i+1}"><button type="button" class="x" data-act="r-rm" data-i="${i}" aria-label="Hapus foto ${i+1}">${IC.close}</button></div>`);
  if (R.fotos.length < 3) cells.push(`<button type="button" class="shot" data-act="r-add">${R.fotos.length ? IC.plus : IC.cam}${R.fotos.length ? 'Tambah' : 'Ambil foto'}</button>`);
  while (cells.length < 3) cells.push(`<div class="shot blank"></div>`);
  $('#r-shots').innerHTML = cells.join('');
}
function renderRegionSel(){ $('#r-prov').innerHTML = provOptions(R.prov, false); $('#r-kota').innerHTML = kotaOptions(R.prov, R.kota, false); }
function missing(){
  const m = [];
  if (!R.fotos.length) m.push('foto');
  if (!R.prov || !R.kota) m.push('wilayah');
  if (!R.nama.trim()) m.push('nama');
  if (!R.warna) m.push('warna');
  if (R.warna === 'Lain-lain' && !R.note.trim()) m.push('keterangan warna');
  if (!R.kondisi) m.push('kondisi');
  if (!R.sifat.length) m.push('sifat');
  return m;
}
function checkReady(){
  const m = missing();
  $('#r-submit').disabled = m.length > 0;
  $('#r-missing').textContent = m.length ? 'Lengkapi dulu: ' + m.join(', ') + '.' : `Siap! Kucing ini masuk ke Koleksi-mu dan kamu dapat +${POIN.spot} poin.`;
}
function setPin(lat, lng, label){
  R.lat = lat; R.lng = lng;
  if (rPin) rPin.setLatLng([lat, lng]);
  if (label) $('#r-acc').textContent = label;
  clearTimeout(geoTimer); geoTimer = setTimeout(() => detectRegion(lat, lng), 500);
}
async function detectRegion(lat, lng){
  const seq = ++geoSeq, st = $('#r-wstat');
  st.className = 'status'; st.textContent = 'Mendeteksi wilayah…';
  try {
    const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 7000);
    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=16&addressdetails=1&accept-language=id`, {signal: ctl.signal});
    clearTimeout(to);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json(); if (seq !== geoSeq) return;
    const a = j.address || {};
    const p = REG.p.find(([, n]) => norm(n) === norm(a.state)) || REG.p.find(([, n]) => a.state && (norm(a.state).includes(norm(n)) || norm(n).includes(norm(a.state))));
    let kota = '';
    if (p){
      const list = REG.r[p[0]] || [];
      for (const key of ['city','county','municipality','town','state_district']){
        const v = a[key]; if (!v) continue;
        const hits = list.filter(n => norm(n) === norm(v)); if (!hits.length) continue;
        const wantKota = /^kota/i.test(v) || (key === 'city' && !/^kab/i.test(v));
        kota = hits.find(n => wantKota ? n.startsWith('Kota') : n.startsWith('Kab.')) || hits[0]; break;
      }
    }
    if (!p) throw new Error('luar Indonesia');
    R.prov = p[0]; R.kota = kota; renderRegionSel();
    if (!$('#r-alamat').dataset.touched){ const bits = [a.road, a.suburb || a.village || a.neighbourhood || a.city_district].filter(Boolean); $('#r-alamat').value = R.alamat = bits.join(', ').slice(0, 60); }
    st.className = 'status ' + (kota ? 'ok' : 'warn');
    st.textContent = kota ? 'Terdeteksi otomatis dari posisi pin. Ubah kalau kurang pas.' : 'Provinsi terdeteksi. Pilih kota/kabupaten secara manual.';
  } catch(e){
    if (seq !== geoSeq) return;
    st.className = 'status warn'; st.textContent = 'Wilayah tidak bisa dideteksi otomatis. Pilih secara manual.';
  }
  checkReady();
}
function openReport(){
  const start = ref();
  R = {fotos:[], lat:start.lat, lng:start.lng, prov:'', kota:'', alamat:'', nama:'', warna:'', note:'', kondisi:'', sifat:[]};
  $('#r-form').reset(); delete $('#r-alamat').dataset.touched;
  $('#r-ncount').textContent = '0/20'; $('#r-notecount').textContent = '0/30'; $('#r-notewrap').hidden = true;
  opts($('#r-warna'), WARNA, '', false); opts($('#r-kondisi'), KONDISI, '', false); opts($('#r-sifat'), SIFAT, [], true);
  renderShots(); renderRegionSel(); checkReady();
  openView('report');
  setTimeout(() => {
    if (!window.L) return;
    if (!rMap){
      rMap = L.map('r-map', mapOpts({zoomControl:true})).setView([start.lat, start.lng], 16);
      gestureGuard(rMap);
      tiles().addTo(rMap);
      rPin = L.marker([start.lat, start.lng], {draggable:true, icon:dropPin()}).addTo(rMap);
      rPin.on('dragend', () => { const p = rPin.getLatLng(); setPin(p.lat, p.lng, 'Pin dipindah manual'); });
      rMap.on('click', e => setPin(e.latlng.lat, e.latlng.lng, 'Pin dipindah manual'));
    } else { rMap.invalidateSize(); rMap.setView([start.lat, start.lng], 16); }
    setPin(start.lat, start.lng, S.loc ? 'Pin di lokasimu saat ini' : 'Pin di pusat Kota Ternate');
  }, 60);
}
function submitReport(){
  if (missing().length || !S.profile) return;
  const now = Date.now(), id = 'c' + now.toString(36);
  const cat = {id, nama:R.nama.trim(), warna:R.warna, note:R.warna === 'Lain-lain' ? R.note.trim() : '', kondisi:R.kondisi, sifat:SIFAT.filter(s => R.sifat.includes(s)), lat:R.lat, lng:R.lng, prov:R.prov, kota:R.kota, alamat:$('#r-alamat').value.trim(), reporter:handle(), favs:0, fotos:R.fotos.slice(), created:now, lastSeen:now, moments:[]};
  S.cats.unshift(cat);
  S.points.push({u:S.profile.u, n:POIN.spot, t:now, cat:id, kind:'spot'});
  save(); renderList(false); refreshScreen();
  if (map) map.setView([cat.lat, cat.lng], 16);
  openCat(id, true);
  toast(`${cat.nama} masuk Koleksi! +${POIN.spot} poin`);
}

/* ---------- koleksi, miawfact, profile ---------- */
function renderKoleksi(){
  const el = $('#koleksi');
  if (!S.profile){
    el.innerHTML = `<div class="pcard first"><h3>Mulai koleksimu</h3><p>Setiap kucing yang kamu temukan dan tandai akan tersimpan di sini seperti album stiker.</p>${googleBtn()}</div>`;
    return;
  }
  const mine = S.cats.filter(c => c.reporter === handle()).sort((a, b) => b.created - a.created);
  const got = new Set(mine.map(c => c.warna));
  el.innerHTML = `<div class="kstat"><div class="big"><b>${mine.length}</b><span>kucing ditemukan</span></div>
      <p class="sub" style="margin-top:8px">Warna terkumpul: <b>${got.size}/${WARNA.length}</b></p>
      <div class="swatches">${WARNA.map(w => `<div class="swatch ${got.has(w)?'got':''}"><i style="${got.has(w)?`background:${FUR[w].sw}`:''}"></i>${w}</div>`).join('')}</div></div>
    <div class="sechead" style="margin-top:22px"><h3>Album</h3><span>+${POIN.spot} poin per kucing</span></div>
    ${mine.length ? `<div class="album">${mine.map((c, i) => `<div class="stk" data-act="open" data-id="${c.id}" style="--r:${[-1.6,1.3,-0.8,1.8][i%4]}deg"><img src="${photo(c,0)}" alt=""><b>${esc(c.nama)}</b><span>${fmtDay(c.created)} · ${esc(c.kota.replace(/^Kota |^Kab\. /,''))}</span></div>`).join('')}</div>`
      : `<div class="empty"><b>Albummu masih kosong</b>Ketemu kucing di jalan? Ketuk tombol kamera untuk menandainya.<br><button class="btn" data-act="report" style="margin-top:14px">${IC.cam}Tandai kucing pertama</button></div>`}`;
}
function renderFact(){
  const day = Math.floor((Date.now() - new Date().getTimezoneOffset()*6e4) / 864e5);
  $('#daily').textContent = DAILY[day % DAILY.length];
  $('#katchips').innerHTML = ['Semua', ...KATEGORI].map(k => `<button class="chip ${k===kat?'on':''}" data-act="kat" data-k="${k}">${k}</button>`).join('');
  const list = ARTIKEL.filter(a => kat === 'Semua' || a.kat === kat);
  $('#arts').innerHTML = list.length ? list.map(a => `<button class="art" data-act="read" data-id="${a.id}"><span class="tag" style="background:${KATCOL[a.kat]}">${a.kat}</span><h3>${esc(a.judul)}</h3><p>${esc(a.ringkas)} · ${a.menit} mnt baca</p></button>`).join('')
    : `<div class="empty"><b>Belum ada berita</b>Berita seputar kucing dan komunitas akan muncul di sini setelah admin menambahkannya.</div>`;
}
function openArticle(id){
  const a = ARTIKEL.find(x => x.id === id); if (!a) return;
  const body = a.body.map(([t, v]) => t === 'p' ? `<p>${esc(v)}</p>` : t === 'ul' ? `<ul>${v.map(li => `<li>${esc(li)}</li>`).join('')}</ul>` : `<p class="tip">${esc(v)}</p>`).join('');
  $('#v-reader .vin').innerHTML = `<div class="vhead" style="background:var(--yel)"><button class="ibtn" data-act="back" aria-label="Kembali">${IC.back}</button><h2>Miawfact</h2></div><article class="reader"><span class="tag" style="background:${KATCOL[a.kat]}">${a.kat}</span><h1>${esc(a.judul)}</h1><span class="mins">${a.menit} menit baca</span>${body}</article>`;
  openView('reader');
}
function weekStart(){ const d = new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate() - (d.getDay()+6)%7); return d.getTime(); }
const legend = () => `<div class="pcard"><h3>Cara dapat poin</h3><div class="legend"><div>Menandai kucing baru <b>+${POIN.spot}</b></div><div>Berbagi momen <b>+${POIN.momen}</b></div></div></div>`;
function renderProfil(){
  const el = $('#profil');
  if (S.pending){
    const g = S.pending, sug = (g.name||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,12);
    $('#profsub').textContent = 'Satu langkah lagi.';
    el.innerHTML = `<form class="pcard first" id="p-form" novalidate>
        <div class="prow"><div class="bigav">${esc((g.name||'?').charAt(0))}</div><div><h3>${esc(g.name)}</h3><p class="sub">${esc(g.email)}</p></div></div>
        <div class="fld"><div class="lbl"><span>Username <em>*</em></span><small>Tidak bisa diganti nanti</small></div><input class="inp" id="p-user" maxlength="15" value="${esc(sug)}" autocomplete="off" autocapitalize="none" placeholder="mis. kucingternate"></div>
        <div class="fld"><div class="lbl"><span>Domisili <em>*</em></span></div><div style="display:grid;gap:8px"><select class="inp" id="p-prov" aria-label="Provinsi">${provOptions('82', false)}</select><select class="inp" id="p-kota" aria-label="Kota atau kabupaten">${kotaOptions('82', 'Kota Ternate', false)}</select></div></div>
        <label class="check"><input type="checkbox" id="p-ok"><span>Saya setuju dengan <button type="button" class="lnk" data-act="doc" data-d="privasi">Kebijakan Privasi</button>.</span></label>
        <p class="status warn" id="p-err" style="margin-top:12px"></p>
        <button class="btn wide" type="submit">Simpan profil</button>
        <button class="linkbtn" type="button" data-act="cancel-login" style="display:block;margin:6px auto 0">Batal</button>
      </form>`;
    return;
  }
  if (!S.profile){
    $('#profsub').textContent = 'Kumpulkan poin dan masuk papan peringkat.';
    el.innerHTML = `<div class="pcard first"><h3>Gabung jadi spotter</h3><p>Masuk dengan akun Google untuk menandai kucing, berbagi momen, dan mengumpulkan koleksi. Tidak perlu bikin password.</p>${googleBtn()}<p class="hint" style="text-align:center">Dengan masuk, kamu setuju dengan <button class="lnk" data-act="doc" data-d="privasi">Kebijakan Privasi</button>. Versi uji: login Google masih disimulasikan dan data hanya tersimpan di browser ini.</p></div>${legend()}
      <div class="foot"><button class="linkbtn" data-act="doc" data-d="privasi">Kebijakan Privasi</button>·<button class="linkbtn" data-act="doc" data-d="hapus">Hapus akun</button></div>`;
    return;
  }
  const u = S.profile.u, h = '@' + u, ws = weekStart();
  $('#profsub').textContent = 'Halo, ' + (S.profile.name || h) + '!';
  const total = S.points.filter(p => p.u === u).reduce((s, p) => s + p.n, 0);
  const week = S.points.filter(p => p.u === u && p.t >= ws).reduce((s, p) => s + p.n, 0);
  const spots = S.cats.filter(c => c.reporter === h).length;
  const moms = S.cats.reduce((s, c) => s + c.moments.filter(m => m.user === h).length, 0);
  const lb = [...SAMPLE_LB, [h, week]].sort((a, b) => b[1] - a[1]);
  const myRank = lb.findIndex(r => r[0] === h);
  const shown = lb.slice(0, 5).map((r, i) => [r, i]); if (myRank >= 5) shown.push([lb[myRank], myRank]);
  el.innerHTML = `<div class="pcard first"><div class="prow"><div class="bigav">${esc(u.charAt(0))}</div><div><h3>${esc(h)}</h3><p class="sub">${esc(S.profile.kota)}, ${esc(PROV[S.profile.prov]||'')}</p><p class="sub">Bergabung ${fmtDay(S.profile.joined)} · Google</p></div></div>
      <div class="stats"><div><b>${total}</b><span>Poin</span></div><div><b>${spots}</b><span>Koleksi</span></div><div><b>${moms}</b><span>Momen</span></div></div></div>
    <div class="pcard"><h3>Kontributor teratas minggu ini</h3><p class="sub">Poin dihitung sejak Senin. Nama lain di sini data contoh.</p>
      <ol class="lb">${shown.map(([r, i]) => `<li><span class="rk">${i+1}</span><span class="u ${r[0]===h?'me':''}">${esc(r[0])}${r[0]===h?' (kamu)':''}</span><span class="pt">${r[1]} poin</span></li>`).join('')}</ol></div>
    ${legend()}
    <div class="pcard"><h3>Data &amp; privasi</h3><div class="plinks"><button class="plink" data-act="doc" data-d="privasi">Kebijakan Privasi${IC.right}</button><button class="plink" data-act="export">Unduh salinan dataku${IC.right}</button></div>
      <button class="btn danger wide" data-act="del-start" style="margin-top:14px">Hapus akun permanen</button></div>
    <div class="foot"><button class="linkbtn" data-act="logout">Keluar</button>·<button class="linkbtn" data-act="reset-data">Reset data contoh</button></div>`;
}
function refreshScreen(){ const s = $('.app').dataset.s; if (s === 'profil') renderProfil(); if (s === 'koleksi') renderKoleksi(); }
function confirmSheet(title, text, act, label){
  openSheet(`<h3>${title}</h3><p>${text}</p><div class="acts"><button class="btn white" data-act="sheet-close">Batal</button><button class="btn" data-act="${act}">${label}</button></div>`);
}

/* ---------- privacy pages (config: fill CONTACT_EMAIL before launch) ---------- */
const OPERATOR = 'Miaw Everywhere';
const CONTACT_EMAIL = 'iniemailku627@gmail.com';
const POLICY_DATE = '20 November 2026';
const emailHtml = () => CONTACT_EMAIL ? `<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>` : `<span class="todo">email kontak belum diisi</span>`;
const docHead = (title, color) => `<div class="vhead" style="background:${color}"><button class="ibtn" data-act="back" aria-label="Kembali">${IC.back}</button><h2>${title}</h2></div>`;
function privasiHtml(){
  return docHead('Kebijakan Privasi', 'var(--pink)') + `<article class="doc">
<h1>Kebijakan Privasi</h1>
<p class="meta">Berlaku sejak ${POLICY_DATE}. Pengelola: ${OPERATOR}.</p>
<p>Miaw Everywhere adalah peta komunitas untuk menandai kucing jalanan dan membantu kucing yang butuh pertolongan. Halaman ini menjelaskan data apa yang kami simpan, untuk apa, siapa yang bisa melihatnya, dan cara menghapusnya. Kebijakan ini mengacu pada Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP).</p>
<div class="sum"><p><b>Ringkasnya:</b> kami menyimpan email dari akun Google-mu untuk login, username dan domisili untuk profilmu, serta foto, titik lokasi kucing, dan momen yang kamu kirim. Lokasi HP-mu hanya dipakai di perangkatmu untuk menghitung jarak dan tidak dikirim ke server kami. Kami tidak menjual data, tidak memasang iklan, tidak memakai pelacak iklan, dan tidak memakai fotomu untuk melatih AI.</p></div>

<h2>Data yang kami simpan</h2>
<div class="dtable">
<div><b>Dari akun Google</b><span>Nama dan alamat email, untuk login. Kami tidak pernah menerima password Google-mu, dan email tidak ditampilkan ke siapa pun.</span></div>
<div><b>Profil</b><span>Username, provinsi dan kota domisili, serta tanggal bergabung.</span></div>
<div><b>Laporan kucing</b><span>1–3 foto, nama kucing, warna, kondisi, sifat, titik lokasi kucing, wilayah, dan patokan.</span></div>
<div><b>Momen</b><span>Teks dan foto yang kamu bagikan di halaman kucing.</span></div>
<div><b>Aktivitas</b><span>Kucing yang kamu sukai dan poin yang kamu kumpulkan.</span></div>
<div><b>Data teknis</b><span>Alamat IP, jenis browser, dan waktu akses yang tercatat otomatis di log penyedia server, untuk keamanan dan memperbaiki gangguan.</span></div>
</div>

<h2>Lokasimu</h2>
<p>Kalau kamu mengizinkan lokasi, posisi HP-mu dipakai di perangkatmu sendiri untuk menghitung jarak ke tiap kucing dan menaruh pin awal di form laporan. Posisi itu tidak dikirim ke server kami dan tidak terlihat oleh pengguna lain.</p>
<p>Yang kami simpan hanyalah titik lokasi kucing yang kamu kirim di laporan. Titik itu bisa kamu geser sebelum mengirim.</p>

<h2>Yang bisa dilihat pengguna lain</h2>
<ul><li>Username-mu dan poinmu di papan peringkat.</li><li>Kucing yang kamu tandai, termasuk foto, titik lokasi, dan patokannya.</li><li>Momen yang kamu bagikan.</li></ul>
<p>Email, nama dari Google, domisili, dan lokasi HP-mu tidak pernah ditampilkan.</p>
<div class="warnbox">Titik lokasi kucing terlihat oleh semua orang. Taruh pin di jalan atau tempat umum terdekat, bukan di dalam rumahmu atau rumah orang lain. Hindari memotret wajah orang, pelat nomor, atau nomor rumah.</div>

<h2>Foto</h2>
<p>Foto diperkecil di HP-mu sebelum dikirim. Proses ini juga membuang metadata di dalam file foto, termasuk lokasi GPS yang biasanya disimpan kamera.</p>

<h2>Untuk apa datamu dipakai</h2>
<ul><li>Membuat dan mengamankan akunmu.</li><li>Menampilkan peta kucing, Koleksi, dan momen.</li><li>Menghitung poin dan papan peringkat.</li><li>Menghapus konten yang melanggar aturan, misalnya spam atau foto yang memperlihatkan data pribadi orang lain.</li></ul>
<p>Dasar pemrosesannya adalah persetujuan yang kamu berikan saat mendaftar. Kamu bisa menarik persetujuan itu kapan saja dengan menghapus akun.</p>

<h2>Penyimpanan di browser</h2>
<p>Miaw Everywhere menyimpan sesi login, pilihan izin lokasi, dan pengaturan tampilan di penyimpanan browser (localStorage). Kami tidak memakai cookie iklan atau pelacak.</p>

<h2>Berapa lama disimpan</h2>
<p>Data akun disimpan selama akunmu aktif. Saat akun dihapus, data pribadimu langsung dihapus atau dianonimkan seperti dijelaskan di halaman <button class="lnk" data-act="doc" data-d="hapus">Hapus akun</button>. Log teknis dihapus otomatis oleh penyedia server, paling lama 30 hari.</p>

<h2>Keamanan</h2>
<p>Semua koneksi memakai HTTPS, dan akses database dibatasi sehingga tiap pengguna hanya bisa mengubah datanya sendiri. Kalau terjadi kebocoran data, kami memberi tahu pengguna yang terdampak paling lambat 3 × 24 jam.</p>

<h2>Perubahan kebijakan</h2>
<p>Kalau kebijakan ini berubah, kami memberi tahu lewat aplikasi sebelum perubahan berlaku, dan tanggal di atas akan diperbarui.</p>

</article>`;
}
function hapusHtml(){
  const logged = S.profile ? `<p>Kamu masuk sebagai <b>@${esc(S.profile.u)}</b>.</p><button class="btn danger wide" data-act="del-start" style="margin-top:12px">Hapus akun permanen</button>`
    : `<p><button class="lnk" data-act="google">Masuk</button> dengan akun Google-mu terlebih dahulu, lalu kembali ke halaman ini.</p>`;
  return docHead('Hapus akun', 'var(--pink)') + `<article class="doc">
<h1>Hapus akun Miaw Everywhere</h1>
<p>Kamu bisa menghapus akun kapan saja dengan salah satu cara berikut. Penghapusan berlaku langsung dan tidak bisa dibatalkan.</p>
<h2>Cara 1: dari aplikasi</h2>
<p>Buka tab <b>Profil</b>, lalu tekan <b>Hapus akun permanen</b> dan konfirmasi.</p>
<h2>Cara 2: dari halaman ini</h2>
<div class="sum">${logged}</div>
<h2>Cara 3: lewat email</h2>
<p>Kirim email dari alamat Google yang terdaftar ke ${emailHtml()} dengan judul “Hapus akun”. Kami memprosesnya paling lambat 3 × 24 jam setelah alamat email terverifikasi.</p>
<h2>Yang dihapus</h2>
<ul><li>Akun login, nama, dan email dari Google.</li><li>Username, domisili, dan poin.</li><li>Semua momen yang kamu bagikan, termasuk fotonya.</li><li>Daftar kucing yang kamu sukai.</li></ul>
<h2>Yang tetap disimpan tanpa identitasmu</h2>
<ul><li>Kucing yang kamu tandai tetap ada di peta, karena warga lain memakainya untuk memberi makan dan menolong. Nama penemunya diganti menjadi “Spotter anonim”.</li><li>Jumlah suka di halaman kucing, tanpa keterangan siapa yang menyukai.</li></ul>
<p>Kalau ingin laporan kucing ikut hilang, buka halaman kucing itu dan tekan <b>Hapus laporan ini</b> sebelum menghapus akun.</p>
<p>Rincian lengkap ada di <button class="lnk" data-act="doc" data-d="privasi">Kebijakan Privasi</button>.</p>
</article>`;
}
function openDoc(d){
  closeSheet();
  $('#v-doc .vin').innerHTML = d === 'hapus' ? hapusHtml() : privasiHtml();
  openView('doc', stack[stack.length-1] === 'doc');
}
function exportData(){
  const u = S.profile.u, h = '@' + u;
  const data = {aplikasi:'Miaw Everywhere', diunduh:new Date().toISOString(), profil:S.profile,
    kucing_ditandai:S.cats.filter(c => c.reporter === h).map(c => ({id:c.id, nama:c.nama, warna:warnaText(c), kondisi:c.kondisi, sifat:c.sifat, lat:c.lat, lng:c.lng, wilayah:c.kota + ', ' + (PROV[c.prov]||''), patokan:c.alamat, ditandai:new Date(c.created).toISOString(), foto:c.fotos})),
    momen:S.cats.flatMap(c => c.moments.filter(m => m.user === h).map(m => ({kucing:c.nama, teks:m.text, foto:m.foto, waktu:new Date(m.t).toISOString()}))),
    poin:S.points.filter(p => p.u === u).map(p => ({poin:p.n, jenis:p.kind||'', waktu:new Date(p.t).toISOString()})),
    kucing_disukai:S.cats.filter(c => S.favs.includes(c.id)).map(c => c.nama)};
  try {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], {type:'application/json'}));
    a.download = 'data-miaw-everywhere-' + u + '.json'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast('Salinan datamu diunduh');
  } catch(e){ toast('Unduhan tidak bisa dimulai di browser ini.'); }
}
function deleteAccount(){
  const u = S.profile.u, h = '@' + u;
  S.cats.forEach(c => { c.moments = c.moments.filter(m => m.user !== h); if (c.reporter === h) c.reporter = '@anonim'; });
  S.points = S.points.filter(p => p.u !== u);
  S.favs = []; S.profile = null; S.pending = null; save();
  closeSheet(); while (stack.length) closeTop();
  renderList(false); go('profil'); toast('Akunmu sudah dihapus.');
}

/* ---------- navigation ---------- */
function go(s){
  $('.app').dataset.s = s;
  document.querySelectorAll('.screen').forEach(el => el.classList.toggle('on', el.id === 's-'+s));
  document.querySelectorAll('.nav [data-s]').forEach(b => b.classList.toggle('on', b.dataset.s === s));
  if (s === 'peta' && map) setTimeout(() => map.invalidateSize(), 30);
  if (s === 'koleksi') renderKoleksi();
  if (s === 'fact') renderFact();
  if (s === 'profil') renderProfil();
  scrollTo(0, 0);
}
function locate(cb){
  if (!navigator.geolocation){ toast('Browser ini tidak mendukung lokasi.'); cb && cb(false); return; }
  navigator.geolocation.getCurrentPosition(p => {
    S.loc = {lat:p.coords.latitude, lng:p.coords.longitude, acc:p.coords.accuracy}; S.locOk = true; save(); drawMe(); renderList(false); cb && cb(true, p.coords);
  }, () => { toast('Lokasi tidak diizinkan. Jarak dihitung dari pusat Kota Ternate.'); cb && cb(false); }, {enableHighAccuracy:true, timeout:12000, maximumAge:60000});
}

/* ---------- events ---------- */
const ACT = {
  go: t => go(t.dataset.s),
  open: t => openCat(t.dataset.id),
  back: () => history.back(),
  about: () => openSheet(`<img src="${LOGO}" alt="" width="64" height="64" style="display:block;margin:0 0 10px"><h3>Tentang Miaw Everywhere</h3><p>Peta komunitas untuk menandai kucing jalanan, mengatur jadwal kasih makan, dan membantu kucing yang butuh pertolongan, mulai dari Ternate.</p><p><b>Versi uji tampilan.</b> Semua data tersimpan di browser ini saja dan belum terlihat oleh pengguna lain. Kucing yang sudah ada adalah data contoh, dan login Google masih disimulasikan.</p><div class="plinks"><button class="plink" data-act="doc" data-d="privasi">Kebijakan Privasi${IC.right}</button><button class="plink" data-act="doc" data-d="hapus">Hapus akun${IC.right}</button></div><p class="hint">Peta © kontributor OpenStreetMap. Data wilayah dari idn-area-data (ODbL).</p><div class="acts"><button class="btn" data-act="sheet-close">Tutup</button></div>`),
  'sheet-close': closeSheet,
  locate: () => { if (S.loc && map) map.setView([S.loc.lat, S.loc.lng], 16); locate(ok => { if (ok && map) map.setView([S.loc.lat, S.loc.lng], 16); else if (map) map.setView([TERNATE.lat, TERNATE.lng], 14); }); },
  filter: t => filterSheet(t.dataset.k),
  pick: t => { const k = t.dataset.k, v = t.dataset.v; if (k === 'urut') F.sort = v; else F[k] = v; closeSheet(); renderList(false); },
  'wil-apply': () => { F.prov = $('#f-prov').value; F.kota = $('#f-kota').value; closeSheet(); renderList(true); },
  'wil-reset': () => { F.prov = F.kota = ''; closeSheet(); renderList(false); if (map) map.setView([ref().lat, ref().lng], 14); },
  'reset-filter': () => { Object.assign(F, {q:'', prov:'', kota:'', warna:'', kondisi:'', sifat:'', sort:'dekat'}); $('#q').value = ''; renderList(false); },
  like: t => { const id = t.dataset.id, c = S.cats.find(x => x.id === id); const on = !S.favs.includes(id);
    S.favs = on ? [...S.favs, id] : S.favs.filter(x => x !== id); c.favs = Math.max(0, c.favs + (on ? 1 : -1)); save();
    t.classList.toggle('on', on); t.setAttribute('aria-pressed', on); t.querySelector('span').textContent = c.favs; },
  share: t => { const c = S.cats.find(x => x.id === t.dataset.id); const txt = `Ada kucing "${c.nama}" (${warnaText(c)}) di ${c.alamat || c.kota}. Lihat di Miaw Everywhere: ${location.href.split('#')[0]}`;
    openSheet(`<h3>Bagikan ${esc(c.nama)}</h3><p style="background:#fff;border:2px solid var(--ink);border-radius:12px;padding:12px">${esc(txt)}</p><div class="acts"><a class="btn teal" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">WhatsApp</a><button class="btn white" data-act="copy" data-t="${esc(txt)}">Salin teks</button></div>`); },
  copy: t => { const s = t.dataset.t; (navigator.clipboard ? navigator.clipboard.writeText(s) : Promise.reject()).then(() => toast('Teks disalin'), () => { const a = document.createElement('textarea'); a.value = s; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); toast('Teks disalin'); } catch(e){ toast('Gagal menyalin'); } a.remove(); }); },
  moment: t => { if (!S.profile){ loginSheet('Masuk dengan Google untuk berbagi momen dan dapat poin.'); return; }
    const c = S.cats.find(x => x.id === t.dataset.id), txt = $('#m-text').value.trim();
    if (!txt && !mPhoto){ toast('Tulis sesuatu atau lampirkan foto dulu.'); return; }
    const now = Date.now(); c.moments.unshift({id:'m'+now.toString(36), user:handle(), text:txt, foto:mPhoto, t:now}); c.lastSeen = now;
    S.points.push({u:S.profile.u, n:POIN.momen, t:now, cat:c.id, kind:'momen'});
    save(); mPhoto = null; renderDetail(c); renderList(false); refreshScreen(); toast(`Momen terkirim! +${POIN.momen} poin`); },
  report: () => { if (!S.profile){ loginSheet('Masuk dengan Google dulu supaya kucing yang kamu temukan tersimpan di Koleksi-mu.', 'report'); return; } closeSheet(); openReport(); },
  google: () => { closeSheet(); S.pending = {name:'Pengguna Uji', email:'pengguna.uji@gmail.com'}; save(); while (stack.length) closeTop(); go('profil'); toast('Versi uji: login Google disimulasikan'); },
  'cancel-login': () => { S.pending = null; afterLogin = null; save(); renderProfil(); },
  'r-add': () => $('#r-file').click(),
  'r-rm': t => { R.fotos.splice(+t.dataset.i, 1); renderShots(); checkReady(); },
  'r-gps': t => { t.disabled = true; $('#r-acc').textContent = 'Mencari lokasimu…';
    locate((ok, co) => { t.disabled = false; if (ok){ rMap.setView([co.latitude, co.longitude], 17); setPin(co.latitude, co.longitude, `Akurasi ±${Math.round(co.accuracy)} m`); } else $('#r-acc').textContent = 'Lokasi tidak tersedia. Geser pin secara manual.'; }); },
  'r-opt': t => { const f = t.dataset.f, v = t.dataset.v;
    if (f === 'r-sifat'){ R.sifat = R.sifat.includes(v) ? R.sifat.filter(x => x !== v) : [...R.sifat, v]; opts($('#r-sifat'), SIFAT, R.sifat, true); }
    if (f === 'r-warna'){ R.warna = v; opts($('#r-warna'), WARNA, v, false); $('#r-notewrap').hidden = v !== 'Lain-lain'; if (v === 'Lain-lain') $('#r-note').focus(); }
    if (f === 'r-kondisi'){ R.kondisi = v; opts($('#r-kondisi'), KONDISI, v, false); }
    checkReady(); },
  kat: t => { kat = t.dataset.k; renderFact(); },
  doc: t => openDoc(t.dataset.d),
  export: () => exportData(),
  'del-start': () => { const u = S.profile.u, n = S.cats.filter(c => c.reporter === '@'+u).length;
    openSheet(`<h3>Hapus akun permanen?</h3><p>Akun, username, poin, dan semua momenmu akan dihapus dan tidak bisa dikembalikan.${n ? ` ${n} kucing yang kamu tandai tetap ada di peta sebagai “Spotter anonim”.` : ''}</p><div class="lbl"><span>Ketik <b>${esc(u)}</b> untuk konfirmasi</span></div><input class="inp" id="del-u" autocomplete="off" autocapitalize="none" aria-label="Ketik username untuk konfirmasi"><div class="acts"><button class="btn white" data-act="sheet-close">Batal</button><button class="btn danger" id="del-go" data-act="del-yes" disabled>Hapus akun</button></div>`); },
  'del-yes': () => { if ($('#del-u').value.trim() === S.profile.u) deleteAccount(); },
  'cat-del': t => { const c = S.cats.find(x => x.id === t.dataset.id);
    openSheet(`<h3>Hapus laporan ${esc(c.nama)}?</h3><p>Kucing ini, fotonya, dan semua momennya akan hilang dari peta untuk semua orang. Poin dari laporan ini ikut dikurangi.</p><div class="acts"><button class="btn white" data-act="sheet-close">Batal</button><button class="btn danger" data-act="cat-del-yes" data-id="${c.id}">Hapus</button></div>`); },
  'cat-del-yes': t => { const id = t.dataset.id;
    S.cats = S.cats.filter(c => c.id !== id); S.points = S.points.filter(p => !(p.cat === id && p.kind === 'spot')); S.favs = S.favs.filter(x => x !== id);
    save(); closeSheet(); history.back(); renderList(false); refreshScreen(); toast('Laporan dihapus'); },
  read: t => openArticle(t.dataset.id),
  'gate-yes': () => { $('#gate').classList.remove('on'); S.gate = true; save(); locate(ok => { if (ok && map) map.setView([S.loc.lat, S.loc.lng], 15); }); },
  'gate-no': () => { $('#gate').classList.remove('on'); S.gate = true; S.loc = null; S.locOk = false; save(); drawMe(); renderList(false); },
  logout: () => confirmSheet('Keluar dari akun?', 'Kucing, momen, dan poinmu tetap tersimpan. Masuk lagi kapan saja dengan Google.', 'logout-yes', 'Keluar'),
  'logout-yes': () => { S.profile = null; save(); closeSheet(); renderProfil(); },
  'reset-data': () => confirmSheet('Reset data contoh?', 'Semua kucing, momen, suka, poin, dan profil di browser ini kembali ke awal.', 'reset-yes', 'Reset'),
  'reset-yes': () => { const keep = {gate:S.gate, loc:S.loc, locOk:S.locOk}; S = Object.assign(seed(), keep); save(); closeSheet(); renderList(false); renderProfil(); toast('Data contoh dipulihkan'); }
};
document.addEventListener('click', e => {
  if (e.target === $('#sheet')) { closeSheet(); return; }
  if (e.target.closest('a[href]')) return;
  const t = e.target.closest('[data-act]'); if (!t) return;
  const f = ACT[t.dataset.act]; if (f){ e.preventDefault(); f(t, e); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape'){ if ($('#sheet').classList.contains('on')) closeSheet(); else if (stack.length) history.back(); } if (e.key === 'Enter' && e.target.id === 'm-text') { e.preventDefault(); const b = document.querySelector('[data-act="moment"]'); b && ACT.moment(b); } });
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.id === 'f-prov') $('#f-kota').innerHTML = kotaOptions(t.value, '', true);
  if (t.id === 'p-prov') $('#p-kota').innerHTML = kotaOptions(t.value, '', false);
  if (t.id === 'r-prov'){ R.prov = t.value; R.kota = ''; $('#r-kota').innerHTML = kotaOptions(R.prov, '', false); $('#r-wstat').className = 'status'; $('#r-wstat').textContent = 'Dipilih manual.'; checkReady(); }
  if (t.id === 'r-kota'){ R.kota = t.value; checkReady(); }
  if (t.id === 'r-file'){
    const files = [...t.files].slice(0, 3 - R.fotos.length); t.value = '';
    for (const f of files){ try { R.fotos.push(await compress(f, 900)); } catch(err){ toast('Ada foto yang tidak bisa dibaca.'); } }
    renderShots(); checkReady();
  }
  if (t.id === 'm-file' && t.files[0]){
    try { mPhoto = await compress(t.files[0], 900); $('#m-prev').innerHTML = `<img src="${mPhoto}" alt="Foto yang akan dikirim">`; } catch(err){ toast('Foto tidak bisa dibaca.'); }
    t.value = '';
  }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'q'){ F.q = t.value; renderList(false); }
  if (t.id === 'r-nama'){ R.nama = t.value; $('#r-ncount').textContent = t.value.length + '/20'; checkReady(); }
  if (t.id === 'r-note'){ R.note = t.value; $('#r-notecount').textContent = t.value.length + '/30'; checkReady(); }
  if (t.id === 'r-alamat'){ R.alamat = t.value; t.dataset.touched = '1'; }
  if (t.id === 'p-user') t.value = t.value.toLowerCase().replace(/[^a-z0-9_.]/g, '');
  if (t.id === 'del-u') $('#del-go').disabled = t.value.trim() !== (S.profile && S.profile.u);
});
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'r-form') submitReport();
  if (e.target.id === 'p-form'){
    const u = $('#p-user').value.trim(), prov = $('#p-prov').value, kota = $('#p-kota').value, err = $('#p-err');
    if (!/^[a-z0-9_.]{3,15}$/.test(u)) { err.textContent = 'Username 3–15 karakter: huruf kecil, angka, titik, atau garis bawah.'; return; }
    if (SAMPLE_USERS.includes('@'+u) || u === 'anonim') { err.textContent = 'Username itu sudah dipakai. Coba yang lain.'; return; }
    if (!prov || !kota) { err.textContent = 'Pilih provinsi dan kota/kabupaten domisilimu.'; return; }
    if (!$('#p-ok').checked) { err.textContent = 'Centang persetujuan dulu, ya.'; return; }
    S.profile = {u, name:S.pending.name, email:S.pending.email, prov, kota, joined: Date.now()}; S.pending = null; save();
    toast('Selamat datang, @' + u + '!');
    if (afterLogin === 'report'){ afterLogin = null; go('peta'); openReport(); } else renderProfil();
  }
});

/* ---------- start ---------- */
document.querySelectorAll('[data-i]').forEach(el => { el.outerHTML = IC[el.dataset.i]; });
initMap();
renderList(false);
const route = (location.hash.slice(1) || location.pathname.replace(/\/+$/, '').split('/').pop() || '').toLowerCase();
if (route === 'privasi' || route === 'hapus-akun') openDoc(route === 'privasi' ? 'privasi' : 'hapus');
else if (!S.gate) $('#gate').classList.add('on');
if (S.gate && S.locOk) locate(ok => { if (ok && map) map.setView([S.loc.lat, S.loc.lng], 15); });
}
