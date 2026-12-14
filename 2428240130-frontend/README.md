# 2428240130-frontend

Frontend React (Vite) untuk Kuis 2, Kuis 3, dan Tugas 4 — Pengembangan Aplikasi Web II.
Mengonsumsi API Tugas 3 (Task Manager: Express + MongoDB + JWT).

**Nama:** Aqila Nike Indriani • **NIM/NPM:** 2428240130 • **Kelas:** SI5C

## Menjalankan

1. Backend Tugas 3 berjalan di `http://localhost:3000` dengan `.env`: `PORT=3000`, `CORS_ORIGIN=http://localhost:5173`, `JWT_SECRET=...`
2. Di folder ini:
   ```bash
   npm install
   cp .env.example .env     # Windows: copy .env.example .env
   npm run dev
   ```
3. Buka http://localhost:5173

## Cakupan

| Tugas | Isi | Lokasi |
|---|---|---|
| Kuis 2 – Build tools | Vite, routing, `.env` (`VITE_*`), `vite.config.js` (alias `@`, port 5173), tampil data API | `vite.config.js`, `src/App.jsx`, `src/config.js`, `src/pages/Kategori.jsx`, `src/pages/Tugas.jsx` |
| Kuis 3 – Form & validasi | Form register dan form tugas, validasi sisi klien, state bersarang (`catatan.0.teks`) | `src/pages/Register.jsx`, `src/pages/TugasForm.jsx`, `src/utils/nested.js` |
| Tugas 4 – Axios & JWT | Login, token disimpan dan dikirim otomatis (interceptor), halaman wajib login, CRUD, hapus khusus admin | `src/api/axios.js`, `src/context/AuthContext.jsx`, `src/components/ProtectedRoute.jsx`, `src/pages/Login.jsx`, `src/pages/Tugas.jsx` |

## Rute dan hak akses

| Path | Akses |
|---|---|
| `/`, `/kategori`, `/tugas`, `/login`, `/register` | Publik |
| `/profil`, `/tugas/tambah`, `/tugas/:id/edit` | Wajib login |
| Tombol **Hapus** di tabel tugas | Hanya **admin** |

Aturan yang sama ditegakkan backend: `POST` dan `PUT /tasks` butuh login, `DELETE /tasks/:id` hanya admin.

## Membuat akun admin

Daftar lewat halaman Daftar, lalu di folder backend jalankan `node buatAdmin.js username_anda`, kemudian Keluar dan Masuk lagi.
