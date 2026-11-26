# Website Company Profile Dubidu

Website statis (HTML + CSS + JS biasa, tanpa build). Responsif untuk HP, tablet, dan desktop.

## Halaman
- `index.html` — Beranda: hero slider, layanan, smart matching, bidang kebutuhan, cara kerja, aplikasi (QR + mockup HP), mitra, Dubidu Plus, FAQ
- `tentang.html` — Tentang Kami: cerita, visi & misi, nilai, tim, perjalanan
- `mitra.html` — Jadi Mitra: untuk shadow teacher & psikolog, alur verifikasi, FAQ mitra
- `style.css` — tampilan (warna & font mengikuti aplikasi Dubidu)
- `script.js` — link download, slider, menu, animasi
- `assets/` — logo, maskot, ilustrasi, foto (diambil dari repo aplikasi, sudah dikompres)

Header & footer sama di ketiga halaman. Kalau mengubah menu/footer, ubah di ketiga file.

## Pengaturan (bagian atas `script.js`)
```js
const CONFIG = {
  androidUrl: 'https://...',  // link Play Store atau file .apk
  iosUrl: '',                 // isi kalau sudah ada di App Store
  instagramUrl: '',           // isi untuk memunculkan ikon Instagram di footer
  slideInterval: 6000,        // jeda slide hero (ms)
};
```

Tombol "Download" otomatis menyesuaikan perangkat:
- **Android** → langsung ke link download
- **iPhone** → App Store, atau popup "segera hadir" kalau `iosUrl` kosong
- **Laptop/PC** → ke bagian download yang punya **QR code** untuk di-scan dengan HP

## Coba di komputer
```bash
python3 -m http.server 5173 --directory dubidu-website
```
Lalu buka http://localhost:5173

## Online-kan (gratis)
- **Vercel**: `npx vercel dubidu-website`
- **Netlify**: drag & drop folder `dubidu-website` ke https://app.netlify.com/drop
- **GitHub Pages**: taruh isi folder di repo, aktifkan Pages di Settings
