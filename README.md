# Portofolio Suria Syaputra Margolang

Website portofolio satu halaman dengan tema **dark neon ungu-biru**, responsif, dan tanpa framework/library eksternal.

## Cara membuka

Buka `index.html` langsung di browser, atau jalankan server statis lokal:

```bash
python -m http.server 8000
```

Lalu kunjungi `http://localhost:8000`.

## Struktur file

| File | Fungsi |
| --- | --- |
| `index.html` | Seluruh konten dan struktur halaman |
| `styles.css` | Desain, layout responsif, dan animasi |
| `script.js` | Interaksi (typing effect, filter proyek, modal, slider, form, dll.) |
| `learning-journey.html` | Halaman **Learning Journey** untuk sertifikat dan perjalanan belajar |
| `assets/foto-suria.svg` | Foto placeholder di hero — ganti dengan foto Anda |
| `robots.txt` | Konfigurasi dasar untuk mesin pencari saat deploy |

## Bagian yang perlu diganti

Semua data saat ini masih **contoh**. Sebelum dipakai, ubah bagian berikut di `index.html`:

1. **Email & WhatsApp** — email `syaputrasuria@gmail.com` (muncul di hero, about, kontak, dan `script.js` pada bagian form `mailto:`); WhatsApp `081376944172` dengan link `https://wa.me/6281376944172`.
2. **Link sosial** — GitHub, LinkedIn, dan Instagram `@ww_lung1` (`https://www.instagram.com/ww_lung1`); GitHub dan LinkedIn tinggal diisi akun Anda.
3. **Foto profil** — `assets/foto-suria.jpg` dipakai di kartu hero (`.photo-img`) dan halaman Tentang (`.about-photo`). Ganti file tersebut dengan foto Anda (tetap beri nama `foto-suria.jpg`). Rasio yang disarankan 4:5 portrait. Kalau memakai nama file lain, update kedua `src` di `index.html`. `assets/foto-suria.svg` tetap disimpan sebagai placeholder cadangan.
4. **Proyek** — tiap `<article class="project-card">` memiliki atribut `data-title`, `data-type`, `data-year`, `data-role`, `data-desc`, `data-detail`, `data-tags`, dan `data-art`. Edit atribut tersebut untuk mengganti isi modal detail.
5. **Pengalaman & testimoni** — ubah teks di bagian `#experience` dan `#testimonials`.
6. **Skill** — ubah `data-level` pada elemen `.skill` (0–100) di bagian `#about`.

## Warna

Warna utama ada di variabel CSS paling atas `styles.css`:

```css
--purple: #8b5cf6;
--blue: #4f7cff;
--cyan: #22d3ee;
--gradient: linear-gradient(115deg, #a78bfa, #7c6cff, #4f9dff, #22d3ee);
```

## Deploy

Folder ini bisa langsung diunggah ke GitHub Pages, Netlify, Vercel, atau hosting statis lain. Pastikan file `index.html`, `learning-journey.html`, `styles.css`, `script.js`, dan folder `assets/` berada dalam repository. `.nojekyll` sudah disertakan agar GitHub Pages tidak memproses situs dengan Jekyll.

### Publish publik ke GitHub Pages

1. Buat repository **public** bernama `portfolio-suria` di GitHub (jangan centang "Add a README file").
2. Push repository ini ke branch `main`.
3. GitHub → **Settings → Pages → Build and deployment**.
4. Pilih **Deploy from a branch**, lalu **Branch: main** dan **Folder: / (root)**, klik **Save**.
5. Tunggu 1–2 menit. Link shareable-nya:
   `https://USERNAME.github.io/portfolio-suria/`

Ganti `USERNAME` dengan username GitHub Anda.

## Catatan

Form kontak menggunakan `mailto:`—yakni membuka aplikasi email pengunjung dengan pesan yang sudah terisi. Jika ingin form benar-benar mengirim tanpa membuka aplikasi email, hubungkan ke layanan seperti Formspree, Getform, atau backend sendiri.
