const functions = require('firebase-functions');
const admin = require('firebase-admin');
const esewa = require('./gateways/esewa');
const khalti = require('./gateways/khalti');
const imepay = require('./gateways/imepay');
const fonepay = require('./gateways/fonepay');
const connectips = require('./gateways/connectips');

admin.initializeApp();

// ═══════════════════════════════════════════════════════════════
// UNIFIED PAYMENT VERIFICATION FUNCTION
// ═══════════════════════════════════════════════════════════════

exports.verifyPayment = functions.https.onCall(async (data, context) => {
  const { gateway, amount, items } = data;

  // Check if user is authenticated
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be logged in');
  }

  try {
    let paymentData = {};
    let verified = false;

    // Route to correct payment gateway
    switch(gateway) {
      case 'esewa':
        verified = await esewa.verify(amount, data);
        paymentData = { gateway: 'eSewa', amount, status: 'verified' };
        break;
      
      case 'khalti':
        verified = await khalti.verify(amount, data);
        paymentData = { gateway: 'Khalti', amount, status: 'verified' };
        break;
      
      case 'imepay':
        verified = await imepay.verify(amount, data);
        paymentData = { gateway: 'IME Pay', amount, status: 'verified' };
        break;
      
      case 'fonepay':
        verified = await fonepay.verify(amount, data);
        paymentData = { gateway: 'Fonepay', amount, status: 'verified' };
        break;
      
      case 'connectips':
        verified = await connectips.verify(amount, data);
        paymentData = { gateway: 'ConnectIPS', amount, status: 'verified' };
        break;
      
      default:
        throw new functions.https.HttpsError('invalid-argument', 'Invalid payment gateway');
    }

    if (!verified) {
      throw new functions.https.HttpsError('failed-precondition', 'Payment verification failed');
    }

    // Save order to Firestore
    const orderRef = await admin.firestore().collection('orders').add({
      userId: context.auth.uid,
      userEmail: context.auth.token.email,
      userName: context.auth.token.name || '',
      gateway: gateway,
      amount: amount,
      status: 'paid',
      paymentData: paymentData,
      items: items || [],
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    return {
      success: true,
      orderId: orderRef.id,
      message: `Payment verified via ${gateway}. Order created successfully.`
    };

  } catch (error) {
    console.error('Payment verification error:', error);
    throw new functions.https.HttpsError('internal', error.message || 'Payment processing failed');
  }
});

// ═══════════════════════════════════════════════════════════════
// GET ORDER DETAILS
// ═══════════════════════════════════════════════════════════════

exports.getOrder = functions.https.onCall(async (data, context) => {
  const { orderId } = data;

  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be logged in');
  }

  try {
    const order = await admin.firestore().collection('orders').doc(orderId).get();
    
    if (!order.exists) {
      throw new functions.https.HttpsError('not-found', 'Order not found');
    }

    const orderData = order.data();
    
    // Verify ownership
    if (orderData.userId !== context.auth.uid) {
      throw new functions.https.HttpsError('permission-denied', 'Not authorized to view this order');
    }

    return {
      success: true,
      order: {
        id: orderId,
        ...orderData
      }
    };

  } catch (error) {
    throw new functions.https.HttpsError('internal', error.message);
  }
});

// ═══════════════════════════════════════════════════════════════
// GET USER ORDERS
// ═══════════════════════════════════════════════════════════════

exports.getUserOrders = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be logged in');
  }

  try {
    const orders = await admin.firestore()
      .collection('orders')
      .where('userId', '==', context.auth.uid)
      .orderBy('createdAt', 'desc')
      .limit(50)
      .get();

    const ordersList = [];
    orders.forEach(doc => {
      ordersList.push({
        id: doc.id,
        ...doc.data()
      });
    });

    return {
      success: true,
      orders: ordersList
    };

  } catch (error) {
    throw new functions.https.HttpsError('internal', error.message);
  }
});

// ═══════════════════════════════════════════════════════════════
// WEBHOOK HANDLER (For async payment confirmations)
// ═══════════════════════════════════════════════════════════════

exports.handlePaymentWebhook = functions.https.onRequest(async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).send('Method not allowed');
  }

  try {
    const { gateway, orderId, status, transactionId } = req.body;

    // Verify webhook authenticity (implement based on each gateway)
    // This is a simplified example

    if (status === 'success') {
      await admin.firestore().collection('orders').doc(orderId).update({
        status: 'confirmed',
        transactionId: transactionId,
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      });
      return res.json({ success: true, message: 'Order updated' });
    } else {
      await admin.firestore().collection('orders').doc(orderId).update({
        status: 'failed',
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      });
      return res.json({ success: true, message: 'Order marked as failed' });
    }

  } catch (error) {
    console.error('Webhook error:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
});

console.log('✅ Hamro Bajar Cloud Functions initialized');
