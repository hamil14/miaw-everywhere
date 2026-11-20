/* Miaw Everywhere — app (Supabase edition) */
"use strict";
{
/* ---------- config & constants ---------- */
const CFG = window.MIAW_CONFIG || {};
const ONLINE = !!(CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY && window.supabase);
const sb = ONLINE ? window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY, {auth:{flowType:'pkce', persistSession:true, autoRefreshToken:true, detectSessionInUrl:true}}) : null;
const REG = window.MIAW_REGIONS;
const LOGO = '/assets/logo-96.webp';
const PROV = Object.fromEntries(REG.p);
const TERNATE = {lat:0.7905, lng:127.3830};
const WARNA = ['Oren','Hitam','Putih','Tabby','Calico','Tortie','Abu-abu','Lain-lain'];
const KONDISI = ['Liar','Sudah ada pemilik','Rutin difeed','Perlu bantuan'];
const SIFAT = ['Clingy','Pemalu','Cerewet','Minta makan','Cuek','Galak'];
const KATEGORI = ['Kuliner','Kesehatan','Lifestyle','News','Hiburan'];
const KATCOL = {Kuliner:'#FFE3CC',Kesehatan:'#D2F0EB',Lifestyle:'#FFE3EC',News:'#DDE9FB',Hiburan:'#FFF3C4'};
const REASONS = ['Spam atau iklan','Bukan kucing','Data pribadi orang lain','Kasar atau tidak pantas','Lainnya'];
const POIN = {spot:20, momen:10};
const SORTS = {dekat:'Terdekat', baru:'Terbaru terlihat', populer:'Paling disukai', sering:'Paling sering terlihat'};
const KCOL = {'Liar':'#EDE3D6','Sudah ada pemilik':'#DDE9FB','Rutin difeed':'#D2F0EB','Perlu bantuan':'#FFDDD8'};
const CAT_COLS = 'id,reporter,nama,warna,note,kondisi,sifat,lat,lng,prov,kota,alamat,photos,likes,moments_count,hidden,created_at,last_seen,profiles!cats_reporter_fkey(username)';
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
  flag:`<svg viewBox="0 0 24 24" ${S2}><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>`,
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

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2,'0');
const fmt = t => { const d = new Date(t); return `${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()} ${pad(d.getHours())}.${pad(d.getMinutes())}`; };
const fmtDay = t => fmt(t).slice(0,10);
const rel = t => { const m = Math.round((Date.now()-t)/60000); if (m < 1) return 'baru saja'; if (m < 60) return m+' mnt lalu'; const h = Math.round(m/60); if (h < 24) return h+' jam lalu'; return Math.round(h/24)+' hari lalu'; };
const warnaText = c => c.warna === 'Lain-lain' ? 'Lain-lain: ' + c.note : c.warna;
const who = r => r === '@anonim' ? 'Spotter anonim' : r;
const uid = () => S.user ? S.user.id : null;
const handle = () => S.profile ? '@' + S.profile.u : null;
const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : ([1e7]+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)));
const pubUrl = path => `${CFG.SUPABASE_URL}/storage/v1/object/public/photos/${path}`;
const LS = {
  get(k, d){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
};
function toast(msg){ const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 3000); }
function km(a, b){ const R = 6371, r = x => x*Math.PI/180; const dLa = r(b.lat-a.lat), dLo = r(b.lng-a.lng); const h = Math.sin(dLa/2)**2 + Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(dLo/2)**2; return 2*R*Math.asin(Math.sqrt(h)); }
const ref = () => S.loc || TERNATE;
const dist = c => km(ref(), c);
const distLabel = k => k < 1 ? Math.max(1, Math.round(k*1000)) + ' m' : (k < 100 ? k.toFixed(1).replace('.', ',') : Math.round(k).toLocaleString('id-ID')) + ' km';
const gmaps = c => `https://www.google.com/maps/dir/?api=1&destination=${c.lat},${c.lng}`;
const norm = s => (s||'').toLowerCase().replace(/[^a-z ]/g,' ').split(/\s+/).filter(w => w && !['provinsi','kabupaten','kab','kota','administrasi','daerah','khusus','ibukota','istimewa','dki','di'].includes(w)).join(' ');
const isNetErr = e => !navigator.onLine || /Failed to fetch|NetworkError|Load failed|fetch failed|ERR_INTERNET|ERR_NAME|timed? ?out/i.test(String(e && (e.message || e)));
function errText(e){
  const m = String((e && (e.message || e.error_description || e.error)) || e || '');
  if (/LIMIT_CATS/.test(m)) return 'Kamu sudah menandai 10 kucing hari ini. Coba lagi besok, ya.';
  if (/LIMIT_MOMENTS/.test(m)) return 'Kamu sudah berbagi 30 momen hari ini. Coba lagi besok, ya.';
  if (/LIMIT_REPORTS/.test(m)) return 'Batas laporan hari ini sudah tercapai.';
  if (/NOT_SIGNED_IN|JWT|not authenticated/i.test(m)) return 'Masuk dulu dengan Google, ya.';
  if (/CAT_NOT_FOUND|TARGET_NOT_FOUND/.test(m)) return 'Kucing atau momen ini sudah tidak ada.';
  if (/BAD_PHOTO|mime|maximum allowed size|Payload too large/i.test(m)) return 'Foto tidak bisa diunggah. Coba foto lain.';
  if (/Failed to fetch|NetworkError|network/i.test(m)) return 'Koneksi bermasalah. Coba lagi sebentar lagi.';
  return 'Gagal menyimpan. Coba lagi, ya.';
}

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
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="${f.bg}"/><ellipse cx="100" cy="200" rx="74" ry="42" fill="${f.f}"${line}/><path d="M50 84 58 26 98 62z" fill="${f.f}"${line}/><path d="M150 84 142 26 102 62z" fill="${f.f}"${line}/><path d="M61 70 64 43 85 61z" fill="#F4A9A0"/><path d="M139 70 136 43 115 61z" fill="#F4A9A0"/><circle cx="100" cy="112" r="58" fill="${f.f}"${line}/>${extra}<ellipse cx="78" cy="110" rx="10" ry="12" fill="${f.eye}" stroke="#2A1E17" stroke-width="2.5"/><ellipse cx="122" cy="110" rx="10" ry="12" fill="${f.eye}" stroke="#2A1E17" stroke-width="2.5"/><ellipse cx="78" cy="111" rx="3.5" ry="8.5" fill="#1B1A1F"/><ellipse cx="122" cy="111" rx="3.5" ry="8.5" fill="#1B1A1F"/><circle cx="81" cy="105" r="2.5" fill="#fff"/><circle cx="125" cy="105" r="2.5" fill="#fff"/><path d="M93 128h14l-7 8z" fill="#E8837A" stroke="#2A1E17" stroke-width="2" stroke-linejoin="round"/><path d="M100 136c-2 6-10 8-14 4M100 136c2 6 10 8 14 4" stroke="#2A1E17" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
  return artCache[w] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
const photo = (c, i) => (c.fotos && c.fotos[i]) || catArt(c.warna);

/* ---------- state ---------- */
try { localStorage.removeItem('miaw_everywhere_v1'); } catch(e){}
const PREF_KEY = 'miaw_prefs_v1';
const prefs = LS.get(PREF_KEY, {});
const S = {cats:[], loaded:false, loadError:false, favs:[], user:null, profile:null, pending:null, gate:!!prefs.gate, loc:prefs.loc || null, locOk:!!prefs.locOk, stats:null, lb:null};
const savePrefs = () => LS.set(PREF_KEY, {gate:S.gate, loc:S.loc, locOk:S.locOk});
const F = {q:'', prov:'', kota:'', warna:'', kondisi:'', sifat:'', sort:'dekat'};
let kat = 'Semua';
const fromRow = r => ({id:r.id, reporterId:r.reporter, reporter: r.reporter ? '@' + ((r.profiles && r.profiles.username) || '…') : '@anonim',
  nama:r.nama, warna:r.warna, note:r.note || '', kondisi:r.kondisi, sifat:r.sifat || [], lat:r.lat, lng:r.lng, prov:r.prov, kota:r.kota, alamat:r.alamat || '',
  photoPaths:r.photos || [], fotos:(r.photos || []).map(pubUrl), favs:r.likes, momentsCount:r.moments_count, hidden:r.hidden,
  created:Date.parse(r.created_at), lastSeen:Date.parse(r.last_seen), moments:null});

/* ---------- data: cats, likes, session ---------- */
async function loadCats(){
  if (!ONLINE) return;
  let res;
  try { res = await sb.from('cats').select(CAT_COLS).order('created_at', {ascending:false}).limit(1000); } catch(e){ res = {error:e}; }
  const {data, error} = res;
  if (error){
    if (!S.loaded){ S.loadError = isNetErr(error) ? 'net' : 'server'; S.loadErrCode = error.code || ''; }
    else if (!isNetErr(error)) console.warn('Gagal memperbarui kucing:', error);
    renderList(false); return;
  }
  const open = S.cats.filter(c => c.moments);
  S.cats = data.map(fromRow);
  open.forEach(o => { const c = S.cats.find(x => x.id === o.id); if (c) c.moments = o.moments; });
  S.loaded = true; S.loadError = false;
  renderList(false); refreshScreen();
}
async function loadLikes(){
  if (!S.user) { S.favs = []; return; }
  const {data} = await sb.from('likes').select('cat_id').eq('user_id', S.user.id);
  S.favs = (data || []).map(r => r.cat_id);
}
let routeAfterAuth = null;
async function onSession(session){
  S.user = session ? session.user : null;
  S.stats = null; S.lb = null;
  if (!S.user){ S.profile = null; S.pending = null; S.favs = []; refreshScreen(); renderList(false); return; }
  const {data:p, error} = await sb.from('profiles').select('id,username,is_admin,created_at').eq('id', S.user.id).maybeSingle();
  if (error){ toast(errText(error)); return; }
  const meta = S.user.user_metadata || {};
  if (p){
    const {data:pv} = await sb.from('profile_private').select('prov,kota').eq('id', S.user.id).maybeSingle();
    S.profile = {u:p.username, admin:p.is_admin, joined:Date.parse(p.created_at), prov:pv ? pv.prov : '', kota:pv ? pv.kota : '', name:meta.full_name || meta.name || ''};
    S.pending = null;
    await loadLikes();
  } else {
    S.profile = null;
    S.pending = {name: meta.full_name || meta.name || 'Pengguna baru', email: S.user.email || ''};
    closeSheet(); while (stack.length) closeTop();
    go('profil');
  }
  renderList(false); refreshScreen();
  const next = routeAfterAuth || sessionStorage.getItem('miaw_after'); routeAfterAuth = null;
  if (S.profile && next){
    sessionStorage.removeItem('miaw_after');
    if (next === 'report'){ go('peta'); openReport(); }
    if (next === 'admin') openAdmin();
    if (next === 'hapus') openDoc('hapus');
  }
}
async function googleLogin(next){
  if (!ONLINE){ toast('Aplikasi belum tersambung ke database.'); return; }
  if (next) sessionStorage.setItem('miaw_after', next);
  const back = /\/(hapus-akun|admin)$/.test(location.pathname) ? location.pathname : '/';
  const {error} = await sb.auth.signInWithOAuth({provider:'google', options:{redirectTo: location.origin + back, queryParams:{prompt:'select_account'}}});
  if (error) toast('Login Google gagal. Coba lagi.');
}

/* ---------- map ---------- */
const tiles = () => location.protocol === 'file:'
  ? L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {subdomains:'abcd', maxZoom:20, attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; CARTO'})
  : L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom:19, attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'});
const photoPin = c => L.divIcon({className:'', html:`<div class="pp"><div class="c"><img src="${esc(photo(c,0))}" data-w="${esc(c.warna)}" alt=""></div></div>`, iconSize:[46,54], iconAnchor:[23,54], popupAnchor:[0,-50]});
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
      .bindPopup(`<div class="pop"><img src="${esc(photo(c,0))}" alt=""><div><b>${esc(c.nama)}</b><span>${esc(warnaText(c))}</span><br><button data-act="open" data-id="${c.id}">Lihat</button></div></div>`)
      .addTo(mLayer);
  });
}

/* ---------- list & filters ---------- */
function filtered(){
  const q = F.q.trim().toLowerCase();
  const list = S.cats.filter(c => (!c.hidden || c.reporterId === uid()) && (!q || c.nama.toLowerCase().includes(q) || (c.alamat||'').toLowerCase().includes(q))
    && (!F.prov || c.prov === F.prov) && (!F.kota || c.kota === F.kota)
    && (!F.warna || c.warna === F.warna) && (!F.kondisi || c.kondisi === F.kondisi)
    && (!F.sifat || c.sifat.includes(F.sifat)));
  const by = {dekat:(a,b) => dist(a)-dist(b), baru:(a,b) => b.lastSeen-a.lastSeen, populer:(a,b) => b.favs-a.favs, sering:(a,b) => b.momentsCount-a.momentsCount};
  return list.sort(by[F.sort]);
}
function card(c){
  return `<article class="cc" data-act="open" data-id="${c.id}">
    <div class="ph"><img src="${esc(photo(c,0))}" data-w="${esc(c.warna)}" alt="" loading="lazy"><span class="km">${distLabel(dist(c))}</span><span class="kd" style="background:${KCOL[c.kondisi]}">${esc(c.kondisi)}</span>${c.hidden ? '<span class="hid">Disembunyikan</span>' : ''}</div>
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
  renderChips();
  $('#sortlbl').textContent = SORTS[F.sort];
  if (!ONLINE){ $('#cnt').textContent = 'Belum tersambung'; $('#list').innerHTML = `<div class="empty" style="grid-column:1/-1"><b>Belum tersambung ke database</b>Isi alamat dan kunci Supabase di assets/config.js.</div>`; return; }
  if (S.loadError){
    $('#cnt').textContent = 'Gagal memuat';
    $('#list').innerHTML = S.loadError === 'net'
      ? `<div class="empty" style="grid-column:1/-1"><b>Tidak ada koneksi internet</b>Periksa sinyal atau Wi-Fi-mu. Kucing akan dimuat lagi otomatis begitu kamu kembali online.<br><button class="btn sm white" data-act="retry" style="margin-top:14px">Coba lagi</button></div>`
      : `<div class="empty" style="grid-column:1/-1"><b>Server sedang bermasalah</b>Ini bukan masalah di HP atau internetmu. Coba lagi beberapa saat lagi.${S.loadErrCode ? `<br><small style="color:var(--muted)">Kode: ${esc(S.loadErrCode)}</small>` : ''}<br><button class="btn sm white" data-act="retry" style="margin-top:14px">Coba lagi</button></div>`;
    return;
  }
  if (!S.loaded){ $('#cnt').textContent = 'Memuat…'; $('#list').innerHTML = `<div class="empty" style="grid-column:1/-1">Memuat kucing…</div>`; return; }
  const list = filtered();
  $('#cnt').textContent = list.length + ' kucing di peta';
  const area = F.kota || (F.prov ? PROV[F.prov] : ''), other = F.q || F.warna || F.kondisi || F.sifat;
  $('#list').innerHTML = list.length ? list.map(card).join('')
    : other ? `<div class="empty" style="grid-column:1/-1"><b>Tidak ada kucing yang cocok</b>Tidak ada kucing${area ? ' di ' + esc(area) : ''} dengan filter atau kata pencarian ini.<br><button class="btn sm white" data-act="reset-filter" style="margin-top:14px">Hapus semua filter</button></div>`
    : area ? `<div class="empty" style="grid-column:1/-1"><b>Belum ada kucing di ${esc(area)}</b>Belum ada yang menandai kucing di wilayah ini. Jadi yang pertama!<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px"><button class="btn sm" data-act="report">${IC.cam}Tandai kucing</button><button class="btn sm white" data-act="wil-reset">Lihat semua wilayah</button></div></div>`
    : `<div class="empty" style="grid-column:1/-1"><b>Belum ada kucing di peta</b>Ketemu kucing di jalan? Jadi yang pertama menandainya.<br><button class="btn" data-act="report" style="margin-top:14px">${IC.cam}Tandai kucing</button></div>`;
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
  openSheet(`<h3>Masuk dulu, yuk</h3><p>${esc(why)}</p><button class="btn gbtn" data-act="google" data-next="${next || ''}"><span class="g">G</span>Masuk dengan Google</button><p class="hint" style="text-align:center">Dengan masuk, kamu setuju dengan <button class="lnk" data-act="doc" data-d="privasi">Kebijakan Privasi</button>.</p>`);
}
function confirmSheet(title, text, act, label, id){
  openSheet(`<h3>${title}</h3><p>${text}</p><div class="acts"><button class="btn white" data-act="sheet-close">Batal</button><button class="btn danger" data-act="${act}" data-id="${id || ''}">${label}</button></div>`);
}
function reportSheet(type, id){
  if (!S.profile){ loginSheet('Masuk dengan Google untuk melaporkan postingan.'); return; }
  openSheet(`<h3>Laporkan ${type === 'cat' ? 'kucing ini' : 'momen ini'}</h3><p>Pilih alasannya. Admin akan mengecek laporanmu, dan postingan disembunyikan otomatis kalau dilaporkan 3 orang.</p>` +
    REASONS.map(r => `<button class="list-opt" data-act="report-send" data-t="${type}" data-id="${id}" data-v="${esc(r)}"><span>${esc(r)}</span>${IC.right}</button>`).join(''));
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
let mPhoto = null, curCat = null;
function moment(m){
  const mine = m.userId === uid();
  return `<div class="mo"><header><span class="av">${esc(m.user.replace('@','').charAt(0))}</span><span class="mwho"><b>${esc(m.user)}</b> · ${rel(m.t)}${m.hidden ? ' · <em>disembunyikan</em>' : ''}</span>
    ${mine ? `<button class="mact" data-act="mom-del" data-id="${m.id}">Hapus</button>` : `<button class="mact" data-act="report-open" data-t="moment" data-id="${m.id}" aria-label="Laporkan momen">${IC.flag}</button>`}</header>
    ${m.text ? `<p>${esc(m.text)}</p>` : ''}${m.foto ? `<img src="${esc(m.foto)}" alt="Foto momen" loading="lazy">` : ''}</div>`;
}
function renderMoments(c){
  const el = $('#tl'); if (!el) return;
  $('#mcount').textContent = c.momentsCount;
  el.innerHTML = c.momErr ? `<p class="empty" style="padding:6px 16px">${c.momErr === 'net' ? 'Tidak ada koneksi internet.' : 'Momen gagal dimuat.'}<br><button class="btn sm white" data-act="mom-retry" style="margin-top:10px">Coba lagi</button></p>`
    : c.moments === null ? '<p class="empty" style="padding:6px 16px">Memuat momen…</p>'
    : c.moments.length ? c.moments.map(moment).join('') : '<p class="empty" style="padding:6px 16px">Belum ada momen. Jadi yang pertama!</p>';
}
async function loadMoments(c){
  const {data, error} = await sb.from('moments').select('id,text,photo,created_at,user_id,hidden,profiles!moments_user_id_fkey(username)').eq('cat_id', c.id).order('created_at', {ascending:false}).limit(50);
  if (error){ c.momErr = isNetErr(error) ? 'net' : 'server'; if (curCat === c) renderMoments(c); return; }
  c.momErr = null;
  c.moments = data.map(m => ({id:m.id, userId:m.user_id, user:'@' + ((m.profiles && m.profiles.username) || 'anonim'), text:m.text, foto:m.photo ? pubUrl(m.photo) : null, photoPath:m.photo, t:Date.parse(m.created_at), hidden:m.hidden}));
  if (curCat === c) renderMoments(c);
}
function renderDetail(c){
  const liked = S.favs.includes(c.id), n = Math.max(1, c.fotos.length), recent = Date.now() - c.lastSeen < 7*864e5;
  const mine = !!uid() && c.reporterId === uid();
  $('#v-detail .vin').innerHTML = `
    <div class="hero"><div class="slides" id="slides">${Array.from({length:n}, (_, i) => `<img src="${esc(photo(c,i))}" data-w="${esc(c.warna)}" alt="Foto ${esc(c.nama)} ${i+1}">`).join('')}</div>
      <button class="hbtn l" data-act="back" aria-label="Kembali">${IC.back}</button>
      <button class="hbtn r" data-act="share" data-id="${c.id}" aria-label="Bagikan">${IC.share}</button>
      ${n > 1 ? `<div class="dots" id="dots">${Array.from({length:n}, (_, i) => `<i class="${i?'':'on'}"></i>`).join('')}</div>` : ''}</div>
    <div class="idcard">
      ${c.hidden ? '<p class="warnbox" style="margin:0 0 12px">Kucing ini sedang disembunyikan karena dilaporkan, dan hanya terlihat olehmu sampai admin mengeceknya.</p>' : ''}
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
      ${mine ? `<button class="linkbtn" data-act="cat-del" data-id="${c.id}" style="display:block;margin:8px auto 0">Hapus laporan ini</button>`
             : `<button class="linkbtn" data-act="report-open" data-t="cat" data-id="${c.id}" style="display:block;margin:8px auto 0">Laporkan kucing ini</button>`}
    </div>
    <div class="compose"><h3>Ketemu ${esc(c.nama)}?</h3>
      <div class="crow"><label class="attach" aria-label="Lampirkan foto">${IC.img}<input type="file" accept="image/*" id="m-file" hidden></label><input type="text" id="m-text" maxlength="185" placeholder="Ceritakan momenmu…" aria-label="Tulis momen"><button class="btn sm" data-act="moment" data-id="${c.id}" id="m-send">Kirim</button></div>
      <div id="m-prev"></div>
      <p class="hint">+${POIN.momen} poin untuk momen pertamamu di kucing ini setiap hari. Momen dan fotonya bisa dilihat semua orang.</p></div>
    <h3 class="sec">Momen bersama · <span id="mcount">${c.momentsCount}</span></h3>
    <div id="tl"></div>`;
  renderMoments(c);
  const sl = $('#slides'), dots = $('#dots');
  if (dots) sl.addEventListener('scroll', () => { const i = Math.round(sl.scrollLeft / sl.clientWidth); [...dots.children].forEach((d, j) => d.classList.toggle('on', i === j)); }, {passive:true});
}
function openCat(id, replace){
  const c = S.cats.find(x => x.id === id); if (!c) return;
  mPhoto = null; curCat = c; closeSheet(); if (map) map.closePopup();
  renderDetail(c); openView('detail', replace);
  if (ONLINE) loadMoments(c);
}

/* ---------- images ---------- */
function compress(file, max){
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const s = Math.min(1, max / Math.max(img.width, img.height));
      const cv = document.createElement('canvas'); cv.width = Math.round(img.width*s); cv.height = Math.round(img.height*s);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
      const enc = q => cv.toBlob(b => { if (!b) return rej(new Error('encode')); if (b.size > 900*1024 && q > 0.45) return enc(q - 0.15); res({blob:b, url:URL.createObjectURL(b)}); }, 'image/jpeg', q);
      enc(0.8);
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('bad image')); };
    img.src = url;
  });
}
async function upload(folder, blob){
  const path = `${folder}/${uid()}/${uuid()}.jpg`;
  const {error} = await sb.storage.from('photos').upload(path, blob, {contentType:'image/jpeg', upsert:false, cacheControl:'31536000'});
  if (error) throw error;
  return path;
}
const removePhotos = paths => paths && paths.length ? sb.storage.from('photos').remove(paths).catch(() => {}) : Promise.resolve();

/* ---------- report form ---------- */
let R = null, rMap = null, rPin = null, geoTimer = null, geoSeq = 0;
function opts(el, list, sel, multi){
  el.innerHTML = list.map(v => `<button type="button" class="opt ${(multi ? sel.includes(v) : sel === v) ? 'on' : ''}" data-act="r-opt" data-f="${el.id}" data-v="${esc(v)}" aria-pressed="${multi ? sel.includes(v) : sel === v}">${el.id==='r-warna'?`<i class="sw" style="background:${FUR[v].sw}"></i>`:''}${esc(v)}</button>`).join('');
}
function renderShots(){
  const cells = R.fotos.map((f, i) => `<div class="shot filled"><img src="${f.url}" alt="Foto ${i+1}"><button type="button" class="x" data-act="r-rm" data-i="${i}" aria-label="Hapus foto ${i+1}">${IC.close}</button></div>`);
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
  if (R.busy) return;
  const m = missing();
  $('#r-submit').disabled = m.length > 0;
  $('#r-missing').textContent = m.length ? 'Lengkapi dulu: ' + m.join(', ') + '.' : `Siap! Kucing ini masuk ke Koleksi-mu dan kamu dapat +${POIN.spot} poin.`;
}
function setPin(lat, lng, label){
  R.lat = lat; R.lng = lng;
  if (rPin) rPin.setLatLng([lat, lng]);
  if (label) $('#r-acc').textContent = label;
  clearTimeout(geoTimer); geoTimer = setTimeout(() => detectRegion(lat, lng), 600);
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
  if (!S.profile){ loginSheet('Masuk dengan Google dulu supaya kucing yang kamu temukan tersimpan di Koleksi-mu.', 'report'); return; }
  closeSheet();
  const start = ref();
  R = {fotos:[], lat:start.lat, lng:start.lng, prov:'', kota:'', alamat:'', nama:'', warna:'', note:'', kondisi:'', sifat:[], busy:false};
  $('#r-form').reset(); delete $('#r-alamat').dataset.touched;
  $('#r-submit').innerHTML = `${IC.paw}Tandai kucing ini`;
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
async function submitReport(){
  if (!R || R.busy || missing().length || !S.profile) return;
  R.busy = true; const btn = $('#r-submit'); btn.disabled = true; btn.textContent = 'Mengunggah foto…';
  const paths = [];
  try {
    for (const f of R.fotos) paths.push(await upload('cats', f.blob));
    btn.textContent = 'Menyimpan…';
    const row = {nama:R.nama.trim(), warna:R.warna, note:R.warna === 'Lain-lain' ? R.note.trim() : '', kondisi:R.kondisi, sifat:SIFAT.filter(s => R.sifat.includes(s)),
      lat:R.lat, lng:R.lng, prov:R.prov, kota:R.kota, alamat:$('#r-alamat').value.trim(), photos:paths, reporter:uid()};
    const {data, error} = await sb.from('cats').insert(row).select(CAT_COLS).single();
    if (error) throw error;
    const cat = fromRow(data); cat.moments = [];
    S.cats.unshift(cat); S.stats = null;
    renderList(false); refreshScreen();
    if (map) map.setView([cat.lat, cat.lng], 16);
    openCat(cat.id, true);
    toast(`${cat.nama} masuk Koleksi! +${POIN.spot} poin`);
  } catch(e){
    removePhotos(paths);
    toast(errText(e));
  } finally {
    R.busy = false; btn.innerHTML = `${IC.paw}Tandai kucing ini`; checkReady();
  }
}

/* ---------- koleksi, miawfact, profile ---------- */
function renderKoleksi(){
  const el = $('#koleksi');
  if (!S.profile){
    el.innerHTML = `<div class="pcard first"><h3>Mulai koleksimu</h3><p>Setiap kucing yang kamu temukan dan tandai akan tersimpan di sini seperti album stiker.</p>${googleBtn()}</div>`;
    return;
  }
  const mine = S.cats.filter(c => c.reporterId === uid()).sort((a, b) => b.created - a.created);
  const got = new Set(mine.map(c => c.warna));
  el.innerHTML = `<div class="kstat"><div class="big"><b>${mine.length}</b><span>kucing ditemukan</span></div>
      <p class="sub" style="margin-top:8px">Warna terkumpul: <b>${got.size}/${WARNA.length}</b></p>
      <div class="swatches">${WARNA.map(w => `<div class="swatch ${got.has(w)?'got':''}"><i style="${got.has(w)?`background:${FUR[w].sw}`:''}"></i>${w}</div>`).join('')}</div></div>
    <div class="sechead" style="margin-top:22px"><h3>Album</h3><span>+${POIN.spot} poin per kucing</span></div>
    ${mine.length ? `<div class="album">${mine.map((c, i) => `<div class="stk" data-act="open" data-id="${c.id}" style="--r:${[-1.6,1.3,-0.8,1.8][i%4]}deg"><img src="${esc(photo(c,0))}" data-w="${esc(c.warna)}" alt="" loading="lazy"><b>${esc(c.nama)}</b><span>${fmtDay(c.created)} · ${esc(c.kota.replace(/^Kota |^Kab\. /,''))}</span></div>`).join('')}</div>`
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
const legend = () => `<div class="pcard"><h3>Cara dapat poin</h3><div class="legend"><div>Menandai kucing baru <b>+${POIN.spot}</b></div><div>Berbagi momen (sekali per kucing per hari) <b>+${POIN.momen}</b></div></div></div>`;
async function loadStats(){
  const [st, lb] = await Promise.all([sb.rpc('my_stats'), sb.rpc('leaderboard_week', {n:5})]);
  S.stats = st.data || {points:0, cats:0, moments:0, week:0}; S.lb = lb.data || [];
  if ($('.app').dataset.s === 'profil' && S.profile) renderProfil();
}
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
        <button class="btn wide" type="submit" id="p-save">Simpan profil</button>
        <button class="linkbtn" type="button" data-act="cancel-login" style="display:block;margin:6px auto 0">Batal</button>
      </form>`;
    return;
  }
  if (!S.profile){
    $('#profsub').textContent = 'Kumpulkan poin dan masuk papan peringkat.';
    el.innerHTML = `<div class="pcard first"><h3>Gabung jadi spotter</h3><p>Masuk dengan akun Google untuk menandai kucing, berbagi momen, dan mengumpulkan koleksi. Tidak perlu bikin password.</p>${googleBtn()}<p class="hint" style="text-align:center">Dengan masuk, kamu setuju dengan <button class="lnk" data-act="doc" data-d="privasi">Kebijakan Privasi</button>.</p></div>${legend()}
      <div class="foot"><button class="linkbtn" data-act="doc" data-d="privasi">Kebijakan Privasi</button>·<button class="linkbtn" data-act="doc" data-d="hapus">Hapus akun</button></div>`;
    return;
  }
  const h = handle(), st = S.stats, lb = S.lb;
  if (!st) loadStats();
  $('#profsub').textContent = 'Halo, ' + (S.profile.name || h) + '!';
  const num = v => st ? v : '…';
  el.innerHTML = `<div class="pcard first"><div class="prow"><div class="bigav">${esc(S.profile.u.charAt(0))}</div><div><h3>${esc(h)}</h3><p class="sub">${S.profile.kota ? esc(S.profile.kota) + ', ' + esc(PROV[S.profile.prov]||'') : 'Domisili belum diisi'} · <button class="lnk" data-act="dom-edit">Ubah</button></p><p class="sub">Bergabung ${fmtDay(S.profile.joined)} · Google</p></div></div>
      <div class="stats"><div><b>${num(st && st.points)}</b><span>Poin</span></div><div><b>${num(st && st.cats)}</b><span>Koleksi</span></div><div><b>${num(st && st.moments)}</b><span>Momen</span></div></div></div>
    <div class="pcard"><h3>Kontributor teratas minggu ini</h3><p class="sub">Poin dihitung sejak Senin pukul 00.00 WIT.</p>
      ${!lb ? '<p class="sub" style="margin-top:10px">Memuat…</p>' : lb.length ? `<ol class="lb">${lb.map(r => `<li><span class="rk">${r.rank}</span><span class="u ${r.is_me?'me':''}">@${esc(r.username)}${r.is_me?' (kamu)':''}</span><span class="pt">${r.points} poin</span></li>`).join('')}</ol>` : '<p class="sub" style="margin-top:10px">Belum ada poin minggu ini. Jadi yang pertama!</p>'}</div>
    ${legend()}
    ${S.profile.admin ? `<div class="pcard"><h3>Admin</h3><div class="plinks"><button class="plink" data-act="admin">Panel admin: laporan konten${IC.right}</button></div></div>` : ''}
    <div class="pcard"><h3>Data &amp; privasi</h3><div class="plinks"><button class="plink" data-act="doc" data-d="privasi">Kebijakan Privasi${IC.right}</button><button class="plink" data-act="export">Unduh salinan dataku${IC.right}</button></div>
      <button class="btn danger wide" data-act="del-start" style="margin-top:14px">Hapus akun permanen</button></div>
    <div class="foot"><button class="linkbtn" data-act="logout">Keluar</button></div>`;
}
function refreshScreen(){ const s = $('.app').dataset.s; if (s === 'profil') renderProfil(); if (s === 'koleksi') renderKoleksi();
  if (curDoc === 'hapus' && $('#v-doc').classList.contains('on')) $('#v-doc .vin').innerHTML = hapusHtml(); }

/* ---------- admin ---------- */
async function openAdmin(){
  if (!S.profile){ loginSheet('Masuk dengan akun admin untuk membuka panel admin.', 'admin'); return; }
  if (!S.profile.admin){ toast('Halaman ini khusus admin.'); return; }
  $('#v-admin .vin').innerHTML = `<div class="vhead" style="background:var(--yel)"><button class="ibtn" data-act="back" aria-label="Kembali">${IC.back}</button><h2>Panel admin</h2></div><div id="adm" class="form"><p class="empty">Memuat laporan…</p></div>`;
  if (stack[stack.length-1] !== 'admin') openView('admin');
  const {data, error} = await sb.rpc('admin_reports');
  const box = $('#adm'); if (!box) return;
  if (error){ box.innerHTML = `<p class="empty">${esc(errText(error))}</p>`; return; }
  box.innerHTML = `<p class="sub" style="margin:14px 0">Konten yang dilaporkan 3 orang disembunyikan otomatis sampai kamu memutuskan.</p>` + (data.length ? data.map(r => `
    <div class="pcard" style="margin:0 0 12px">
      <div class="prow">${r.photo ? `<img src="${esc(pubUrl(r.photo))}" alt="" style="width:64px;height:64px;border-radius:12px;border:2px solid var(--ink);object-fit:cover">` : ''}
        <div><h3>${r.target_type === 'cat' ? 'Kucing' : 'Momen'}: ${esc(r.title)}</h3><p class="sub">${esc(r.body || '')}</p><p class="sub">oleh ${esc(r.author ? '@' + r.author : 'Spotter anonim')} · ${r.n} laporan${r.hidden ? ' · <b>disembunyikan</b>' : ''}</p></div></div>
      <div class="tags" style="margin-top:10px">${r.reasons.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div>
      <div class="acts2" style="grid-template-columns:repeat(3,minmax(0,1fr))">
        <button class="btn sm white" data-act="adm-ok" data-t="${r.target_type}" data-id="${r.target_id}">${r.hidden ? 'Pulihkan' : 'Aman'}</button>
        <button class="btn sm danger" data-act="adm-del" data-t="${r.target_type}" data-id="${r.target_id}" data-photo="${esc(r.photo || '')}">Hapus</button>
        ${r.cat_id ? `<button class="btn sm teal" data-act="adm-view" data-id="${r.cat_id}">Lihat</button>` : ''}
      </div></div>`).join('') : '<div class="empty"><b>Tidak ada laporan</b>Semua aman untuk saat ini.</div>');
}

/* ---------- privacy pages ---------- */
const OPERATOR = 'Miaw Everywhere';
const emailHtml = () => CFG.CONTACT_EMAIL ? `<a href="mailto:${esc(CFG.CONTACT_EMAIL)}">${esc(CFG.CONTACT_EMAIL)}</a>` : `<span class="todo">email kontak belum diisi</span>`;
const docHead = (title, color) => `<div class="vhead" style="background:${color}"><button class="ibtn" data-act="back" aria-label="Kembali">${IC.back}</button><h2>${title}</h2></div>`;
function privasiHtml(){
  return docHead('Kebijakan Privasi', 'var(--pink)') + `<article class="doc">
<h1>Kebijakan Privasi</h1>
<p class="meta">Berlaku sejak ${esc(CFG.POLICY_DATE || '')}. Pengelola: ${OPERATOR}.</p>
<p>Miaw Everywhere adalah peta komunitas untuk menandai kucing jalanan dan membantu kucing yang butuh pertolongan. Halaman ini menjelaskan data apa yang kami simpan, untuk apa, siapa yang bisa melihatnya, dan cara menghapusnya. Kebijakan ini mengacu pada Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP).</p>
<div class="sum"><p><b>Ringkasnya:</b> kami menyimpan email dari akun Google-mu untuk login, username dan domisili untuk profilmu, serta foto, titik lokasi kucing, dan momen yang kamu kirim. Lokasi HP-mu hanya dipakai di perangkatmu untuk menghitung jarak dan tidak dikirim ke server kami. Kami tidak menjual data, tidak memasang iklan, tidak memakai pelacak iklan, dan tidak memakai fotomu untuk melatih AI.</p></div>
<h2>Data yang kami simpan</h2>
<div class="dtable">
<div><b>Dari akun Google</b><span>Nama dan alamat email, untuk login. Kami tidak pernah menerima password Google-mu, dan email tidak ditampilkan ke siapa pun.</span></div>
<div><b>Profil</b><span>Username, provinsi dan kota domisili, serta tanggal bergabung. Domisili bisa kamu ubah kapan saja di tab Profil.</span></div>
<div><b>Laporan kucing</b><span>1–3 foto, nama kucing, warna, kondisi, sifat, titik lokasi kucing, wilayah, dan patokan.</span></div>
<div><b>Momen</b><span>Teks dan foto yang kamu bagikan di halaman kucing.</span></div>
<div><b>Aktivitas</b><span>Kucing yang kamu sukai dan poin yang kamu kumpulkan.</span></div>
<div><b>Laporan konten</b><span>Kalau kamu melaporkan postingan, kami menyimpan alasannya supaya admin bisa mengecek. Pemilik postingan tidak tahu siapa yang melapor.</span></div>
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
    : `<p><button class="lnk" data-act="google" data-next="hapus">Masuk</button> dengan akun Google-mu terlebih dahulu, lalu kembali ke halaman ini.</p>`;
  return docHead('Hapus akun', 'var(--pink)') + `<article class="doc">
<h1>Hapus akun Miaw Everywhere</h1>
<p>Kamu bisa menghapus akun kapan saja langsung dari aplikasi, dengan salah satu cara berikut. Penghapusan berlaku langsung dan tidak bisa dibatalkan.</p>
<h2>Cara 1: dari aplikasi</h2>
<p>Buka tab <b>Profil</b>, lalu tekan <b>Hapus akun permanen</b> dan konfirmasi.</p>
<h2>Cara 2: dari halaman ini</h2>
<div class="sum">${logged}</div>
<h2>Yang dihapus</h2>
<ul><li>Akun login, nama, dan email dari Google.</li><li>Username, domisili, dan poin.</li><li>Semua momen yang kamu bagikan, termasuk fotonya.</li><li>Daftar kucing yang kamu sukai dan laporan konten yang pernah kamu kirim.</li></ul>
<h2>Yang tetap disimpan tanpa identitasmu</h2>
<ul><li>Kucing yang kamu tandai tetap ada di peta, karena warga lain memakainya untuk memberi makan dan menolong. Nama penemunya diganti menjadi “Spotter anonim”.</li><li>Jumlah suka di halaman kucing, tanpa keterangan siapa yang menyukai.</li></ul>
<p>Kalau ingin laporan kucing ikut hilang, buka halaman kucing itu dan tekan <b>Hapus laporan ini</b> sebelum menghapus akun.</p>
<p>Rincian lengkap ada di <button class="lnk" data-act="doc" data-d="privasi">Kebijakan Privasi</button>.</p>
</article>`;
}
let curDoc = null;
function openDoc(d){
  closeSheet(); curDoc = d;
  $('#v-doc .vin').innerHTML = d === 'hapus' ? hapusHtml() : privasiHtml();
  openView('doc', stack[stack.length-1] === 'doc');
}
async function exportData(){
  toast('Menyiapkan salinan datamu…');
  const me = uid();
  const [pv, cats, moms, pts, likes] = await Promise.all([
    sb.from('profile_private').select('prov,kota,consent_at').eq('id', me).maybeSingle(),
    sb.from('cats').select('id,nama,warna,note,kondisi,sifat,lat,lng,prov,kota,alamat,photos,likes,created_at,last_seen').eq('reporter', me),
    sb.from('moments').select('id,cat_id,text,photo,created_at').eq('user_id', me),
    sb.from('points').select('amount,kind,created_at').eq('user_id', me),
    sb.from('likes').select('cat_id,created_at').eq('user_id', me)]);
  const data = {aplikasi:'Miaw Everywhere', diunduh:new Date().toISOString(),
    akun:{email:S.user.email, nama:S.profile.name, username:S.profile.u, bergabung:new Date(S.profile.joined).toISOString()},
    domisili:pv.data, kucing_ditandai:(cats.data || []).map(c => Object.assign({}, c, {photos:c.photos.map(pubUrl)})),
    momen:(moms.data || []).map(m => Object.assign({}, m, {photo:m.photo ? pubUrl(m.photo) : null})), poin:pts.data || [], kucing_disukai:likes.data || []};
  try {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], {type:'application/json'}));
    a.download = 'data-miaw-everywhere-' + S.profile.u + '.json'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast('Salinan datamu diunduh');
  } catch(e){ toast('Unduhan tidak bisa dimulai di browser ini.'); }
}
async function deleteAccount(){
  const btn = $('#del-go'); if (btn){ btn.disabled = true; btn.textContent = 'Menghapus…'; }
  try {
    const {data:moms} = await sb.from('moments').select('photo').eq('user_id', uid()).not('photo', 'is', null);
    await removePhotos((moms || []).map(m => m.photo));
    const {error} = await sb.rpc('delete_my_account');
    if (error) throw error;
    await sb.auth.signOut({scope:'local'}).catch(() => {});
    S.user = null; S.profile = null; S.pending = null; S.favs = [];
    closeSheet(); while (stack.length) closeTop();
    go('profil'); loadCats(); toast('Akunmu sudah dihapus.');
  } catch(e){ toast(errText(e)); if (btn){ btn.disabled = false; btn.textContent = 'Hapus akun'; } }
}

/* ---------- navigation ---------- */
function go(s){
  $('.app').dataset.s = s;
  document.querySelectorAll('.screen').forEach(el => el.classList.toggle('on', el.id === 's-'+s));
  document.querySelectorAll('.nav [data-s]').forEach(b => b.classList.toggle('on', b.dataset.s === s));
  if (s === 'peta' && map) setTimeout(() => map.invalidateSize(), 30);
  if (s === 'koleksi') renderKoleksi();
  if (s === 'fact') renderFact();
  if (s === 'profil'){ if (S.profile) S.stats = null; renderProfil(); }
  scrollTo(0, 0);
}
function locate(cb){
  if (!navigator.geolocation){ toast('Browser ini tidak mendukung lokasi.'); cb && cb(false); return; }
  navigator.geolocation.getCurrentPosition(p => {
    S.loc = {lat:p.coords.latitude, lng:p.coords.longitude}; S.locOk = true; savePrefs(); drawMe(); renderList(false); cb && cb(true, p.coords);
  }, () => { toast('Lokasi tidak diizinkan. Jarak dihitung dari pusat Kota Ternate.'); cb && cb(false); }, {enableHighAccuracy:true, timeout:12000, maximumAge:60000});
}

/* ---------- events ---------- */
const need = (why, next) => { if (S.profile) return true; loginSheet(why, next); return false; };
const ACT = {
  go: t => go(t.dataset.s),
  open: t => openCat(t.dataset.id),
  back: () => history.back(),
  retry: () => { S.loadError = false; renderList(false); loadCats(); },
  'mom-retry': () => { if (curCat){ curCat.momErr = null; curCat.moments = null; renderMoments(curCat); loadMoments(curCat); } },
  about: () => openSheet(`<img src="${LOGO}" alt="" width="64" height="64" style="display:block;margin:0 0 10px"><h3>Tentang Miaw Everywhere</h3><p>Peta komunitas untuk menandai kucing jalanan, mengatur jadwal kasih makan, dan membantu kucing yang butuh pertolongan, mulai dari Ternate.</p><div class="plinks"><button class="plink" data-act="doc" data-d="privasi">Kebijakan Privasi${IC.right}</button><button class="plink" data-act="doc" data-d="hapus">Hapus akun${IC.right}</button></div><p class="hint">Peta © kontributor OpenStreetMap. Data wilayah dari idn-area-data (ODbL).</p><div class="acts"><button class="btn" data-act="sheet-close">Tutup</button></div>`),
  'sheet-close': closeSheet,
  locate: () => { if (S.loc && map) map.setView([S.loc.lat, S.loc.lng], 16); locate(ok => { if (ok && map) map.setView([S.loc.lat, S.loc.lng], 16); else if (map) map.setView([TERNATE.lat, TERNATE.lng], 14); }); },
  filter: t => filterSheet(t.dataset.k),
  pick: t => { const k = t.dataset.k, v = t.dataset.v; if (k === 'urut') F.sort = v; else F[k] = v; closeSheet(); renderList(false); },
  'wil-apply': () => { F.prov = $('#f-prov').value; F.kota = $('#f-kota').value; closeSheet(); renderList(true); },
  'wil-reset': () => { F.prov = F.kota = ''; closeSheet(); renderList(false); if (map) map.setView([ref().lat, ref().lng], 14); },
  'reset-filter': () => { Object.assign(F, {q:'', prov:'', kota:'', warna:'', kondisi:'', sifat:'', sort:'dekat'}); $('#q').value = ''; renderList(false); },
  like: async t => { if (!need('Masuk dengan Google untuk menyukai kucing.')) return;
    const id = t.dataset.id, c = S.cats.find(x => x.id === id), on = !S.favs.includes(id);
    const paint = () => { t.classList.toggle('on', S.favs.includes(id)); t.setAttribute('aria-pressed', S.favs.includes(id)); t.querySelector('span').textContent = c.favs; };
    S.favs = on ? [...S.favs, id] : S.favs.filter(x => x !== id); c.favs = Math.max(0, c.favs + (on ? 1 : -1)); paint();
    const {error} = on ? await sb.from('likes').insert({cat_id:id}) : await sb.from('likes').delete().eq('cat_id', id).eq('user_id', uid());
    if (error && error.code !== '23505'){ S.favs = on ? S.favs.filter(x => x !== id) : [...S.favs, id]; c.favs = Math.max(0, c.favs + (on ? -1 : 1)); paint(); toast(errText(error)); } },
  share: t => { const c = S.cats.find(x => x.id === t.dataset.id); const txt = `Ada kucing "${c.nama}" (${warnaText(c)}) di ${c.alamat || c.kota}. Lihat di Miaw Everywhere: ${location.origin}/`;
    openSheet(`<h3>Bagikan ${esc(c.nama)}</h3><p style="background:#fff;border:2px solid var(--ink);border-radius:12px;padding:12px">${esc(txt)}</p><div class="acts"><a class="btn teal" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">WhatsApp</a><button class="btn white" data-act="copy" data-t="${esc(txt)}">Salin teks</button></div>`); },
  copy: t => { const s = t.dataset.t; (navigator.clipboard ? navigator.clipboard.writeText(s) : Promise.reject()).then(() => toast('Teks disalin'), () => { const a = document.createElement('textarea'); a.value = s; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); toast('Teks disalin'); } catch(e){ toast('Gagal menyalin'); } a.remove(); }); },
  moment: async t => { if (!need('Masuk dengan Google untuk berbagi momen dan dapat poin.')) return;
    const c = S.cats.find(x => x.id === t.dataset.id), txt = $('#m-text').value.trim();
    if (!txt && !mPhoto){ toast('Tulis sesuatu atau lampirkan foto dulu.'); return; }
    const btn = $('#m-send'); btn.disabled = true; btn.textContent = '…';
    let path = null;
    try {
      if (mPhoto) path = await upload('moments', mPhoto.blob);
      const {error} = await sb.from('moments').insert({cat_id:c.id, text:txt, photo:path});
      if (error) throw error;
      mPhoto = null; $('#m-text').value = ''; $('#m-prev').innerHTML = '';
      c.momentsCount++; c.lastSeen = Date.now(); S.stats = null;
      await loadMoments(c); renderList(false); toast('Momen terkirim!');
    } catch(e){ if (path) removePhotos([path]); toast(errText(e)); }
    finally { btn.disabled = false; btn.textContent = 'Kirim'; } },
  'mom-del': t => confirmSheet('Hapus momen ini?', 'Momen dan fotonya akan hilang untuk semua orang.', 'mom-del-yes', 'Hapus', t.dataset.id),
  'mom-del-yes': async t => { const c = curCat, m = c && c.moments && c.moments.find(x => x.id === t.dataset.id); if (!m) return closeSheet();
    const {error} = await sb.from('moments').delete().eq('id', m.id);
    if (error){ toast(errText(error)); return; }
    removePhotos(m.photoPath ? [m.photoPath] : []); closeSheet();
    c.moments = c.moments.filter(x => x.id !== m.id); c.momentsCount = Math.max(0, c.momentsCount - 1); S.stats = null; renderMoments(c); toast('Momen dihapus'); },
  'report-open': t => reportSheet(t.dataset.t, t.dataset.id),
  'report-send': async t => { const {error} = await sb.from('reports').insert({target_type:t.dataset.t, target_id:t.dataset.id, reason:t.dataset.v});
    closeSheet(); toast(error ? (error.code === '23505' ? 'Kamu sudah melaporkan ini.' : errText(error)) : 'Terima kasih, laporanmu akan dicek admin.'); },
  report: () => openReport(),
  google: t => { closeSheet(); googleLogin(t.dataset.next); },
  'cancel-login': async () => { await sb.auth.signOut().catch(() => {}); S.pending = null; renderProfil(); },
  'r-add': () => $('#r-file').click(),
  'r-rm': t => { const f = R.fotos.splice(+t.dataset.i, 1)[0]; if (f) URL.revokeObjectURL(f.url); renderShots(); checkReady(); },
  'r-gps': t => { t.disabled = true; $('#r-acc').textContent = 'Mencari lokasimu…';
    locate((ok, co) => { t.disabled = false; if (ok){ rMap.setView([co.latitude, co.longitude], 17); setPin(co.latitude, co.longitude, `Akurasi ±${Math.round(co.accuracy)} m`); } else $('#r-acc').textContent = 'Lokasi tidak tersedia. Geser pin secara manual.'; }); },
  'r-opt': t => { const f = t.dataset.f, v = t.dataset.v;
    if (f === 'r-sifat'){ R.sifat = R.sifat.includes(v) ? R.sifat.filter(x => x !== v) : [...R.sifat, v]; opts($('#r-sifat'), SIFAT, R.sifat, true); }
    if (f === 'r-warna'){ R.warna = v; opts($('#r-warna'), WARNA, v, false); $('#r-notewrap').hidden = v !== 'Lain-lain'; if (v === 'Lain-lain') $('#r-note').focus(); }
    if (f === 'r-kondisi'){ R.kondisi = v; opts($('#r-kondisi'), KONDISI, v, false); }
    checkReady(); },
  kat: t => { kat = t.dataset.k; renderFact(); },
  read: t => openArticle(t.dataset.id),
  'gate-yes': () => { $('#gate').classList.remove('on'); S.gate = true; savePrefs(); locate(ok => { if (ok && map) map.setView([S.loc.lat, S.loc.lng], 15); }); },
  'gate-no': () => { $('#gate').classList.remove('on'); S.gate = true; S.loc = null; S.locOk = false; savePrefs(); drawMe(); renderList(false); },
  logout: () => openSheet(`<h3>Keluar dari akun?</h3><p>Kucing, momen, dan poinmu tetap tersimpan. Masuk lagi kapan saja dengan Google.</p><div class="acts"><button class="btn white" data-act="sheet-close">Batal</button><button class="btn" data-act="logout-yes">Keluar</button></div>`),
  'logout-yes': async () => { closeSheet(); await sb.auth.signOut().catch(() => {}); },
  'dom-edit': () => openSheet(`<h3>Ubah domisili</h3><p>Pindah kota? Perbarui di sini. Domisili hanya terlihat olehmu.</p><div style="display:grid;gap:10px"><select class="inp" id="d-prov" aria-label="Provinsi">${provOptions(S.profile.prov, false)}</select><select class="inp" id="d-kota" aria-label="Kota atau kabupaten">${kotaOptions(S.profile.prov, S.profile.kota, false)}</select></div><p class="status warn" id="d-err" style="margin-top:10px"></p><div class="acts"><button class="btn white" data-act="sheet-close">Batal</button><button class="btn" data-act="dom-save" id="d-save">Simpan</button></div>`),
  'dom-save': async t => { const prov = $('#d-prov').value, kota = $('#d-kota').value;
    if (!prov || !kota){ $('#d-err').textContent = 'Pilih provinsi dan kota/kabupaten.'; return; }
    t.disabled = true;
    let {data, error} = await sb.from('profile_private').update({prov, kota}).eq('id', uid()).select('prov,kota');
    if (!error && (!data || !data.length)) ({error} = await sb.from('profile_private').insert({id:uid(), prov, kota}));
    if (error){ t.disabled = false; $('#d-err').textContent = errText(error); return; }
    S.profile.prov = prov; S.profile.kota = kota; closeSheet(); renderProfil(); toast('Domisili diperbarui'); },
  doc: t => openDoc(t.dataset.d),
  export: () => exportData(),
  admin: () => openAdmin(),
  'adm-ok': async t => { const {error} = await sb.rpc('admin_resolve', {t:t.dataset.t, tid:t.dataset.id, restore:true}); if (error) return toast(errText(error)); toast('Laporan ditutup'); loadCats(); openAdmin(); },
  'adm-del': t => confirmSheet('Hapus konten ini?', 'Konten dan fotonya dihapus untuk semua orang. Poin pemiliknya dari konten ini ikut hilang.', 'adm-del-yes', 'Hapus', t.dataset.t + ':' + t.dataset.id + ':' + t.dataset.photo),
  'adm-del-yes': async t => { const [type, id, ph] = t.dataset.id.split(':'); closeSheet();
    const c = type === 'cat' ? S.cats.find(x => x.id === id) : null;
    const {error} = await sb.from(type === 'cat' ? 'cats' : 'moments').delete().eq('id', id);
    if (error) return toast(errText(error));
    removePhotos(c ? c.photoPaths : ph ? [ph] : []);
    await sb.rpc('admin_resolve', {t:type, tid:id, restore:false});
    toast('Konten dihapus'); loadCats(); openAdmin(); },
  'adm-view': t => openCat(t.dataset.id),
  'del-start': () => { const u = S.profile.u, n = S.cats.filter(c => c.reporterId === uid()).length;
    openSheet(`<h3>Hapus akun permanen?</h3><p>Akun, username, poin, dan semua momenmu akan dihapus dan tidak bisa dikembalikan.${n ? ` ${n} kucing yang kamu tandai tetap ada di peta sebagai “Spotter anonim”.` : ''}</p><div class="lbl"><span>Ketik <b>${esc(u)}</b> untuk konfirmasi</span></div><input class="inp" id="del-u" autocomplete="off" autocapitalize="none" aria-label="Ketik username untuk konfirmasi"><div class="acts"><button class="btn white" data-act="sheet-close">Batal</button><button class="btn danger" id="del-go" data-act="del-yes" disabled>Hapus akun</button></div>`); },
  'del-yes': () => { if ($('#del-u').value.trim() === S.profile.u) deleteAccount(); },
  'cat-del': t => { const c = S.cats.find(x => x.id === t.dataset.id);
    confirmSheet(`Hapus laporan ${esc(c.nama)}?`, 'Kucing ini, fotonya, dan semua momennya akan hilang dari peta untuk semua orang. Poin dari laporan ini ikut dikurangi.', 'cat-del-yes', 'Hapus', c.id); },
  'cat-del-yes': async t => { const id = t.dataset.id, c = S.cats.find(x => x.id === id);
    const {error} = await sb.from('cats').delete().eq('id', id);
    if (error){ toast(errText(error)); return; }
    removePhotos(c ? c.photoPaths : []);
    S.cats = S.cats.filter(x => x.id !== id); S.favs = S.favs.filter(x => x !== id); S.stats = null;
    closeSheet(); history.back(); renderList(false); refreshScreen(); toast('Laporan dihapus'); }
};
document.addEventListener('click', e => {
  if (e.target === $('#sheet')) { closeSheet(); return; }
  if (e.target.closest('a[href]')) return;
  const t = e.target.closest('[data-act]'); if (!t) return;
  const f = ACT[t.dataset.act]; if (f){ e.preventDefault(); f(t, e); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape'){ if ($('#sheet').classList.contains('on')) closeSheet(); else if (stack.length) history.back(); } if (e.key === 'Enter' && e.target.id === 'm-text') { e.preventDefault(); const b = document.querySelector('[data-act="moment"]'); b && !b.disabled && ACT.moment(b); } });
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.id === 'f-prov') $('#f-kota').innerHTML = kotaOptions(t.value, '', true);
  if (t.id === 'p-prov') $('#p-kota').innerHTML = kotaOptions(t.value, '', false);
  if (t.id === 'd-prov') $('#d-kota').innerHTML = kotaOptions(t.value, '', false);
  if (t.id === 'r-prov'){ R.prov = t.value; R.kota = ''; $('#r-kota').innerHTML = kotaOptions(R.prov, '', false); $('#r-wstat').className = 'status'; $('#r-wstat').textContent = 'Dipilih manual.'; checkReady(); }
  if (t.id === 'r-kota'){ R.kota = t.value; checkReady(); }
  if (t.id === 'r-file'){
    const files = [...t.files].slice(0, 3 - R.fotos.length); t.value = '';
    for (const f of files){ try { R.fotos.push(await compress(f, 1280)); } catch(err){ toast('Ada foto yang tidak bisa dibaca.'); } }
    renderShots(); checkReady();
  }
  if (t.id === 'm-file' && t.files[0]){
    try { mPhoto = await compress(t.files[0], 1280); $('#m-prev').innerHTML = `<img src="${mPhoto.url}" alt="Foto yang akan dikirim">`; } catch(err){ toast('Foto tidak bisa dibaca.'); }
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
document.addEventListener('submit', async e => {
  e.preventDefault();
  if (e.target.id === 'r-form') submitReport();
  if (e.target.id === 'p-form'){
    const u = $('#p-user').value.trim(), prov = $('#p-prov').value, kota = $('#p-kota').value, err = $('#p-err'), btn = $('#p-save');
    if (!/^[a-z0-9_.]{3,15}$/.test(u)) { err.textContent = 'Username 3–15 karakter: huruf kecil, angka, titik, atau garis bawah.'; return; }
    if (!prov || !kota) { err.textContent = 'Pilih provinsi dan kota/kabupaten domisilimu.'; return; }
    if (!$('#p-ok').checked) { err.textContent = 'Centang persetujuan dulu, ya.'; return; }
    btn.disabled = true; err.textContent = '';
    const r1 = await sb.from('profiles').insert({id:uid(), username:u});
    if (r1.error){ btn.disabled = false; err.textContent = r1.error.code === '23505' ? 'Username itu sudah dipakai. Coba yang lain.' : r1.error.code === '23514' ? 'Username itu tidak bisa dipakai. Coba yang lain.' : errText(r1.error); return; }
    const r2 = await sb.from('profile_private').insert({id:uid(), prov, kota});
    if (r2.error) toast(errText(r2.error));
    const {data:{session}} = await sb.auth.getSession();
    await onSession(session);
    toast('Selamat datang, @' + u + '!');
  }
});

/* ---------- start ---------- */
document.addEventListener('error', e => { const t = e.target; if (t && t.tagName === 'IMG' && /\/storage\/v1\//.test(t.src) && !t.dataset.fbDone){ t.dataset.fbDone = '1'; t.src = catArt(t.dataset.w || 'Lain-lain'); } }, true);
document.querySelectorAll('[data-i]').forEach(el => { el.outerHTML = IC[el.dataset.i]; });
initMap();
renderList(false);
const route = (location.hash.slice(1) || location.pathname.replace(/\/+$/, '').split('/').pop() || '').toLowerCase();
if (route === 'privasi' || route === 'hapus-akun') openDoc(route === 'privasi' ? 'privasi' : 'hapus');
else if (!S.gate) $('#gate').classList.add('on');
if (route === 'admin') routeAfterAuth = 'admin';
if (S.gate && S.locOk) locate(ok => { if (ok && map) map.setView([S.loc.lat, S.loc.lng], 15); });
const qp = new URLSearchParams(location.search);
if (qp.get('error_description')) toast('Login gagal: ' + qp.get('error_description'));
if (ONLINE){
  sb.auth.onAuthStateChange((ev, session) => { if (ev === 'INITIAL_SESSION' || ev === 'SIGNED_IN' || ev === 'SIGNED_OUT' || ev === 'USER_UPDATED') setTimeout(() => onSession(session), 0); });
  loadCats();
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') loadCats(); });
  addEventListener('online', () => { if (S.loadError){ S.loadError = false; renderList(false); } loadCats(); });
  setInterval(() => { if (document.visibilityState === 'visible') loadCats(); }, 90000);
  if (route === 'admin') setTimeout(() => { if (!S.user) loginSheet('Masuk dengan akun admin untuk membuka panel admin.', 'admin'); }, 1500);
}
}
