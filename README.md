# Miaw Everywhere

Peta kucing komunitas: tandai kucing yang kamu temui, kumpulkan Koleksi, dan bantu kucing yang butuh pertolongan. Dimulai dari Ternate, Maluku Utara.

## Isi repo

| Path | Isi |
|---|---|
| `index.html` | Halaman aplikasi (satu halaman) |
| `assets/app.js` | Seluruh logika aplikasi |
| `assets/app.css` | Tampilan |
| `assets/regions.js` | Daftar provinsi dan kota/kabupaten Indonesia (idn-area-data, ODbL) |
| `assets/vendor/leaflet/` | Leaflet 1.9.4 untuk peta (BSD-2-Clause) |
| `assets/fonts/` | Poppins dan Nunito (SIL Open Font License) |
| `vercel.json` | Rute `/privasi`, `/hapus-akun`, `/admin` dan header keamanan |

Tidak ada langkah build. Vercel menyajikan file apa adanya.

## Menjalankan di komputer

Buka folder ini dengan server statis apa saja, misalnya:

```bash
npx serve .
```

## Status

Versi ini masih menyimpan data di browser masing-masing pengguna (data contoh). Versi berikutnya tersambung ke Supabase untuk database, login Google, dan penyimpanan foto.

## Keamanan

- Jangan pernah menaruh **service_role key** Supabase atau **Google Client Secret** di repo ini.
- Anon (public) key Supabase aman berada di kode; yang melindungi data adalah aturan Row Level Security di database.
