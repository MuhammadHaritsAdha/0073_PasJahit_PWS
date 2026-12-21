# PasJahit (Backend REST API)

Layanan Backend REST API untuk aplikasi manajemen usaha jahit **PasJahit** berbasis **Node.js**, **Express.js**, **Sequelize ORM**, dan **PostgreSQL** di Supabase, dengan autentikasi **JWT** (*Access Token* dan *Refresh Token*), otorisasi berbasis peran (`admin` dan `tailor`), serta dokumentasi interaktif **OpenAPI 3.0 / Swagger UI**. Proyek akhir mata kuliah **Pengembangan Web Service 2026**.

- **Mahasiswa:** Muhammad Harits Adha (NIM `20240140073`)
- **Repositori Backend:** [0073_PasJahit_PWS](https://github.com/MuhammadHaritsAdha/0073_PasJahit_PWS)
- **Repositori Mobile (Android):** [0073_PasJahit](https://github.com/MuhammadHaritsAdha/0073_PasJahit)
- **Deployment Produksi:** [https://0073pasjahitpws.vercel.app](https://0073pasjahitpws.vercel.app)
- **Dokumentasi Swagger Produksi:** [https://0073pasjahitpws.vercel.app/api-docs](https://0073pasjahitpws.vercel.app/api-docs)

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
| Autentikasi JWT, Refresh Token & Role Middleware | ✅ | `utils/token.js`, `middleware/auth.js`, `controller/authController.js`, `routes/authRoutes.js`. |
| CRUDS Karyawan (`/api/users`) | ✅ | Khusus `admin` (`controller/userController.js`, `routes/userRoutes.js`). |
| CRUDS Pelanggan (`/api/customers`) | ✅ | `controller/customerController.js`, `routes/customerRoutes.js`. |
| CRUDS Model Pakaian (`/api/garment-models`) | ✅ | `controller/garmentModelController.js`, `routes/garmentModelRoutes.js`. |
| CRUDS Pesanan (`/api/orders`) | ✅ | `controller/orderController.js`, `routes/orderRoutes.js`. |
| CRUDS Fitting (`/api/fittings`) | ✅ | `controller/fittingController.js`, `routes/fittingRoutes.js`. |
| Dokumentasi OpenAPI 3.0 & Swagger UI | ✅ | Dipisah ke `docs/openapi.json` dan `docs/swagger.js`, tersedia di `/api-docs`. |

---

## 3. Progress Mingguan

Berikut adalah linimasa pengembangan repositori `0073_PasJahit_PWS` berdasarkan riwayat Git commit:

### Minggu 1 (14 – 20 Desember 2026)
- **Setup Proyek & Konfigurasi** (`48b7d6d`, `6b75e7b`, `8fda931`, `ac7b994`, `f481121`): Inisialisasi repositori dan `.gitignore`, konfigurasi `package.json`, `package-lock.json`, `.sequelizerc`, serta konfigurasi deployment `vercel.json`.
- **Konfigurasi Database & Sequelize** (`4b942f2`, `d9e99df`, `580a04a`, `469ea8f`): Menambahkan `config/config.js` untuk Sequelize CLI, `config/db.js` untuk koneksi PostgreSQL & Sequelize, skrip DDL 6 tabel (`database/schema.sql`), serta skrip seeding akun admin pertama (`database/seed.js`).
- **6 Model Sequelize Terpisah & Relasi** (`074b235`, `0965839`, `a26f528`, `951c4f7`, `5154735`, `814afca`, `1bade47`): Memecah model menjadi 1 file per entitas (`User`, `RefreshToken`, `Customer`, `GarmentModel`, `Order`, `Fitting`) serta mendefinisikan relasi `hasMany`/`belongsTo` dan export di `models/index.js`.
- **Modul Autentikasi JWT** (`19f271a`, `d07583c`, `b5651eb`, `8ddada5`): Menambahkan utilitas JWT dan hashing token (`utils/token.js`), middleware autentikasi dan otorisasi peran (`middleware/auth.js`), serta controller dan routing `/api/auth` untuk `login`, `refresh`, dan `logout`.

### Minggu 2 (21 – 27 Desember 2026)
- **Modul CRUDS Karyawan (`users`)** (`51983ed`, `35cf682`): Menambahkan `controller/userController.js` dan `routes/userRoutes.js` khusus `admin`.
- **Modul CRUDS Pelanggan (`customers`)** (`b170534`, `9199d46`): Menambahkan `controller/customerController.js` dan `routes/customerRoutes.js`.
- **Modul CRUDS Katalog Model Pakaian (`garment-models`)** (`70d70fa`, `862ce23`): Menambahkan `controller/garmentModelController.js` dan `routes/garmentModelRoutes.js`.
- **Modul CRUDS Pesanan (`orders`)** (`9f2bd05`, `6d8c086`): Menambahkan `controller/orderController.js` dan `routes/orderRoutes.js` beserta penyimpanan ukuran tubuh.
- **Modul CRUDS Jadwal Fitting (`fittings`)** (`1f40cd1`, `687cc7d`): Menambahkan `controller/fittingController.js` dan `routes/fittingRoutes.js`.
- **Dokumentasi OpenAPI & Swagger UI** (`c802e21`, `d0af3b3`): Memisahkan spesifikasi OpenAPI 3.0 ke `docs/openapi.json` dan konfigurasi Swagger UI ke `docs/swagger.js`.
- **Finalisasi Server & README** (`d55defe`): Mendaftarkan seluruh rute API dan Swagger UI pada `index.js` di root proyek serta memperbarui `README.md`.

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
├── controller/
│   ├── authController.js
│   ├── customerController.js
│   ├── fittingController.js
│   ├── garmentModelController.js
│   ├── orderController.js
│   └── userController.js
├── database/
│   ├── schema.sql
│   └── seed.js
├── docs/
│   ├── openapi.json
│   └── swagger.js
├── middleware/
│   └── auth.js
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
│   ├── customerRoutes.js
│   ├── fittingRoutes.js
│   ├── garmentModelRoutes.js
│   ├── orderRoutes.js
│   └── userRoutes.js
├── utils/
│   └── token.js
├── .gitignore
├── .sequelizerc
├── index.js
├── package-lock.json
├── package.json
├── README.md
└── vercel.json
```

File `.env` dan folder `node_modules/` bersifat lokal dan dikecualikan dari Git melalui `.gitignore`.
