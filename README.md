# StepUp Shoes Microservices

Proyek prototipe arsitektur microservices untuk aplikasi toko sepatu **StepUp Shoes** berbasis Node.js.

## Struktur Folder
- `api-gateway/` — Pintu masuk utama permintaan klien dan *routing* ke *service* terkait.
- `user-service/` — Layanan pengelolaan data pengguna.
- `product-service/` — Layanan pengelolaan data produk sepatu.
- `order-service/` — Layanan pengelolaan pesanan.
- `.gitignore` — Mengecualikan `node_modules/` dan file `.env` dari Git.

## Cara Menjalankan
1. Masuk ke masing-masing folder layanan (`api-gateway`, `user-service`, `product-service`, `order-service`).
2. Instal dependensi:
   ```bash
   npm install