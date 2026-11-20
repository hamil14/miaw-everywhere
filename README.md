# Miaw Everywhere

Peta kucing komunitas: tandai kucing yang kamu temui, kumpulkan Koleksi, dan bantu kucing yang butuh pertolongan. Dimulai dari Ternate, Maluku Utara.

## Isi repo

| Path | Isi |
|---|---|
| `index.html` | Halaman aplikasi (satu halaman) |
| `assets/config.js` | Alamat Supabase, anon key, email kontak |
| `assets/app.js` | Seluruh logika aplikasi |
| `assets/app.css` | Tampilan |
| `assets/regions.js` | Provinsi dan kota/kabupaten Indonesia (idn-area-data, ODbL) |
| `assets/vendor/` | Leaflet 1.9.4 (peta) dan supabase-js 2.118.0 |
| `assets/fonts/` | Poppins dan Nunito (SIL Open Font License) |
| `supabase/schema.sql` | Seluruh database: tabel, aturan keamanan, batas harian, penyimpanan foto |
| `supabase/tests/` | Tes keamanan database (dijalankan di PostgreSQL lokal) |
| `vercel.json` | Rute `/privasi`, `/hapus-akun`, `/admin` dan header keamanan |

Tidak ada langkah build. Vercel menyajikan file apa adanya, dan setiap push ke `main` langsung terbit.

## Menyiapkan dari nol

1. **Supabase**: buat project (region Singapore). Buka **SQL Editor → New query**, tempel seluruh isi `supabase/schema.sql`, lalu **Run**.
2. **Login Google**: di Google Cloud Console buat OAuth Client ID tipe *Web application* dengan Authorized redirect URI `https://<project-ref>.supabase.co/auth/v1/callback`. Tempel Client ID dan Client Secret di Supabase **Authentication → Sign In / Providers → Google**.
3. **Supabase → Authentication → URL Configuration**: Site URL = alamat situs (mis. `https://miaw-everywhere.vercel.app`), dan tambahkan `https://miaw-everywhere.vercel.app/**` di Redirect URLs.
4. Matikan provider **Email** di Supabase (Authentication → Providers) supaya akun hanya bisa dibuat lewat Google.
5. Isi `SUPABASE_URL` dan `SUPABASE_ANON_KEY` di `assets/config.js`, lalu push.
6. Setelah login pertama di aplikasi, jadikan dirimu admin lewat SQL Editor:
   ```sql
   update public.profiles set is_admin = true where username = 'username_kamu';
   ```

## Aturan yang dijaga database

- Setiap orang hanya bisa menambah, menghapus, dan mengubah datanya sendiri. Admin bisa menghapus konten yang dilaporkan.
- Poin dihitung oleh database: +20 per kucing baru, +10 per momen (sekali per kucing per hari).
- Batas harian: 10 kucing, 30 momen, 20 laporan per orang (dihitung dari log, jadi menghapus postingan tidak mengembalikan jatah).
- Konten yang dilaporkan 3 orang berbeda disembunyikan otomatis sampai admin memutuskan.
- Foto: JPEG maksimal 1 MB, hanya ke folder milik sendiri.
- Email dan domisili pengguna tidak bisa dibaca orang lain.

## Keamanan

- Jangan pernah menaruh **service_role / secret key** Supabase atau **Google Client Secret** di repo ini.
- Anon (publishable) key Supabase memang dibuat untuk berada di kode; yang melindungi data adalah aturan Row Level Security di `schema.sql`.
- Aktifkan verifikasi dua langkah (2FA) di akun GitHub, Vercel, Supabase, dan Google.

## Menjalankan di komputer

```bash
npx serve .
```

Tes keamanan database (butuh PostgreSQL 16 dan `pip install psycopg[binary]`):

```bash
createdb miaw && psql -d miaw -f supabase/tests/supabase_stub.sql -f supabase/schema.sql
MIAW_TEST_DSN="dbname=miaw" python3 supabase/tests/security_test.py
```
