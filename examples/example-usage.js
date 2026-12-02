/**
 * Contoh Penggunaan Midtrans Payment Gateway
 * File ini berisi berbagai contoh implementasi
 */

// ========================================
// 1. Contoh Request Create Transaction
// ========================================

const exampleTransaction = {
    orderId: 'ORDER-' + new Date().getTime(),
    amount: 250000,
    customerDetails: {
        firstName: 'Budi',
        lastName: 'Santoso',
        email: 'budi@example.com',
        phone: '081234567890'
    },
    itemDetails: [
        {
            id: 'ITEM-001',
            price: 100000,
            quantity: 2,
            name: 'Premium T-Shirt'
        },
        {
            id: 'ITEM-002',
            price: 50000,
            quantity: 1,
            name: 'Shipping Fee'
        }
    ]
};

// ========================================
// 2. Contoh dengan Custom Expiry
// ========================================

const transactionWithExpiry = {
    transaction_details: {
        order_id: 'ORDER-' + new Date().getTime(),
        gross_amount: 500000
    },
    customer_details: {
        first_name: 'John',
        email: 'john@example.com',
        phone: '08123456789'
    },
    // Set expired time (dalam menit)
    expiry: {
        start_time: new Date().toISOString(),
        unit: 'minute',
        duration: 60 // 60 menit
    }
};

// ========================================
// 3. Contoh dengan Custom Field
// ========================================

const transactionWithCustomField = {
    transaction_details: {
        order_id: 'ORDER-' + new Date().getTime(),
        gross_amount: 300000
    },
    customer_details: {
        first_name: 'Sarah',
        email: 'sarah@example.com',
        phone: '08198765432',
        billing_address: {
            first_name: 'Sarah',
            last_name: 'Johnson',
            email: 'sarah@example.com',
            phone: '08198765432',
            address: 'Jl. Sudirman No. 123',
            city: 'Jakarta',
            postal_code: '12190',
            country_code: 'IDN'
        },
        shipping_address: {
            first_name: 'Sarah',
            last_name: 'Johnson',
            email: 'sarah@example.com',
            phone: '08198765432',
            address: 'Jl. Thamrin No. 45',
            city: 'Jakarta',
            postal_code: '12345',
            country_code: 'IDN'
        }
    },
    item_details: [
        {
            id: 'LAPTOP-001',
            price: 300000,
            quantity: 1,
            name: 'Laptop Stand'
        }
    ],
    // Custom field untuk data tambahan
    custom_field1: 'custom value 1',
    custom_field2: 'custom value 2',
    custom_field3: 'custom value 3'
};

// ========================================
// 4. Contoh Enable Specific Payment Methods
// ========================================

const transactionWithSpecificPayments = {
    transaction_details: {
        order_id: 'ORDER-' + new Date().getTime(),
        gross_amount: 150000
    },
    customer_details: {
        first_name: 'Ahmad',
        email: 'ahmad@example.com',
        phone: '08123456789'
    },
    // Enable hanya metode pembayaran tertentu
    enabled_payments: [
        'credit_card',
        'gopay',
        'shopeepay',
        'bca_va',
        'mandiri_va',
        'bni_va',
        'bri_va'
    ]
};

// ========================================
// 5. Contoh Credit Card Settings
// ========================================

const transactionWithCreditCardSettings = {
    transaction_details: {
        order_id: 'ORDER-' + new Date().getTime(),
        gross_amount: 500000
    },
    customer_details: {
        first_name: 'Linda',
        email: 'linda@example.com',
        phone: '08123456789'
    },
    credit_card: {
        secure: true, // 3D Secure
        bank: 'bca', // Acquire bank
        installment: {
            required: false,
            terms: {
                bni: [3, 6, 12],
                mandiri: [3, 6, 12],
                cimb: [3],
                bca: [3, 6, 12],
                mega: [3, 6, 12]
            }
        },
        // Whitelist BIN (optional)
        whitelist_bins: [
            '48111111',
            '41111111'
        ]
    }
};

// ========================================
// 6. Contoh GoPay Specific Settings
// ========================================

const transactionWithGopaySettings = {
    transaction_details: {
        order_id: 'ORDER-' + new Date().getTime(),
        gross_amount: 100000
    },
    customer_details: {
        first_name: 'Rina',
        email: 'rina@example.com',
        phone: '08123456789'
    },
    gopay: {
        enable_callback: true, // Enable callback untuk deep link
        callback_url: 'https://yourdomain.com/gopay-callback'
    }
};

// ========================================
// 7. Contoh BCA KlikPay Settings
// ========================================

const transactionWithBCAKlikPay = {
    transaction_details: {
        order_id: 'ORDER-' + new Date().getTime(),
        gross_amount: 200000
    },
    customer_details: {
        first_name: 'Doni',
        email: 'doni@example.com',
        phone: '08123456789'
    },
    bca_klikpay: {
        description: 'Pembelian barang di toko online'
    }
};

// ========================================
// 8. Contoh Promo/Discount
// ========================================

// Note: Promo harus dikonfigurasi di Midtrans Dashboard terlebih dahulu
const transactionWithPromo = {
    transaction_details: {
        order_id: 'ORDER-' + new Date().getTime(),
        gross_amount: 100000
    },
    customer_details: {
        first_name: 'Siti',
        email: 'siti@example.com',
        phone: '08123456789'
    },
    // Referensi promo yang sudah dikonfigurasi di dashboard
    promotions: [
        {
            id: 'PROMO123',
            discount_amount: 10000
        }
    ]
};

// ========================================
// 9. Contoh Handle Webhook Notification
// ========================================

function handleWebhookNotification(notification) {
    const orderId = notification.order_id;
    const transactionStatus = notification.transaction_status;
    const fraudStatus = notification.fraud_status;
    const paymentType = notification.payment_type;
    const grossAmount = notification.gross_amount;

    console.log(`Received notification for Order ID: ${orderId}`);

    if (transactionStatus == 'capture') {
        // Credit card transaction captured
        if (fraudStatus == 'accept') {
            // Transaksi sukses dan aman
            console.log('Transaction captured and accepted');
            // Update database: status = 'paid'
            // Kirim email konfirmasi
            // Process order
        } else if (fraudStatus == 'challenge') {
            // Transaksi suspicious, perlu review manual
            console.log('Transaction challenged, manual review needed');
            // Update database: status = 'challenged'
            // Notify admin untuk review
        }
    } else if (transactionStatus == 'settlement') {
        // Transaksi settlement (non credit card atau credit card yang sudah clear)
        console.log('Transaction settled');
        // Update database: status = 'paid'
        // Process order
        // Kirim email konfirmasi
    } else if (transactionStatus == 'pending') {
        // Transaksi pending, menunggu pembayaran
        console.log('Transaction pending');
        // Update database: status = 'pending'
        // Kirim instruksi pembayaran ke customer
    } else if (transactionStatus == 'deny') {
        // Transaksi ditolak
        console.log('Transaction denied');
        // Update database: status = 'denied'
        // Notify customer
    } else if (transactionStatus == 'cancel' || transactionStatus == 'expire') {
        // Transaksi dibatalkan atau expired
        console.log('Transaction cancelled or expired');
        // Update database: status = 'cancelled'
        // Release stock jika sudah di-reserve
    }

    return {
        orderId,
        transactionStatus,
        fraudStatus,
        paymentType,
        grossAmount
    };
}

// ========================================
// 10. Contoh Check Transaction Status
// ========================================

async function checkTransactionStatus(orderId) {
    try {
        const response = await fetch(`http://localhost:3000/api/transaction-status/${orderId}`);
        const data = await response.json();
        
        console.log('Transaction Status:', {
            orderId: data.orderId,
            status: data.transactionStatus,
            fraudStatus: data.fraudStatus,
            paymentType: data.paymentType,
            amount: data.grossAmount
        });

        return data;
    } catch (error) {
        console.error('Error checking transaction status:', error);
        throw error;
    }
}

// ========================================
// EXPORT untuk digunakan di tempat lain
// ========================================

module.exports = {
    exampleTransaction,
    transactionWithExpiry,
    transactionWithCustomField,
    transactionWithSpecificPayments,
    transactionWithCreditCardSettings,
    transactionWithGopaySettings,
    transactionWithBCAKlikPay,
    transactionWithPromo,
    handleWebhookNotification,
    checkTransactionStatus
};
