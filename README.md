# Office Inventory System - Frontend

Repositori ini berisi kode sumber _frontend_ untuk aplikasi Manajemen Inventaris Kantor. Aplikasi ini dibangun untuk memudahkan pengelolaan aset kantor, peminjaman barang, dan pelaporan status inventaris secara real-time.

## 🚀 Tech Stack

- **Core:** React.js (Vite)
- **UI Framework:** Ant Design (Antd)
- **State Management:** React Context API (untuk Auth & Global State)
- **API Client:** Axios dengan _Request Interceptors_
- **Styling:** CSS Modern & Ant Design Custom Theme

---

## 🛠️ Fitur Utama

1.  **Sistem Autentikasi:**
    - Login
    - Proteksi rute (`ProtectedRoute`) untuk mencegah akses dashboard tanpa login.
2.  **Manajemen Inventaris (Role-Based):**
    - **Admin:** Akses penuh untuk Tambah, Edit, dan Hapus barang.
    - **User:** Akses terbatas hanya untuk melihat stok dan melakukan request peminjaman.
3.  **Dashboard Analytics:**
    - Ringkasan status barang (Tersedia, Dipinjam, Rusak).
    - Khusus Admin: Notifikasi pengajuan peminjaman yang butuh persetujuan (_Pending Approval_).
4.  **Interaksi UI:**
    - Formulir dinamis dengan validasi instan.

---

## ⚙️ Cara Menjalankan Project

### 1. Instalasi

Pastikan Anda sudah menginstal Node.js, lalu jalankan perintah berikut:

```bash
# Clone repository
git clone <repository-url>

# Masuk ke folder
cd inventory-system-frontend

# Install dependensi
npm install
```

### 2. Konfigurasi

Buat file `.env` di root folder dan arahkan ke alamat backend Anda:

```env
VITE_API_URL=http://localhost:3000
```

### 3. Pengembangan (Development)

```bash
npm run dev
```

---

## 🔑 Kredensial Demo (Hardcoded)

Untuk keperluan pengujian tanpa database backend, gunakan akun berikut:

- **Akun Admin:** `admin@mail.com` | Password: `123`
- **Akun User:** `user@mail.com` | Password: `123`
