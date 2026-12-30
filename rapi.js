/* KamOjek audit fix: onboarding, mobile, bersih merek lain */
(function(){if(window.__kamojAudit)return;window.__kamojAudit=1;
var css=document.createElement('style');css.textContent=`
html,body{overflow-x:hidden!important;max-width:100vw}*{box-sizing:border-box}img{max-width:100%}
button,a,input,select,textarea{min-height:44px}input,select,textarea{font-size:16px!important}
@media(max-width:480px){body{padding-bottom:calc(76px + env(safe-area-inset-bottom))!important}
nav{max-width:100vw!important}}
#kamojOnboard{position:fixed;inset:0;z-index:99999;background:#171717;color:#fff;display:flex;flex-direction:column;align-items:center;padding:calc(18px + env(safe-area-inset-top)) 20px calc(18px + env(safe-area-inset-bottom));overflow-y:auto;font-family:system-ui,Arial,sans-serif}
#kamojOnboard .logo{width:92px;height:92px;object-fit:contain;border-radius:22px;background:#fff;padding:6px}
#kamojOnboard .slides{width:100%;max-width:430px;flex:1;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
#kamojOnboard .slide{min-width:100%;scroll-snap-align:center;text-align:center;padding:10px 6px}
#kamojOnboard .art{font-size:86px;line-height:1.15;color:#39ff6a;text-shadow:0 0 22px #39ff6a55}
#kamojOnboard h1{font-size:clamp(28px,8vw,40px);line-height:1.12;margin:14px 0 10px}
#kamojOnboard p{color:#ddd;font-size:17px;line-height:1.45;margin:0 8px}
#kamojOnboard .dots{display:flex;gap:8px;margin:12px}#kamojOnboard .dot{width:9px;height:9px;border-radius:50%;background:#555}#kamojOnboard .dot.on{background:#39ff6a;width:26px;border-radius:9px}
#kamojOnboard .btn{width:100%;max-width:430px;border:0;border-radius:16px;padding:16px;font-size:17px;font-weight:700;margin-top:12px;cursor:pointer}
#kamojOnboard .google{background:#fff;color:#111}#kamojOnboard .phone{background:#333;color:#fff}
#kamojOnboard .legal{max-width:430px;text-align:center;color:#aaa;font-size:13px;margin-top:16px;line-height:1.5}
#kamojOnboard .legal button{background:none;border:0;color:#fff;text-decoration:underline;min-height:32px;padding:2px;font-size:13px}
#kamojLegal{position:fixed;inset:0;z-index:100000;background:#000c;display:none;align-items:center;justify-content:center;padding:18px}
#kamojLegal .box{background:#fff;color:#111;max-width:430px;max-height:85vh;overflow:auto;border-radius:18px;padding:22px;line-height:1.55}
`;document.head.appendChild(css);
function clean(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var n;while(n=w.nextNode()){if(/indrive/i.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/\(?inDrive style\)?/gi,'KamOjek').replace(/ala inDrive/gi,'KamOjek').replace(/seperti inDrive/gi,'KamOjek').replace(/inDrive/gi,'KamOjek');}}
function legal(t,b){var m=document.getElementById('kamojLegal');m.querySelector('h2').textContent=t;m.querySelector('.isi').textContent=b;m.style.display='flex';}
function onboard(){if(localStorage.getItem('kamoj_onboard_done'))return;if(localStorage.getItem('kamoj_customer_session')||localStorage.getItem('kamoj_session'))return;
var d=document.createElement('div');d.id='kamojOnboard';d.innerHTML=`<img class=logo src="logo-kamoj.png" alt="Logo KamOj resmi"><div class=slides id=kslides>
<section class=slide><div class=art>🛵💚</div><h1>Aplikasi untuk transaksi adil buat Anda</h1><p>Pilih perjalanan yang tepat untuk Anda</p></section>
<section class=slide><div class=art>🛡️✨</div><h1>Keselamatan Anda adalah prioritas kami</h1><p>Pilih pengemudi berdasarkan rating dan info perjalanan</p></section></div>
<div class=dots><span class="dot on"></span><span class=dot></span></div>
<button class="btn google" id=kGoogle><b style="color:#4285f4">G</b>&nbsp; Lanjutkan dengan Google</button>
<button class="btn phone" id=kPhone>Lanjutkan dengan ponsel</button>
<div class=legal>Dengan melanjutkan, Anda menyetujui <button id=kTerms>Ketentuan Penggunaan</button> dan <button id=kPrivacy>Kebijakan Privasi</button> KamOjek.</div>`;
document.body.appendChild(d);
var s=d.querySelector('#kslides');s.addEventListener('scroll',function(){var i=Math.round(s.scrollLeft/s.clientWidth);d.querySelectorAll('.dot').forEach(function(x,j){x.classList.toggle('on',i===j)});});
function done(){localStorage.setItem('kamoj_onboard_done','1');d.remove();clean();}
d.querySelector('#kPhone').onclick=done;
d.querySelector('#kGoogle').onclick=function(){alert('Google Sign-In belum aktif di KamOjek. Anda diarahkan ke login ponsel yang tersedia.');done();};
d.querySelector('#kTerms').onclick=function(){legal('Ketentuan Penggunaan','KamOjek adalah layanan pemesanan perjalanan dan pengiriman lokal. Harga, rute, dan ketersediaan pengemudi ditampilkan sebelum pemesanan. Pengguna wajib memberikan data yang benar, menjaga keamanan PIN, dan tidak menyalahgunakan layanan. Pembayaran tunai/QRIS mengikuti nominal yang disepakati di aplikasi.');};
d.querySelector('#kPrivacy').onclick=function(){legal('Kebijakan Privasi','KamOjek memakai nama, nomor ponsel, lokasi jemput/tujuan, dan riwayat order untuk menjalankan layanan. Data sesi tersimpan di perangkat ini. Lokasi hanya dipakai saat fitur GPS diaktifkan. Hubungi admin KamOjek untuk meminta penghapusan data.');};
var m=document.createElement('div');m.id='kamojLegal';m.innerHTML='<div class=box><h2></h2><p class=isi></p><button onclick="document.getElementById(\'kamojLegal\').style.display=\'none\'" style="width:100%;padding:14px;border:0;border-radius:12px;background:#111;color:#fff;font-weight:700">Tutup</button></div>';document.body.appendChild(m);}
function ready(){clean();onboard();new MutationObserver(function(){clean();}).observe(document.body,{childList:true,subtree:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();})();
/* Beranda dark KamOjek */
(function(){var css=document.createElement('style');css.textContent=`
#kamojHome{position:fixed;left:0;right:0;bottom:calc(64px + env(safe-area-inset-bottom));z-index:9000;background:#171717;color:#fff;border-radius:24px 24px 0 0;padding:14px 16px 16px;font-family:system-ui,Arial;box-shadow:0 -8px 30px #0008}
#kamojHome .veh{display:flex;gap:10px;overflow-x:auto;padding-bottom:8px;scrollbar-width:none}
#kamojHome .veh button{flex:0 0 auto;border:2px solid #333;background:#222;color:#fff;border-radius:16px;padding:10px 14px;font-weight:700}
#kamojHome .veh button.on{background:#1677ff;border-color:#1677ff}
#kamojHome .search{width:100%;background:#2b2b2b;color:#ddd;border:0;border-radius:14px;padding:16px;text-align:left;font-size:16px;margin:6px 0}
#kamojHome .dest{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}#kamojHome .dest button{flex:0 0 auto;background:#262626;color:#fff;border:1px solid #3a3a3a;border-radius:999px;padding:9px 12px}
#kamojGps{position:fixed;left:16px;right:16px;bottom:calc(292px + env(safe-area-inset-bottom));z-index:9001;background:#ff7a00;color:#fff;border:0;border-radius:16px;padding:16px;font-size:17px;font-weight:800;box-shadow:0 8px 24px #0006}
#kamojPickup{position:fixed;top:86px;left:50%;transform:translateX(-50%);z-index:9001;background:#111;color:#fff;border:0;border-radius:14px;padding:12px 16px;font-weight:700;white-space:nowrap}
@media(max-width:430px){#kamojGps{bottom:calc(300px + env(safe-area-inset-bottom))}}
`;document.head.appendChild(css);
function clickText(t){var b=[...document.querySelectorAll('button')].find(function(x){return x.textContent.includes(t)&&!x.closest('#kamojHome')});if(b)b.click();}
function build(){if(document.getElementById('kamojHome'))return;if(!document.body.textContent.includes('PESAN SEKARANG'))return;
var p=document.createElement('button');p.id='kamojPickup';p.textContent='Atur titik penjemputan >';p.onclick=function(){clickText('Lokasi Saya')};document.body.appendChild(p);
var g=document.createElement('button');g.id='kamojGps';g.textContent='Aktifkan pencarian lokasi >';g.onclick=function(){if(!navigator.geolocation){alert('GPS tidak didukung browser ini. Atur titik jemput manual di peta.');return;}navigator.geolocation.getCurrentPosition(function(pos){alert('Lokasi ditemukan: '+pos.coords.latitude.toFixed(5)+', '+pos.coords.longitude.toFixed(5));clickText('Lokasi Saya');},function(){alert('Izin lokasi ditolak. Anda tetap bisa mengatur titik jemput manual di peta.');});};document.body.appendChild(g);
var h=document.createElement('div');h.id='kamojHome';h.innerHTML=`<div class=veh><button class=on>🛵 Motor</button><button>🚗 Mobil</button><button>🛵 Motor Jok Luas</button><button>🚐 6 kursi</button><button>📦 Kurir</button></div><button class=search>🔍 Mau pergi kemana hari ini?</button><div class=dest><button>Bandara Timika</button><button>Pasar Lama Timika</button><button>RSUD Mimika</button><button>Kuala Kencana</button></div>`;document.body.appendChild(h);
h.querySelectorAll('.veh button').forEach(function(b){b.onclick=function(){h.querySelectorAll('.veh button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');var t=b.textContent;if(t.includes('Kurir'))clickText('Kurir');else if(t.includes('Mobil')||t.includes('6 kursi'))clickText('Mobil');else clickText('Motor');};});
h.querySelector('.search').onclick=function(){clickText('Rute')};
h.querySelectorAll('.dest button').forEach(function(b){b.onclick=function(){clickText(b.textContent);};});}
setInterval(build,1500);})();
setInterval(function(){var h=document.getElementById('kamojHome');if(h){var v=h.querySelector('.veh');if(v&&v.children.length>3)v.innerHTML='<button class=on>🛵 Motor</button><button>🚗 Mobil</button><button>📦 Kurir/Paket</button>';}document.querySelectorAll('button,option').forEach(function(b){if(/Jok Luas|6 kursi/.test(b.textContent)&&!b.closest('#kamojHome'))b.remove();});},800);
/* Floating rapi + halaman rute dark */
setInterval(function(){document.querySelectorAll('button').forEach(function(b){var t=b.textContent.trim();if(/^(🆘 SOS|🗺️ Live Map|🔎 Rute|🚗 Mobil|👨✈️ Driver|❌ Batal|🤖 Asisten KamOjek|💬 Chat Driver|🧭 GPS Otomatis.*|📦 Kurir|🔔 Notifikasi.*)$/.test(t)&&getComputedStyle(b).position==='fixed')b.style.display='none';});},700);
(function(){var css=document.createElement('style');css.textContent='#kamojRoute{position:fixed;inset:0;z-index:9500;background:#171717;color:#fff;padding:calc(16px + env(safe-area-inset-top)) 18px calc(16px + env(safe-area-inset-bottom));overflow-y:auto;font-family:system-ui,Arial}#kamojRoute input{width:100%;background:#2b2b2b;color:#fff;border:1px solid #444;border-radius:14px;padding:16px;margin:8px 0;font-size:16px}#kamojRoute .chip{border:0;border-radius:999px;padding:10px 16px;margin:8px 6px 8px 0;font-weight:700}#kamojRoute .sug{width:100%;display:flex;justify-content:space-between;background:#222;color:#fff;border:0;border-bottom:1px solid #333;padding:16px 4px;text-align:left}';document.head.appendChild(css);
document.addEventListener('click',function(e){var s=e.target.closest&&e.target.closest('#kamojHome .search');if(!s)return;e.preventDefault();if(document.getElementById('kamojRoute'))return;var r=document.createElement('div');r.id='kamojRoute';r.innerHTML='<button id=krX style="float:right;background:#333;color:#fff;border:0;border-radius:50%;width:44px;height:44px;font-size:20px">×</button><h1 style="font-size:28px">Masukkan rute Anda</h1><label>Dari</label><input id=krFrom value="Lokasi Anda, Timika"><label>Ke</label><input id=krTo placeholder="Cari tujuan di Timika..." autofocus><div><button class=chip style="background:#fff;color:#111">Disarankan</button><button class=chip style="background:#333;color:#fff">Disimpan</button></div><div id=krList></div>';document.body.appendChild(r);var places=[['Bandara Timika','Mozes Kilangin, Timika','3,2 km'],['Pasar Lama Timika','Jl. Yos Sudarso, Timika','1,4 km'],['RSUD Mimika','Jl. Belibis, Timika','2,8 km'],['Kuala Kencana','Kuala Kencana, Mimika','12 km']];function render(q){r.querySelector('#krList').innerHTML=places.filter(function(p){return p[0].toLowerCase().includes((q||'').toLowerCase())}).map(function(p){return '<button class=sug data-n="'+p[0]+'"><span>📍 <b>'+p[0]+'</b><br><small style="color:#aaa">'+p[1]+'</small></span><span>'+p[2]+' 🔖</span></button>'}).join('');r.querySelectorAll('.sug').forEach(function(b){b.onclick=function(){r.remove();var t=[...document.querySelectorAll('button')].find(function(x){return x.textContent.includes(b.dataset.n)});if(t)t.click();};});}render('');r.querySelector('#krTo').oninput=function(){render(this.value)};r.querySelector('#krX').onclick=function(){r.remove()};},true);})();

setInterval(function(){var i=document.querySelector('#kamojOnboard .logo');if(i&&!i.src.includes('WhatsApp'))i.src='WhatsApp_Image_2026-06-16_at_13.15.25.jpeg';},500);

