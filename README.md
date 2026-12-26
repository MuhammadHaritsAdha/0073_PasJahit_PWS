# PasJahit (Backend REST API)

Layanan Backend REST API untuk aplikasi manajemen usaha jahit **PasJahit** berbasis **Node.js**, **Express.js**, **Sequelize ORM**, dan **PostgreSQL** di Supabase, dengan autentikasi **JWT** (*Access Token* dan *Refresh Token*), otorisasi berbasis peran (`admin` dan `tailor`), serta dokumentasi interaktif **OpenAPI 3.0 / Swagger UI**. Proyek akhir mata kuliah **Pengembangan Web Service 2026**.

- **Mahasiswa:** Muhammad Harits Adha (NIM `20240140073`)
- **Repositori Backend:** [0073_PasJahit_PWS](https://github.com/MuhammadHaritsAdha/0073_PasJahit_PWS)
- **Repositori Mobile (Android):** [0073_PasJahit](https://github.com/MuhammadHaritsAdha/0073_PasJahit)
- **Live API (Vercel):** https://0073pasjahitpws.vercel.app
- **Swagger UI:** https://0073pasjahitpws.vercel.app/api-docs
- **Chatbot UI (Asisten PasJahit):** https://0073pasjahitpws.vercel.app/chat

---

## 1. Ringkasan Fitur & Endpoint

| No | Modul | Base Endpoint | Metode | Peran |
| :-: | :--- | :--- | :--- | :--- |
| 1 | Health Check | `/api/health` | `GET` | Publik |
| 2 | Dokumentasi API (Swagger UI) | `/api-docs` | `GET` | Publik |
| 3 | Autentikasi (Login, Refresh Token, Logout) | `/api/auth` | `POST` | Publik (`login`, `refresh`, `logout`) |
| 4 | Manajemen Karyawan (`users`) | `/api/users` | `GET`, `POST`, `PUT`, `DELETE` | Admin |
| 5 | Manajemen Pelanggan (`customers`) | `/api/customers` | `GET`, `POST`, `PUT`, `DELETE` | Admin, Tailor (hapus: Admin) |
| 6 | Katalog Model Pakaian (`garment_models`) | `/api/garment-models` | `GET`, `POST`, `PUT`, `DELETE` | Admin (CRUDS); Tailor (baca dan cari) |
| 7 | Manajemen Pesanan & Ukuran Tubuh (`orders`) | `/api/orders` | `GET`, `POST`, `PUT`, `DELETE` | Admin, Tailor (hapus & ubah harga: Admin) |
| 8 | Manajemen Jadwal Fitting (`fittings`) | `/api/fittings` | `GET`, `POST`, `PUT`, `DELETE` | Admin, Tailor (hapus: Admin) |

---

## 2. Status Pengembangan

**Legenda:** ✅ Selesai | 🚧 Sedang dikerjakan | ⬜ Belum dimulai

| Modul / Komponen | Status | Catatan |
| :--- | :-: | :--- |
| Setup proyek Express.js, Vercel & Sequelize CLI | ✅ | `index.js` di root, `vercel.json`, `.sequelizerc`, `config/config.js`, `config/db.js`. |
| Skema database & 6 model Sequelize terpisah | ✅ | `database/schema.sql`, `database/seed.js`, 6 model di `models/` + relasi di `models/index.js`. |
| Autentikasi JWT, Refresh Token & Role Middleware | ✅ | `utils/token.js`, `middleware/auth.js`, `controllers/authController.js`, `routes/authRoutes.js`. |
| CRUDS Karyawan (`/api/users`) | ✅ | Khusus `admin` (`controllers/userController.js`, `routes/userRoutes.js`). |
| CRUDS Pelanggan (`/api/customers`) | ✅ | `controllers/customerController.js`, `routes/customerRoutes.js`. |
| CRUDS Model Pakaian (`/api/garment-models`) | ✅ | `controllers/garmentModelController.js`, `routes/garmentModelRoutes.js`. |
| CRUDS Pesanan (`/api/orders`) | ✅ | `controllers/orderController.js`, `routes/orderRoutes.js`. |
| CRUDS Fitting (`/api/fittings`) | ✅ | `controllers/fittingController.js`, `routes/fittingRoutes.js`. |
| Dokumentasi OpenAPI 3.0 & Swagger UI | ✅ | Dipisah ke `docs/openapi.json` dan `docs/swagger.js`, tersedia di `/api-docs`. |
| Chatbot Asisten PasJahit (`POST /api/chat`, `GET /chat`) | ✅ | API, UI `public/chat.html` dan `public/chat.css`, serta dokumentasi `POST /api/chat` di Swagger UI. |
| Validasi Input Ketat | ✅ | Helper terpusat `utils/validators.js` diterapkan pada seluruh controller: validasi nama, email, role, nomor HP, harga, ukuran tubuh, URL gambar, tanggal fitting, dan batas catatan. |

---

## 3. Progress Mingguan

Berikut adalah linimasa pengembangan repositori `0073_PasJahit_PWS` berdasarkan riwayat Git commit:

### Minggu ke-1 (14 – 20 Desember 2026)
- **Setup Proyek & Konfigurasi:** Inisialisasi repositori dan `.gitignore`, konfigurasi `package.json`, `package-lock.json`, `.sequelizerc`, serta konfigurasi deployment `vercel.json`.
- **Konfigurasi Database & Sequelize:** Menambahkan `config/config.js` untuk Sequelize CLI, `config/db.js` untuk koneksi PostgreSQL & Sequelize, skrip DDL 6 tabel (`database/schema.sql`), serta skrip seeding akun admin pertama (`database/seed.js`).
- **6 Model Sequelize Terpisah & Relasi:** Memecah model menjadi 1 file per entitas (`User`, `RefreshToken`, `Customer`, `GarmentModel`, `Order`, `Fitting`) serta mendefinisikan relasi `hasMany`/`belongsTo` dan export di `models/index.js`.
- **Modul Autentikasi JWT:** Menambahkan utilitas JWT dan hashing token (`utils/token.js`), middleware autentikasi dan otorisasi peran (`middleware/auth.js`), serta controller dan routing `/api/auth` untuk `login`, `refresh`, dan `logout`.

### Minggu ke-2 (21 – 27 Desember 2026)
- **Modul CRUDS Karyawan (`users`):** Menambahkan `controllers/userController.js` dan `routes/userRoutes.js` khusus `admin`.
- **Modul CRUDS Pelanggan (`customers`):** Menambahkan `controllers/customerController.js` dan `routes/customerRoutes.js`.
- **Modul CRUDS Katalog Model Pakaian (`garment-models`):** Menambahkan `controllers/garmentModelController.js` dan `routes/garmentModelRoutes.js`.
- **Modul CRUDS Pesanan (`orders`):** Menambahkan `controllers/orderController.js` dan `routes/orderRoutes.js` beserta penyimpanan ukuran tubuh.
- **Modul CRUDS Jadwal Fitting (`fittings`):** Menambahkan `controllers/fittingController.js` dan `routes/fittingRoutes.js`.
- **Dokumentasi OpenAPI & Swagger UI:** Memisahkan spesifikasi OpenAPI 3.0 ke `docs/openapi.json` dan konfigurasi Swagger UI ke `docs/swagger.js`.
- **Finalisasi Server:** Mendaftarkan seluruh rute API dan Swagger UI pada `index.js` di root proyek.
- **Chatbot Asisten PasJahit & Swagger UI** (`2e3b376`, `5424dbd`, `f12fa8c`, `b2b173f`): Mengganti `controller/` menjadi `controllers/`, menambahkan endpoint `POST /api/chat`, tampilan web `GET /chat` (`public/chat.html` dan `public/chat.css`), serta dokumentasi endpoint chatbot di `docs/openapi.json`.
- **Validasi Input Ketat Terpusat** (`c8c061e`, `a07f5fd`, `c34a92e`, `4f1374e`, `5a7ed74`, `eadfe27`): Menambahkan helper `utils/validators.js` dan menerapkan validasi ketat pada `userController`, `customerController`, `garmentModelController`, `orderController`, dan `fittingController` (nama hanya huruf, nomor HP 10–15 digit, harga bulat minimal Rp 1.000, ukuran tubuh > 0, batas catatan 500 karakter, dan format tanggal fitting).

---

## 4. Cara Menjalankan

### Prasyarat

- Node.js dan npm.
- Database PostgreSQL Supabase dengan skema dari `database/schema.sql` telah diterapkan.

### Instalasi dan Konfigurasi

1. Pasang dependensi:

   ```bash
   npm install
   ```

2. Buat file `.env` di root repositori (jangan di-commit ke Git):

   ```dotenv
   PORT=3000
   DATABASE_URL=<Supabase-connection-string>
   JWT_ACCESS_SECRET=<secret-acak-untuk-access-token>
   JWT_REFRESH_SECRET=<secret-acak-untuk-refresh-token>
   JWT_ACCESS_EXPIRES_IN=15m
   JWT_REFRESH_EXPIRES_IN=7d
   ```

3. Jalankan seeding akun admin pertama:

   ```bash
   node database/seed.js
   ```

4. Jalankan server mode pengembangan:

   ```bash
   npm run dev
   ```

   Atau mode produksi:

   ```bash
   npm start
   ```

Server berjalan pada `http://localhost:3000` (atau sesuai `PORT`).
- Cek status server: `GET http://localhost:3000/api/health`
- Dokumentasi Swagger UI: `http://localhost:3000/api-docs`

---

## 5. Struktur Repositori

```text
0073_PasJahit_PWS/
├── config/
│   ├── config.js
│   └── db.js
├── controllers/  # Menggantikan nama folder controller/
│   ├── authController.js
│   ├── chatController.js
│   ├── customerController.js
│   ├── fittingController.js
│   ├── garmentModelController.js
│   ├── orderController.js
│   └── userController.js
├── database/
│   ├── schema.sql
│   └── seed.js
├── docs/
│   ├── openapi.json  # Termasuk dokumentasi endpoint POST /api/chat
│   └── swagger.js
├── middleware/
│   └── auth.js
├── public/
│   ├── chat.css
│   └── chat.html
├── models/
│   ├── customer.js
│   ├── fitting.js
│   ├── garmentModel.js
│   ├── index.js
│   ├── order.js
│   ├── refreshToken.js
│   └── user.js
├── routes/
│   ├── authRoutes.js
│   ├── chatRoutes.js
│   ├── customerRoutes.js
│   ├── fittingRoutes.js
│   ├── garmentModelRoutes.js
│   ├── orderRoutes.js
│   └── userRoutes.js
├── utils/
│   ├── token.js
│   └── validators.js  # Helper validasi terpusat: nama huruf, HP 10–15 digit, email, harga bulat ≥ Rp 1.000, ukuran > 0, URL gambar
├── .gitignore
├── .sequelizerc
├── index.js
├── package-lock.json
├── package.json
├── README.md
└── vercel.json
```

File `.env` dan folder `node_modules/` bersifat lokal dan dikecualikan dari Git melalui `.gitignore`.
