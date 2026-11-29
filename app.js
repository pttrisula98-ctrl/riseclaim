const $=i=>document.getElementById(i);
document.querySelectorAll('nav a').forEach(a=>{const p=location.pathname,h=a.getAttribute('href');if(h===p||(h!=='/'&&p.startsWith(h.replace(/\/$/,'')+'/'))||(h==='/panduan/'&&p.startsWith('/panduan'))||(h==='/alat/batas-klaim.html'&&p.startsWith('/alat/')))a.setAttribute('aria-current','page')});
if($('d')&&$('n')){const d=$('d'),n=$('n'),o=$('out');d.value=new Date().toLocaleDateString('sv-SE');
const u=()=>{if(!d.value||!(+n.value>0)){o.textContent='Isi tanggal dan batas hari.';return}
const x=new Date(d.value+'T00:00:00');x.setDate(x.getDate()+Math.floor(+n.value));const t=new Date();t.setHours(0,0,0,0);const s=Math.round((x-t)/864e5);
o.textContent='Batas akhir: '+x.toLocaleDateString('id-ID',{dateStyle:'full'})+'. '+(s>0?'Sisa '+s+' hari.':s===0?'Hari ini hari terakhir.':'Sudah lewat '+(-s)+' hari. Tetap coba ajukan dan tanyakan kebijakannya.')};
d.oninput=n.oninput=u;u()}
if($('cp')){const ids=['a','b','c','e','f','g','h'];
const u=()=>{const v=Object.fromEntries(ids.map(i=>[i,$(i).value.trim()||'…']));
$('out').textContent=`Kepada Yth. Layanan Pelanggan ${v.c}\n\nSaya ${v.a} mengajukan klaim untuk paket dengan nomor resi ${v.b}. Paket berstatus terkirim pada ${v.e}, tetapi paket tersebut ${v.g}.\n\nKronologi: ${v.h}\n\nNilai barang: Rp${v.f}. Saya melampirkan foto, video, dan tangkapan layar status pelacakan sebagai bukti. Mohon klaim ini diproses dan saya diberi tahu perkembangannya.\n\nTerima kasih.\n${v.a}`};
ids.forEach(i=>$(i).oninput=u);u();
$('cp').onclick=()=>{try{navigator.clipboard.writeText($('out').textContent);$('cp').textContent='Tersalin'}catch(e){$('cp').textContent='Salin manual'}}}
