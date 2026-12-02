# Midtrans Payment Gateway Integration

Integrasi payment gateway menggunakan Midtrans Snap untuk Node.js/Express.

## 🚀 Fitur

- ✅ Integrasi Midtrans Snap (UI payment lengkap)
- ✅ Support Sandbox dan Production environment
- ✅ Webhook handler untuk notifikasi otomatis
- ✅ Cek status transaksi
- ✅ Frontend responsive dan modern
- ✅ Support berbagai metode pembayaran (Credit Card, Bank Transfer, E-Wallet, dll)

## 📋 Prasyarat

- Node.js versi 14 atau lebih baru
- Akun Midtrans (daftar di [https://dashboard.midtrans.com/register](https://dashboard.midtrans.com/register))

## 🛠️ Instalasi

### 1. Install dependencies

```bash
npm install
```

### 2. Konfigurasi Midtrans

1. Login ke [Midtrans Dashboard](https://dashboard.midtrans.com/)
2. Pilih environment **Sandbox** untuk testing
3. Pergi ke **Settings** → **Access Keys**
4. Copy **Server Key** dan **Client Key**

### 3. Setup Environment Variables

Buka file `.env` dan isi dengan credentials Midtrans Anda:

```env
MIDTRANS_SERVER_KEY=SB-Mid-server-YOUR_SERVER_KEY_HERE
MIDTRANS_CLIENT_KEY=SB-Mid-client-YOUR_CLIENT_KEY_HERE
MIDTRANS_ENVIRONMENT=sandbox
PORT=3000
```

**Penting:** 
- Untuk testing gunakan keys dengan prefix `SB-Mid-` (Sandbox)
- Untuk production gunakan keys dengan prefix `Mid-` dan ubah `MIDTRANS_ENVIRONMENT=production`

## 🎯 Cara Menjalankan

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

Server akan berjalan di `http://localhost:3000`

## 🧪 Testing

### Testing dengan Sandbox

Midtrans menyediakan test cards untuk sandbox:

#### Credit Card
- **Card Number:** 4811 1111 1111 1114
- **Expiry:** 01/25 (atau bulan/tahun di masa depan)
- **CVV:** 123
- **3DS/OTP:** 112233

#### Bank Transfer
Pilih bank yang diinginkan, Midtrans akan generate nomor virtual account.
Di sandbox, pembayaran akan otomatis sukses setelah beberapa saat.

#### E-Wallet (GoPay, ShopeePay, dll)
Pilih metode e-wallet, di sandbox akan otomatis simulasi pembayaran.

### Test Flow

1. Buka browser dan akses `http://localhost:3000`
2. Isi form dengan data customer
3. Klik "Bayar Sekarang"
4. Popup Midtrans Snap akan muncul
5. Pilih metode pembayaran dan selesaikan pembayaran
6. Lihat hasilnya di console server

## 📡 API Endpoints

### 1. Get Configuration
```
GET /api/config
```
Mendapatkan client key dan environment settings.

**Response:**
```json
{
  "clientKey": "SB-Mid-client-xxx",
  "environment": "sandbox"
}
```

### 2. Create Transaction
```
POST /api/create-transaction
```

**Request Body:**
```json
{
  "orderId": "ORDER-123456",
  "amount": 150000,
  "customerDetails": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "08123456789"
  },
  "itemDetails": [
    {
      "id": "ITEM1",
      "price": 150000,
      "quantity": 1,
      "name": "Product Name"
    }
  ]
}
```

**Response:**
```json
{
  "token": "66e4fa55-fdac-4ef9-91b5-733b97d1b862",
  "redirectUrl": "https://app.sandbox.midtrans.com/snap/v2/vtweb/66e4fa55-fdac-4ef9-91b5-733b97d1b862"
}
```

### 3. Check Transaction Status
```
GET /api/transaction-status/:orderId
```

**Response:**
```json
{
  "orderId": "ORDER-123456",
  "transactionStatus": "settlement",
  "fraudStatus": "accept",
  "statusCode": "200",
  "grossAmount": "150000",
  "paymentType": "credit_card",
  "transactionTime": "2024-01-15 10:30:00"
}
```

### 4. Webhook Notification
```
POST /api/webhook/midtrans
```

Endpoint ini digunakan oleh Midtrans untuk mengirim notifikasi status transaksi.
Anda perlu mendaftarkan URL ini di Midtrans Dashboard → Settings → Notification URL.

## 🔔 Setup Webhook (Production)

Untuk menerima notifikasi dari Midtrans:

1. Deploy aplikasi ke server dengan URL publik (contoh: `https://yourdomain.com`)
2. Login ke Midtrans Dashboard
3. Pergi ke **Settings** → **Configuration**
4. Isi **Payment Notification URL**: `https://yourdomain.com/api/webhook/midtrans`
5. Save

### Testing Webhook di Local

Untuk testing webhook di local development, gunakan tools seperti:
- [ngrok](https://ngrok.com/) - `ngrok http 3000`
- [localtunnel](https://localtunnel.github.io/www/) - `lt --port 3000`

Kemudian masukkan URL yang digenerate (contoh: `https://abc123.ngrok.io/api/webhook/midtrans`) ke Midtrans Dashboard.

## 📊 Transaction Status

Status transaksi yang mungkin diterima dari Midtrans:

| Status | Deskripsi |
|--------|-----------|
| `capture` | Transaksi berhasil (untuk credit card) |
| `settlement` | Transaksi berhasil dan dana sudah diterima |
| `pending` | Transaksi pending, menunggu pembayaran |
| `deny` | Transaksi ditolak oleh sistem/bank |
| `cancel` | Transaksi dibatalkan oleh user |
| `expire` | Transaksi kadaluarsa (tidak diselesaikan dalam waktu yang ditentukan) |

## 🔐 Keamanan

**PENTING:**
- Jangan commit file `.env` ke repository
- Server Key harus disimpan di server, JANGAN di frontend
- Client Key boleh di frontend, tapi Server Key TIDAK
- Verifikasi semua notifikasi dari Midtrans menggunakan signature key
- Gunakan HTTPS untuk production

## 🏗️ Struktur Project

```
midtrans-payment-gateway/
├── public/
│   ├── index.html              # Halaman checkout
│   ├── payment-success.html    # Halaman pembayaran berhasil
│   ├── payment-error.html      # Halaman pembayaran gagal
│   └── payment-pending.html    # Halaman pembayaran pending
├── server.js                   # Express server & API endpoints
├── package.json
├── .env                        # Environment variables (jangan commit!)
├── .env.example               # Template environment variables
├── .gitignore
└── README.md
```

## 📝 Customization

### Mengubah Amount/Harga

Edit di `public/index.html`:
```javascript
const formData = {
    orderId: 'ORDER-' + new Date().getTime(),
    amount: 150000, // ← Ubah harga di sini
    // ...
}
```

### Mengubah Item Details

Edit array `itemDetails`:
```javascript
itemDetails: [
    {
        id: 'PRODUCT-1',
        price: 100000,
        quantity: 1,
        name: 'Product 1'
    },
    {
        id: 'PRODUCT-2',
        price: 50000,
        quantity: 1,
        name: 'Product 2'
    }
]
```

### Mengubah Callback URLs

Edit di `server.js` bagian `callbacks`:
```javascript
callbacks: {
    finish: 'https://yourdomain.com/success',
    error: 'https://yourdomain.com/error',
    pending: 'https://yourdomain.com/pending'
}
```

## 🐛 Troubleshooting

### Error: Missing required fields
Pastikan semua field yang required terisi (orderId, amount, customerDetails).

### Error: Unauthorized
Periksa Server Key dan Client Key Anda. Pastikan menggunakan key yang sesuai dengan environment (Sandbox/Production).

### Popup Midtrans tidak muncul
1. Pastikan script Snap sudah loaded
2. Check console browser untuk error
3. Pastikan Client Key sudah diset dengan benar

### Webhook tidak menerima notifikasi
1. Pastikan URL webhook sudah terdaftar di Midtrans Dashboard
2. URL harus bisa diakses publik (gunakan ngrok untuk testing)
3. Check server logs untuk melihat apakah request diterima

## 📚 Dokumentasi

- [Midtrans Documentation](https://docs.midtrans.com/)
- [Snap API Documentation](https://snap-docs.midtrans.com/)
- [Payment Notification](https://docs.midtrans.com/en/after-payment/http-notification)

## 🚀 Deploy ke Production

Sebelum deploy ke production:

1. ✅ Ganti Midtrans keys dengan Production keys
2. ✅ Set `MIDTRANS_ENVIRONMENT=production`
3. ✅ Setup HTTPS
4. ✅ Update callback URLs dengan production URLs
5. ✅ Daftarkan webhook URL di Midtrans Dashboard
6. ✅ Test dengan transaksi kecil terlebih dahulu
7. ✅ Implementasi logging dan monitoring
8. ✅ Setup database untuk menyimpan transaksi

## 📞 Support

Jika ada pertanyaan atau masalah:
- Midtrans Support: [support@midtrans.com](mailto:support@midtrans.com)
- Midtrans Documentation: [https://docs.midtrans.com](https://docs.midtrans.com)

## 📄 License

MIT License - Silakan digunakan untuk project pribadi atau komersial.
