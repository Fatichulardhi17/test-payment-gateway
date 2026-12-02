# Midtrans Test Cards & Accounts

Gunakan data berikut untuk testing di **Sandbox Environment**.

## 🔐 Sandbox Access

- **Dashboard URL:** https://dashboard.sandbox.midtrans.com/
- **Environment:** Sandbox
- **Keys:** Gunakan keys dengan prefix `SB-Mid-`

---

## 💳 Credit Card Test Numbers

### Success Transaction
| Card Number | Bank | 3D Secure |
|------------|------|-----------|
| `4811 1111 1111 1114` | Visa | Yes |
| `5211 1111 1111 1117` | Mastercard | Yes |
| `4111 1111 1111 1111` | Visa | No |
| `5410 1111 1111 1118` | Mastercard | No |

**Detail untuk semua cards:**
- **Expiry Date:** `01/25` atau bulan/tahun di masa depan (contoh: `12/27`)
- **CVV:** `123`
- **3D Secure OTP:** `112233`

### Failed Transaction (untuk testing error handling)
| Card Number | Bank | Result |
|------------|------|--------|
| `4911 1111 1111 1113` | Visa | Denied by Bank |
| `4611 1111 1111 1119` | Visa | Challenge (Fraud) |

---

## 🏦 Bank Transfer Test

### BCA Virtual Account
1. Pilih metode pembayaran BCA Virtual Account
2. Midtrans akan generate nomor VA
3. Di sandbox, pembayaran akan **otomatis sukses** setelah 2-5 menit

### Mandiri Bill Payment
1. Pilih Mandiri Bill Payment
2. Gunakan kode perusahaan: `70012`
3. Gunakan kode pembayaran yang digenerate
4. Di sandbox, pembayaran akan **otomatis sukses**

### BNI Virtual Account
1. Pilih BNI Virtual Account
2. Midtrans akan generate nomor VA
3. Di sandbox, pembayaran akan **otomatis sukses** setelah 2-5 menit

### BRI Virtual Account
1. Pilih BRI Virtual Account
2. Midtrans akan generate nomor VA
3. Di sandbox, pembayaran akan **otomatis sukses** setelah 2-5 menit

### Permata Virtual Account
1. Pilih Permata Virtual Account
2. Midtrans akan generate nomor VA
3. Di sandbox, pembayaran akan **otomatis sukses** setelah 2-5 menit

---

## 📱 E-Wallet Test

### GoPay
1. Pilih GoPay sebagai metode pembayaran
2. Akan muncul QR Code atau deeplink
3. Di sandbox environment:
   - Scan QR code akan simulate pembayaran
   - Atau klik tombol untuk auto-complete
4. Status akan berubah ke **settlement** otomatis

### ShopeePay
1. Pilih ShopeePay
2. Akan redirect ke halaman simulasi
3. Klik **Pay** untuk simulate pembayaran sukses
4. Atau klik **Cancel** untuk simulate pembayaran gagal

### QRIS
1. Pilih QRIS
2. QR Code akan ditampilkan
3. Di sandbox, scan QR akan auto-complete pembayaran

---

## 🏪 Convenience Store

### Indomaret
1. Pilih Indomaret
2. Kode pembayaran akan digenerate
3. Di sandbox, status akan **otomatis settlement**

### Alfamart
1. Pilih Alfamart
2. Kode pembayaran akan digenerate
3. Di sandbox, status akan **otomatis settlement**

---

## 💰 Installment Test

Untuk testing cicilan (installment):

**Credit Card dengan Installment Support:**
- Card Number: `4811 1111 1111 1114`
- Bank: BCA, BNI, Mandiri, Mega
- Tenor: 3, 6, 12 bulan

---

## 🧪 Testing Scenarios

### Scenario 1: Successful Payment Flow
```javascript
1. Use card: 4811 1111 1111 1114
2. Expiry: 01/25
3. CVV: 123
4. OTP: 112233
5. Result: Success ✅
```

### Scenario 2: Denied Transaction
```javascript
1. Use card: 4911 1111 1111 1113
2. Expiry: 01/25
3. CVV: 123
4. Result: Denied by FDS ❌
```

### Scenario 3: Fraud Detection (Challenge)
```javascript
1. Use card: 4611 1111 1111 1119
2. Expiry: 01/25
3. CVV: 123
4. Result: Fraud Challenge ⚠️
```

### Scenario 4: Bank Transfer (Auto-settle)
```javascript
1. Choose BCA Virtual Account
2. Get VA number: 70012XXXXXXXX
3. Wait 2-5 minutes
4. Result: Auto Settlement ✅
```

### Scenario 5: GoPay
```javascript
1. Choose GoPay
2. Generate QR code or deeplink
3. Simulate payment
4. Result: Settlement ✅
```

---

## 📊 Transaction Status Reference

| Status | Deskripsi | Action |
|--------|-----------|--------|
| `capture` | Credit card berhasil di-capture | ✅ Fulfill order |
| `settlement` | Pembayaran berhasil & dana diterima | ✅ Fulfill order |
| `pending` | Menunggu pembayaran customer | ⏳ Wait |
| `deny` | Ditolak oleh bank/fraud detection | ❌ Cancel order |
| `cancel` | Dibatalkan oleh customer | ❌ Cancel order |
| `expire` | Expired (tidak dibayar) | ❌ Cancel order |
| `challenge` | Dicurigai fraud, perlu review | ⚠️ Manual review |

---

## 🔍 Fraud Status Reference

| Fraud Status | Deskripsi | Action |
|--------------|-----------|--------|
| `accept` | Transaksi aman | ✅ Process |
| `challenge` | Dicurigai fraud | ⚠️ Review manual |
| `deny` | Fraud detected | ❌ Reject |

---

## 🛠️ Testing Tools

### 1. Midtrans Simulator
URL: https://simulator.sandbox.midtrans.com/

Gunakan simulator untuk:
- Simulate settlement untuk pending transactions
- Simulate refund
- Simulate cancel
- Simulate expire

### 2. Postman Collection
Midtrans menyediakan Postman collection untuk testing API:
https://docs.midtrans.com/en/technical-reference/postman-collection

---

## 📝 Tips Testing

1. **Selalu gunakan Sandbox Environment** untuk testing
2. **Jangan gunakan data real** (card number, email, phone) di sandbox
3. **Test semua payment methods** yang akan Anda support
4. **Test error scenarios** untuk memastikan error handling bekerja
5. **Test webhook notifications** menggunakan ngrok atau localtunnel
6. **Monitor Midtrans Dashboard** untuk melihat semua transaksi

---

## 🚨 Common Issues

### Issue: Transaction stuck at pending
**Solution:** 
- Di sandbox, beberapa payment methods auto-settle setelah 2-5 menit
- Gunakan Midtrans Simulator untuk force settlement
- Check webhook apakah diterima

### Issue: 3D Secure OTP tidak muncul
**Solution:**
- Pastikan menggunakan test card dengan 3DS support
- Gunakan OTP: `112233`
- Pastikan popup tidak di-block browser

### Issue: Webhook tidak diterima
**Solution:**
- Pastikan webhook URL sudah terdaftar di Dashboard
- URL harus publicly accessible (gunakan ngrok untuk local)
- Check server logs untuk error

---

## 📚 Resources

- **Sandbox Dashboard:** https://dashboard.sandbox.midtrans.com/
- **API Documentation:** https://api-docs.midtrans.com/
- **Snap Documentation:** https://snap-docs.midtrans.com/
- **Testing Payment:** https://docs.midtrans.com/en/technical-reference/sandbox-test
- **Postman Collection:** https://docs.midtrans.com/en/technical-reference/postman-collection

---

## ⚠️ IMPORTANT NOTES

1. **JANGAN** gunakan test cards ini di production environment
2. **JANGAN** commit credentials (Server Key/Client Key) ke repository
3. **JANGAN** expose Server Key di frontend
4. Test cards hanya valid di Sandbox Environment
5. Untuk production, gunakan real credit cards dengan real money

---

**Happy Testing! 🚀**
