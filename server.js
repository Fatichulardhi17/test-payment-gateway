const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const midtransClient = require('midtrans-client');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Initialize Midtrans Snap
const snap = new midtransClient.Snap({
    isProduction: process.env.MIDTRANS_ENVIRONMENT === 'production',
    serverKey: process.env.MIDTRANS_SERVER_KEY,
    clientKey: process.env.MIDTRANS_CLIENT_KEY
});

// Initialize Midtrans Core API (opsional, untuk custom flow)
const coreApi = new midtransClient.CoreApi({
    isProduction: process.env.MIDTRANS_ENVIRONMENT === 'production',
    serverKey: process.env.MIDTRANS_SERVER_KEY,
    clientKey: process.env.MIDTRANS_CLIENT_KEY
});

// Route untuk mendapatkan client key (untuk frontend)
app.get('/api/config', (req, res) => {
    res.json({
        clientKey: process.env.MIDTRANS_CLIENT_KEY,
        environment: process.env.MIDTRANS_ENVIRONMENT
    });
});

// Route untuk membuat transaksi dan mendapatkan Snap token
app.post('/api/create-transaction', async (req, res) => {
    try {
        const { orderId, amount, customerDetails, itemDetails } = req.body;

        // Validasi input
        if (!orderId || !amount || !customerDetails) {
            return res.status(400).json({
                error: 'Missing required fields: orderId, amount, customerDetails'
            });
        }

        // Parameter transaksi untuk Midtrans
        const parameter = {
            transaction_details: {
                order_id: orderId,
                gross_amount: amount
            },
            customer_details: {
                first_name: customerDetails.firstName,
                last_name: customerDetails.lastName || '',
                email: customerDetails.email,
                phone: customerDetails.phone
            },
            item_details: itemDetails || [
                {
                    id: 'ITEM1',
                    price: amount,
                    quantity: 1,
                    name: 'Default Item'
                }
            ],
            callbacks: {
                finish: `http://localhost:${PORT}/payment-success`,
                error: `http://localhost:${PORT}/payment-error`,
                pending: `http://localhost:${PORT}/payment-pending`
            }
        };

        // Buat transaksi dan dapatkan Snap token
        const transaction = await snap.createTransaction(parameter);
        
        res.json({
            token: transaction.token,
            redirectUrl: transaction.redirect_url
        });

    } catch (error) {
        console.error('Error creating transaction:', error);
        res.status(500).json({
            error: 'Failed to create transaction',
            details: error.message
        });
    }
});

// Route untuk cek status transaksi
app.get('/api/transaction-status/:orderId', async (req, res) => {
    try {
        const { orderId } = req.params;
        
        const statusResponse = await coreApi.transaction.status(orderId);
        
        res.json({
            orderId: statusResponse.order_id,
            transactionStatus: statusResponse.transaction_status,
            fraudStatus: statusResponse.fraud_status,
            statusCode: statusResponse.status_code,
            grossAmount: statusResponse.gross_amount,
            paymentType: statusResponse.payment_type,
            transactionTime: statusResponse.transaction_time
        });

    } catch (error) {
        console.error('Error checking transaction status:', error);
        res.status(500).json({
            error: 'Failed to check transaction status',
            details: error.message
        });
    }
});

// Webhook handler untuk notifikasi dari Midtrans
app.post('/api/webhook/midtrans', async (req, res) => {
    try {
        const notification = req.body;
        
        // Verifikasi notifikasi dari Midtrans
        const statusResponse = await coreApi.transaction.notification(notification);
        
        const orderId = statusResponse.order_id;
        const transactionStatus = statusResponse.transaction_status;
        const fraudStatus = statusResponse.fraud_status;
        
        console.log(`Transaction notification received. Order ID: ${orderId}. Transaction status: ${transactionStatus}. Fraud status: ${fraudStatus}`);
        
        // Handle status transaksi
        if (transactionStatus == 'capture') {
            if (fraudStatus == 'accept') {
                // Transaksi berhasil dan aman
                console.log(`Transaction ${orderId} captured successfully`);
                // TODO: Update database, kirim email konfirmasi, dll
            }
        } else if (transactionStatus == 'settlement') {
            // Transaksi settlement (berhasil)
            console.log(`Transaction ${orderId} settled`);
            // TODO: Update database sebagai paid
        } else if (transactionStatus == 'pending') {
            // Transaksi pending
            console.log(`Transaction ${orderId} is pending`);
            // TODO: Update database sebagai pending
        } else if (transactionStatus == 'deny') {
            // Transaksi ditolak
            console.log(`Transaction ${orderId} denied`);
            // TODO: Update database sebagai denied
        } else if (transactionStatus == 'cancel' || transactionStatus == 'expire') {
            // Transaksi dibatalkan atau kadaluarsa
            console.log(`Transaction ${orderId} cancelled or expired`);
            // TODO: Update database sebagai cancelled
        }
        
        res.status(200).json({ message: 'OK' });
        
    } catch (error) {
        console.error('Error handling webhook:', error);
        res.status(500).json({
            error: 'Failed to handle webhook',
            details: error.message
        });
    }
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Environment: ${process.env.MIDTRANS_ENVIRONMENT}`);
    console.log(`Visit http://localhost:${PORT} to test the payment gateway`);
});
