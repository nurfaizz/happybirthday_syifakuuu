/* =====================================================
   ✏️  BAGIAN YANG BISA KAMU UBAH
   ===================================================== */
const CONFIG = {
  nama: "Syifa",
  umur: 23,
  musik: "ssstik.io_1797349005400.mp3",
  teksGerbang: "Ada kado spesial buat Syifa. Buka ya, jangan dipelototin doang 👀",
  keinginan: "Semoga keinginanmu terkabul, kecuali yang minta traktiran ke aku 😆",
  emojiMelayang: ["🎈","🎉","🎂","💖","✨","🍰","🥳"],

  foto: [
    { src: "foto1.png", caption: "kamu hebat syiff, bisa nyelesain apa yang kamu mulai!!" },
    { src: "foto2.png", caption: "btw ini cantik amayy." },
    { src: "foto3.png", caption: "liatin apasiii cogan?" },
    { src: "foto4.png", caption: "jangan panggil aku anak kecil paman umur aku udah 23" },
    { src: "foto5.png", caption: "Kasian photobox sendirian wkwk" },
    { src: "foto6.png", caption: "Kita kayaknya cocok dehhh ahahha canda" }
  ],
  // Perjalanan kita: ganti dengan kenangan asli kalian berdua (tanggal, tempat, kejadian)
  kenangan: [
    { waktu: "Awal kita kenal", judul: "Dulu kita belum sedekat ini",
      teks: "Waktu itu kita cuma dua orang yang belum tahu bakal kayak gini. faizz gak nyangka, syifa jadi salah satu orang yang paling faizz syukuri." },
    { waktu: "Hari-hari biasa", judul: "Hal kecil yang paling faizz inget",
      teks: "Ketawa tawa gak jelas, pas makan bareng, curhat sampai lupa waktu ternyata dah mau kerja wkwk. Ternyata hal-hal kecil itu yang paling faizz rinduin sii kalau lagi gak ada." },
    { waktu: "Yang jarang faizz bilang", judul: "Sebeneernya takut kehilangan",
      teks: "Kamu Tau ngga, diam-diam klo ngobrol faiz suka natap wajah syifa lebih lama? Karna faizz takut bngt klo misalnya nanti asing nih, setidaknya faizz udah puas liat wajah syifa yang buat diri faiz tenang pada saat menatapnya." },
    { waktu: "Hari ini", judul: "Kamu nambah umur, aku nambah alasan bersyukur",
      teks: "Semoga kamu selalu dikelilingi orang yang sayang sama kamu, setulus kamu sayang sama orang lain (semoga sama aku)wkwkwk. 🤍" }
  ],
  ramalan: [
    "Tahun ini kamu bakal punya pacar baru. inisialnya F.",
    "Ada orang yang bakal traktir kamu makan. Kayaknya faizz. Kayaknya.",
    "Kamu bakal sukses, asal jangan tidur lagi kalo abis  shubuh.",
    "Tahun ini kamu makin cantik, makin pintar, dan makin banyak ngutang obrolan yg belum diceritain."
  ],
  // Kartu gosok: tulis pesan baper + receh versi kamu
  kartuBaper: [
    "Makasih udah tetap ada waktu aku lagi gak asik. Padahal aku sering banget gak asik 🥹",
    "Kalau dunia lagi nyebelin, aku tinggal ingat: masih ada Syifa. Udah, itu aja. Jangan geer.",
    "Aku mungkin sering ngeledek kamu, tapi diam-diam aku bangga banget punya teman kayak kamu 💖",
    "Semoga orang yang bikin kamu nangis tahun lalu, tahun ini kena sinyal lemot terus 😤",
    "Kamu tuh rumah kedua buat curhat. Cuma bedanya, rumahnya suka ngomel.",
    "Apa pun yang terjadi nanti, aku yang pertama bakal bilang: 'tenang, ada aku.' (sambil bawa gorengan)"
  ],
  ucapan:
`Syifa, selamat ulang tahun ya! 🎉

Makasih udah jadi teman yang selalu ada, Semoga tahun ini penuh hal baik, rezekinya lancar, dan senyummu semakin lebar.
Love you, sahabatku/crush nii? wkwkw 💖`
};

/* =====================================================
   ⚙️  KODE UTAMA (aman dibiarkan)
   ===================================================== */
const $ = (id) => document.getElementById(id);
const bgm = $("bgm"); bgm.src = CONFIG.musik;
const pick = (a) => a[Math.floor(Math.random()*a.length)];

$("gateText").textContent = CONFIG.teksGerbang;
document.querySelectorAll(".n2").forEach(e => e.textContent = CONFIG.nama);
$("ucapan").textContent = CONFIG.ucapan;

// Emoji melayang di background
$("floaties").innerHTML = Array.from({length:14},()=>
  `<span style="left:${Math.random()*100}%;font-size:${1.4+Math.random()*1.6}rem;animation-duration:${9+Math.random()*10}s;animation-delay:${-Math.random()*15}s">${pick(CONFIG.emojiMelayang)}</span>`).join("");

// Galeri + lightbox
const ph = "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><rect width='400' height='400' fill='#6fd3ff'/><text x='200' y='230' font-size='140' text-anchor='middle'>📷</text></svg>`);
$("gallery").innerHTML = CONFIG.foto.map((f,i) =>
  `<figure class="polaroid" data-i="${i}"><img src="${f.src}" alt="${f.caption}" loading="lazy" onerror="this.onerror=null;this.src='${ph}'"><p>${f.caption}</p></figure>`).join("");
$("gallery").onclick = (e) => {
  const fig = e.target.closest(".polaroid"); if(!fig) return;
  const lb = $("lightbox");
  lb.querySelector("img").src = fig.querySelector("img").src;
  lb.querySelector("p").textContent = fig.querySelector("p").textContent;
  lb.hidden = false;
};
$("lightbox").onclick = () => $("lightbox").hidden = true;

// Perjalanan kita (muncul pelan saat di-scroll)
$("timeline").innerHTML = CONFIG.kenangan.map(k =>
  `<div class="tl"><small>${k.waktu}</small><h3>${k.judul}</h3><p>${k.teks}</p></div>`).join("");
const tls = document.querySelectorAll(".tl");
if("IntersectionObserver" in window){
  const io = new IntersectionObserver((es) => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add("show"); io.unobserve(e.target); } }), {threshold:.3});
  tls.forEach(t => io.observe(t));
} else tls.forEach(t => t.classList.add("show"));

// Musik
const musicBtn = $("musicBtn");
const setPlaying = (on) => musicBtn.classList.toggle("playing", on);
musicBtn.onclick = () => bgm.paused ? bgm.play().then(()=>setPlaying(true)).catch(()=>{}) : (bgm.pause(), setPlaying(false));

// Buka kado
function openGift(){
  $("gate").classList.add("hide");
  $("main").hidden = false; musicBtn.hidden = false;
  bgm.play().then(()=>setPlaying(true)).catch(()=>{});
  burst(180); typeTitle(); countAge(); kartuBaru();
}
$("giftBtn").onclick = openGift;
$("giftBtn").onkeydown = (e) => { if(e.key==="Enter"||e.key===" ") openGift(); };

// Efek ketik judul
function typeTitle(){
  const t = `Selamat ulang tahun, ${CONFIG.nama}!`; let i = 0;
  const id = setInterval(()=>{ $("typed").textContent = t.slice(0,++i); if(i>=t.length) clearInterval(id); }, 70);
}
// Hitung umur (dengan drama)
function countAge(){
  let n = 0; $("ageBar").style.width = "100%";
  const id = setInterval(()=>{
    $("ageNum").textContent = ++n;
    if(n>=CONFIG.umur){ clearInterval(id);
      $("ageText").textContent = `Resmi umur ${CONFIG.umur}. Tidak bisa di-refund, tidak bisa di-undo.`; }
  }, 2000/CONFIG.umur);
}

// Lilin
const nLilin = Math.min(CONFIG.umur, 5);
$("candles").innerHTML = '<span class="candle">🕯️</span>'.repeat(nLilin);
function padam(){
  document.querySelectorAll(".candle").forEach((c,i)=>setTimeout(()=>c.classList.add("off"), i*250));
  setTimeout(()=>{ burst(220); $("wishText").textContent = CONFIG.keinginan; }, nLilin*250);
}
$("blowBtn").onclick = padam;
// Tiup lewat mikrofon
$("micBtn").onclick = async () => {
  try{
    const stream = await navigator.mediaDevices.getUserMedia({audio:true});
    const ac = new (window.AudioContext||window.webkitAudioContext)();
    const an = ac.createAnalyser(); an.fftSize = 512;
    ac.createMediaStreamSource(stream).connect(an);
    const buf = new Uint8Array(an.fftSize);
    $("wishText").textContent = "Ayo tiup ke mic HP-nya! 💨";
    (function cek(){
      an.getByteTimeDomainData(buf);
      let s = 0; for(const v of buf) s += (v-128)**2;
      if(Math.sqrt(s/buf.length) > 30){ stream.getTracks().forEach(t=>t.stop()); padam(); }
      else requestAnimationFrame(cek);
    })();
  }catch{ $("wishText").textContent = "Mic gak diizinkan. Pakai tombol 'Males' aja ya 😆"; }
};

// Ramalan
$("crystal").onclick = () => {
  const c = $("crystal"); c.classList.remove("go"); void c.offsetWidth; c.classList.add("go");
  $("fortune").textContent = pick(CONFIG.ramalan);
};

// Kartu gosok
const sc = $("scratch"), sctx = sc.getContext("2d");
let kartuIdx = 0, gosok = false, tuntas = false, gerak = 0;
function kartuBaru(){
  const box = sc.parentElement;
  sc.width = box.clientWidth; sc.height = box.clientHeight;
  sc.style.opacity = 1; sc.style.pointerEvents = "auto"; tuntas = false; gerak = 0;
  $("nextCard").hidden = true;
  $("scratchText").textContent = CONFIG.kartuBaper[kartuIdx++ % CONFIG.kartuBaper.length];
  sctx.globalCompositeOperation = "source-over";
  const g = sctx.createLinearGradient(0, 0, sc.width, sc.height);
  g.addColorStop(0, "#ff5fa2"); g.addColorStop(1, "#ffe14d");
  sctx.fillStyle = g; sctx.fillRect(0, 0, sc.width, sc.height);
  sctx.fillStyle = "#3b1245"; sctx.textAlign = "center";
  sctx.font = "800 22px Nunito, sans-serif"; sctx.fillText("Gosok di sini 👆", sc.width/2, sc.height/2 - 4);
  sctx.font = "600 15px Nunito, sans-serif"; sctx.fillText("(awas baper)", sc.width/2, sc.height/2 + 22);
}
function gosokDi(e){
  if(!gosok || tuntas) return;
  const r = sc.getBoundingClientRect();
  sctx.globalCompositeOperation = "destination-out";
  sctx.beginPath(); sctx.arc(e.clientX - r.left, e.clientY - r.top, 24, 0, 7); sctx.fill();
  if(++gerak % 6 === 0) cekGosok();
}
function cekGosok(){
  const d = sctx.getImageData(0, 0, sc.width, sc.height).data;
  let bersih = 0, total = 0;
  for(let i = 3; i < d.length; i += 32){ total++; if(d[i] === 0) bersih++; }
  if(bersih/total > .5){
    tuntas = true; sc.style.opacity = 0; sc.style.pointerEvents = "none";
    burst(90); $("nextCard").hidden = false;
  }
}
sc.addEventListener("pointerdown", e => { gosok = true; sc.setPointerCapture(e.pointerId); gosokDi(e); });
sc.addEventListener("pointermove", gosokDi);
["pointerup","pointercancel"].forEach(ev => sc.addEventListener(ev, () => gosok = false));
$("nextCard").onclick = kartuBaru;

// Tombol "Gak mau" yang kabur
const noBtn = $("noBtn"), candaan = ["Eits, salah pencet 😏","Tombolnya lagi malu","Gak bisa, udah takdir","Dibilang gak bisa 😤","Nyerah aja, Syif"]; let k = 0;
function kabur(e){
  if(e) e.preventDefault();
  noBtn.classList.add("run");
  noBtn.style.left = Math.random()*(innerWidth-noBtn.offsetWidth-20)+10+"px";
  noBtn.style.top = Math.random()*(innerHeight-noBtn.offsetHeight-20)+10+"px";
  $("finalText").textContent = candaan[k++ % candaan.length];
}
noBtn.addEventListener("mouseenter", kabur);
noBtn.addEventListener("pointerdown", kabur);
$("yesBtn").onclick = () => { burst(260); $("finalText").textContent = `Jawaban yang benar! Selamat ulang tahun, ${CONFIG.nama}! 🎉`; };

// Confetti
const cv = $("confetti"), ctx = cv.getContext("2d"); let parts = [];
const resize = () => { cv.width = innerWidth; cv.height = innerHeight; };
addEventListener("resize", resize); resize();
const warna = ["#ff5fa2","#ffe14d","#6fd3ff","#8af0c2","#3b1245"];
function burst(n){
  const start = parts.length === 0;
  for(let i=0;i<n;i++) parts.push({x:innerWidth/2,y:innerHeight/3,vx:(Math.random()-.5)*16,vy:Math.random()*-14-2,
    s:Math.random()*8+4,c:pick(warna),r:Math.random()*6,vr:(Math.random()-.5)*.3});
  if(start) loop();
}
function loop(){
  ctx.clearRect(0,0,cv.width,cv.height);
  parts.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle=p.c;ctx.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);ctx.restore();});
  parts = parts.filter(p=>p.y<cv.height+20);
  parts.length ? requestAnimationFrame(loop) : ctx.clearRect(0,0,cv.width,cv.height);
}