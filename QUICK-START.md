# 🚀 Quick Start Guide - Midtrans Payment Gateway

Panduan cepat untuk memulai dalam 5 menit!

## ✅ Langkah 1: Daftar Akun Midtrans

1. Buka https://dashboard.midtrans.com/register
2. Daftar dengan email Anda
3. Verifikasi email
4. Login ke dashboard

## ✅ Langkah 2: Dapatkan API Keys

1. Di Midtrans Dashboard, pilih **Sandbox** (pojok kiri atas)
2. Klik **Settings** → **Access Keys**
3. Copy **Server Key** (contoh: `SB-Mid-server-abc123...`)
4. Copy **Client Key** (contoh: `SB-Mid-client-xyz789...`)

## ✅ Langkah 3: Konfigurasi Project

Buka file `.env` di project Anda dan isi:

```env
MIDTRANS_SERVER_KEY=SB-Mid-server-PASTE_YOUR_SERVER_KEY_HERE
MIDTRANS_CLIENT_KEY=SB-Mid-client-PASTE_YOUR_CLIENT_KEY_HERE
MIDTRANS_ENVIRONMENT=sandbox
PORT=3000
```

**⚠️ PENTING:** Ganti `PASTE_YOUR_SERVER_KEY_HERE` dan `PASTE_YOUR_CLIENT_KEY_HERE` dengan keys Anda!

## ✅ Langkah 4: Jalankan Server

```bash
npm start
```

Atau untuk development dengan auto-reload:

```bash
npm run dev
```

Anda akan melihat:
```
Server running on port 3000
Environment: sandbox
Visit http://localhost:3000 to test the payment gateway
```

## ✅ Langkah 5: Test Pembayaran

1. Buka browser: `http://localhost:3000`
2. Isi form dengan data:
   - Nama: `Test User`
   - Email: `test@example.com`
   - Phone: `08123456789`
3. Klik **"Bayar Sekarang"**
4. Popup Midtrans akan muncul
5. Pilih **Credit Card**
6. Masukkan test card:
   ```
   Card Number: 4811 1111 1111 1114
   Expiry: 01/25
   CVV: 123
   ```
7. Klik **Pay**
8. Masukkan OTP: `112233`
9. ✅ **Pembayaran Berhasil!**

## 📱 Test Payment Methods Lain

### Bank Transfer (BCA)
1. Pilih **BCA Virtual Account**
2. Catat nomor VA yang digenerate
3. Di sandbox, pembayaran akan auto-sukses dalam 2-5 menit

### GoPay
1. Pilih **GoPay**
2. QR Code akan muncul
3. Di sandbox, scan QR akan auto-complete pembayaran

### ShopeePay
1. Pilih **ShopeePay**
2. Akan redirect ke halaman simulasi
3. Klik **Pay** untuk sukses

## 🔍 Check Status Transaksi

Untuk cek status transaksi manual:

```bash
# GET request ke:
http://localhost:3000/api/transaction-status/ORDER-123456

# Ganti ORDER-123456 dengan order ID Anda
```

## 📊 Monitor di Dashboard

1. Buka https://dashboard.sandbox.midtrans.com/
2. Klik **Transactions** di menu kiri
3. Lihat semua transaksi yang sudah dilakukan
4. Klik transaksi untuk detail

## 🎯 Next Steps

### 1. Setup Webhook (Recommended)
Webhook memungkinkan server menerima notifikasi otomatis dari Midtrans:

**Untuk testing local:**
```bash
# Install ngrok
npm install -g ngrok

# Jalankan ngrok
ngrok http 3000
```

Copy URL yang digenerate (contoh: `https://abc123.ngrok.io`)

**Di Midtrans Dashboard:**
1. Settings → Configuration
2. Payment Notification URL: `https://abc123.ngrok.io/api/webhook/midtrans`
3. Save

Sekarang setiap transaksi akan mengirim notifikasi ke server Anda!

### 2. Customize Harga & Item
Edit `public/index.html` pada bagian JavaScript:

```javascript
const formData = {
    orderId: 'ORDER-' + new Date().getTime(),
    amount: 150000, // ← Ubah harga di sini
    customerDetails: { /* ... */ },
    itemDetails: [
        {
            id: 'YOUR-ITEM-ID',
            price: 150000,
            quantity: 1,
            name: 'Your Product Name' // ← Ubah nama produk
        }
    ]
};
```

### 3. Integrate dengan Database
Edit `server.js` pada webhook handler untuk save ke database:

```javascript
app.post('/api/webhook/midtrans', async (req, res) => {
    // ... existing code ...
    
    if (transactionStatus == 'settlement') {
        // Save to database
        await db.orders.update({
            orderId: orderId,
            status: 'paid',
            paidAt: new Date()
        });
        
        // Send email confirmation
        await sendEmail({
            to: customerEmail,
            subject: 'Payment Confirmed',
            body: 'Your payment has been received!'
        });
    }
    
    // ... rest of code ...
});
```

### 4. Add More Payment Methods
Edit `server.js` untuk enable/disable payment methods:

```javascript
const parameter = {
    // ... existing config ...
    
    // Enable hanya metode tertentu
    enabled_payments: [
        'credit_card',
        'gopay',
        'shopeepay',
        'bca_va',
        'bni_va',
        'mandiri_va'
    ]
};
```

### 5. Production Checklist

Sebelum deploy ke production:

- [ ] Ganti dengan Production Keys di `.env`
- [ ] Set `MIDTRANS_ENVIRONMENT=production`
- [ ] Setup HTTPS
- [ ] Update callback URLs dengan production URLs
- [ ] Setup webhook URL di Midtrans Dashboard (production)
- [ ] Test dengan transaksi kecil
- [ ] Setup monitoring & logging
- [ ] Implement database untuk save transaksi
- [ ] Setup email notifications
- [ ] Add error tracking (Sentry, etc)

## 🆘 Troubleshooting

### Server tidak bisa start?
```bash
# Check apakah port 3000 sudah digunakan
netstat -ano | findstr :3000

# Atau ganti port di .env
PORT=3001
```

### Popup Midtrans tidak muncul?
1. Buka Console browser (F12)
2. Check error message
3. Pastikan Client Key sudah di-set dengan benar
4. Clear browser cache dan reload

### Transaction error?
1. Check `.env` file, pastikan keys sudah benar
2. Pastikan menggunakan Sandbox keys (prefix `SB-Mid-`)
3. Check server console untuk error message

### Need Help?
- Baca file `README.md` untuk dokumentasi lengkap
- Lihat `TEST-CARDS.md` untuk test cards
- Check `examples/example-usage.js` untuk contoh kode
- Midtrans Docs: https://docs.midtrans.com/

## 🎉 Selamat!

Anda sudah berhasil setup Midtrans Payment Gateway! 

**Tips:**
- Test semua payment methods yang akan Anda support
- Jangan lupa setup webhook untuk production
- Monitor dashboard untuk analytics & reports
- Keep credentials aman (jangan commit ke GitHub)

**Have fun! 🚀**
