# Fathurrahman Firdaus Portfolio — Refactored

Struktur dipisahkan tanpa mengubah fitur utama portfolio.

## Struktur
- `index.html` — struktur halaman, section, modal, dan form.
- `css/style.css` — seluruh CSS dari versi sebelumnya.
- `js/config.js` — konfigurasi EmailJS dan Firebase.
- `js/data.js` — seed data, cache, Firebase/localStorage data layer.
- `js/render.js` — render Projects, Docs, Experience, Skills, Education, Certification, Profile.
- `js/admin.js` — login admin, modal, CRUD, edit profil/beranda.
- `js/features.js` — mobile nav, ID/EN, theme, view counter, QR, EmailJS contact, event handlers.

## Deploy
Upload seluruh folder ini, bukan hanya `index.html`.
Pastikan `index.html`, folder `css/`, dan folder `js/` berada pada level yang sama.

## Catatan
- Firebase config dan EmailJS Public Key/Service ID/Template ID tetap di frontend.
- Jangan masukkan EmailJS Private Key ke frontend.
- `og-preview.jpg` berada di root direktori sesuai URL Open Graph (`https://fathur-portofolio.web.app/og-preview.jpg`).
