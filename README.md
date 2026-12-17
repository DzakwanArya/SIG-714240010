
# Peta Kawasan Kampus ULBI — Dzakwan Arya

Website peta interaktif menggunakan CrootJS map.js dan satu file GeoJSON.

## Struktur
- `index.html`: struktur halaman
- `style.css`: tampilan website
- `main.js`: pembuatan peta dan pengelolaan layer
- `data/714240010_DzakwanArya.geojson`: data spasial

## Deploy GitHub Pages
1. Upload seluruh isi folder ini ke root repository GitHub (bukan folder luarnya).
2. Buka **Settings → Pages**.
3. Pada **Build and deployment**, pilih **Deploy from a branch**.
4. Pilih branch `main`, folder `/(root)`, lalu klik **Save**.
5. Tunggu proses deployment, kemudian buka URL yang ditampilkan GitHub.

## Catatan
GeoJSON yang disertakan merupakan data konseptual dan perlu diverifikasi dengan survei/digitasi lapangan sebelum dianggap sebagai data ukur resmi.

Peta dasar menggunakan layanan OpenStreetMap. Modul peta diimpor dari:
`https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.16/map.js`
# SIG-714240010

