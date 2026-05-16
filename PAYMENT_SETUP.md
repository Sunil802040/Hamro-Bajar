# 💳 Payment Gateway Setup Guide

**Hamro Bajar Multi-Gateway Payment Configuration**

This guide walks you through setting up each payment gateway for your Hamro Bajar marketplace.

---

## 🇳🇵 Payment Gateways Overview

| Gateway | Type | Min Amount | Settlement | Fees | Status |
|---------|------|-----------|------------|------|--------|
| **Khalti** | Digital Wallet | रू 50 | Instant | 1.5-2% | ✅ Recommended |
| **eSewa** | Digital Wallet | रू 100 | 2-4 hrs | 1-2% | ✅ Popular |
| **IME Pay** | Wallet | रू 10 | 2-4 hrs | 1-2% | ✅ Available |
| **Fonepay** | Bank Network | रू 100 | Real-time | 0.5-1% | ✅ Available |
| **ConnectIPS** | Bank Transfer | रू 500 | Real-time | 0.25% | ✅ Available |

---

## 1️⃣ KHALTI Setup

### Step 1: Create Merchant Account
1. Go to [Khalti Merchant Dashboard](https://khalti.com/merchants/)
2. Sign up as a merchant
3. Verify your phone and email
4. Fill in business details

### Step 2: Get API Keys
1. Login to merchant dashboard
2. Go to Settings → API Keys
3. Copy:
   - **Public Key** (safe to expose)
   - **Secret Key** (keep private!)

### Step 3: Configure

**In `firebase-config.js` (public):**
```javascript
// This is already set up - no changes needed
```

**In `functions/.env` (private):**
```
KHALTI_PUBLIC_KEY=your_public_key_here
KHALTI_SECRET_KEY=your_secret_key_here
```

### Step 4: Test
1. Use Khalti sandbox mode
2. Test transaction: रू 100
3. Verify order created in Firestore

### Documentation
- [Khalti Docs](https://docs.khalti.com)
- [Khalti Merchant Guide](https://khalti.com/merchants/)

---

## 2️⃣ eSEWA Setup

### Step 1: Create Merchant Account
1. Go to [eSewa Merchant](https://esewa.com.np)
2. Register as merchant
3. Complete KYC verification
4. Business registration

### Step 2: Get Merchant Code
1. Login to eSewa dashboard
2. Go to Settings → Integration
3. Copy:
   - **Merchant Code** (e.g., EPAYTEST)
   - **Secret Key** (keep private!)

### Step 3: Configure

**In `functions/.env` (private):**
```
ESEWA_MERCHANT_CODE=your_merchant_code
ESEWA_SECRET_KEY=your_secret_key
```

### Step 4: Test
1. Use eSewa test merchant code: EPAYTEST
2. Test amount: रू 100
3. Check Firestore for order

### Documentation
- [eSewa API Docs](https://docs.esewa.com.np)
- [eSewa Integration](https://esewa.com.np/merchants/)

---

## 3️⃣ IME Pay Setup

### Step 1: Create Account
1. Go to [IME Pay Merchant](https://imepay.com.np)
2. Register as business
3. Submit documents
4. Get approval

### Step 2: Get Credentials
1. Login to dashboard
2. Navigate to API/Integration section
3. Get:
   - **Merchant Code**
   - **Secret Key**
   - **API URL**

### Step 3: Configure

**In `functions/.env` (private):**
```
IMEPAY_MERCHANT_CODE=your_merchant_code
IMEPAY_SECRET_KEY=your_secret_key
```

### Step 4: Test
1. Use sandbox environment
2. Test payment
3. Verify order in Firestore

### Documentation
- [IME Pay Docs](https://docs.imepay.com.np)
- [IME Pay Merchant](https://imepay.com.np)

---

## 4️⃣ Fonepay Setup

### Step 1: Apply for Account
1. Go to [Fonepay](https://fonepay.com)
2. Click "Merchant" → "Apply"
3. Fill application form
4. Submit documents

### Step 2: Get API Credentials
1. Wait for approval (2-3 days)
2. Receive merchant credentials via email
3. Get:
   - **Merchant Code**
   - **API Key**
   - **Terminal ID**

### Step 3: Configure

**In `functions/.env` (private):**
```
FONEPAY_MERCHANT_CODE=your_merchant_code
FONEPAY_API_KEY=your_api_key
```

### Step 4: Test
1. Use Fonepay sandbox
2. Test transaction
3. Verify in Firestore

### Documentation
- [Fonepay Docs](https://docs.fonepay.com)
- [Fonepay Merchant](https://fonepay.com/en/merchant/)

---

## 5️⃣ ConnectIPS Setup

### Step 1: Contact Support
1. Go to [ConnectIPS](https://connectips.com)
2. Click "Merchant" → "Contact"
3. Send inquiry about merchant account
4. Provide business details

### Step 2: Get Credentials
1. After approval, receive credentials
2. Get:
   - **Merchant Code**
   - **Secret Key**
   - **API URL**

### Step 3: Configure

**In `functions/.env` (private):**
```
CONNECTIPS_MERCHANT_CODE=your_merchant_code
CONNECTIPS_SECRET=your_secret_key
```

### Step 4: Test
1. Use test environment
2. Make test payment
3. Verify order creation

### Documentation
- [ConnectIPS Docs](https://docs.connectips.com)
- [ConnectIPS Merchant](https://connectips.com/merchant/)

---

## 📋 Configuration Checklist

### Before Deploying:
- [ ] Created Firebase project
- [ ] Enabled Firestore Database
- [ ] Enabled Authentication
- [ ] Enabled Cloud Functions
- [ ] Created at least 1 payment gateway account
- [ ] Got API keys from payment gateway
- [ ] Updated `firebase-config.js` with Firebase keys
- [ ] Created `functions/.env` with payment gateway keys
- [ ] Deployed Cloud Functions
- [ ] Deployed to Firebase Hosting
- [ ] Tested checkout flow
- [ ] Verified order in Firestore

---

## 🧪 Testing Payment Flow

### Test Checklist:

1. **User Registration**
   ```
   Go to Shopping App → Register → Create account
   Verify: User created in Firebase Auth
   ```

2. **Add Products**
   ```
   Go to Admin → Login (admin123) → Add product
   Verify: Product appears in shop
   ```

3. **Add to Cart**
   ```
   Browse products → Add to cart
   Verify: Cart shows items and total
   ```

4. **Checkout**
   ```
   Click Checkout → Select payment method → Proceed
   Verify: Payment modal opens
   ```

5. **Payment Verification**
   ```
   Complete payment in gateway
   Verify: Order created in Firestore
   Verify: Order status = 'paid'
   ```

6. **Order Confirmation**
   ```
   See confirmation message
   Verify: Order ID displayed
   Verify: Cart cleared
   ```

---

## 🔐 Security Notes

### ✅ DO:
- Store secret keys in `functions/.env`
- Verify payments on backend (Cloud Functions)
- Use HTTPS for all transactions
- Implement rate limiting
- Log suspicious activities
- Keep dependencies updated

### ❌ DON'T:
- Hardcode API keys in frontend
- Expose secret keys in console
- Trust client-side payment status
- Store sensitive data in localStorage
- Skip payment verification

---

## 🐛 Troubleshooting

### Payment Not Verifying

**Problem:** Payment succeeds but order not created

**Solutions:**
1. Check Cloud Functions logs: `firebase functions:log`
2. Verify `.env` has correct keys
3. Check Firestore rules
4. Test API keys with gateway sandbox

### Gateway Returns Error

**Problem:** Payment gateway shows error

**Solutions:**
1. Check merchant code is correct
2. Verify amount format (some use paisa)
3. Use sandbox/test environment
4. Check gateway documentation
5. Contact gateway support

### Firestore Order Not Created

**Problem:** Payment verified but no order in database

**Solutions:**
1. Check Firestore security rules
2. Verify user is authenticated
3. Check Cloud Functions permissions
4. Review Firebase error logs

---

## 📞 Support & Documentation

**Gateway Support Contacts:**
- Khalti: support@khalti.com | [Docs](https://docs.khalti.com)
- eSewa: merchant@esewa.com.np | [Docs](https://docs.esewa.com.np)
- IME Pay: support@imepay.com.np | [Docs](https://docs.imepay.com.np)
- Fonepay: support@fonepay.com | [Docs](https://docs.fonepay.com)
- ConnectIPS: support@connectips.com | [Docs](https://docs.connectips.com)

**Firebase Support:**
- [Firebase Console](https://console.firebase.google.com)
- [Firebase Docs](https://firebase.google.com/docs)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/firebase)

---

## 💡 Pro Tips

1. **Start with Khalti** - Most developer-friendly
2. **Use Sandbox First** - Test before going live
3. **Monitor Transactions** - Check orders in Firestore
4. **Keep Logs** - Enable Cloud Functions logging
5. **Test All Gateways** - Ensure fallback options work
6. **Read Documentation** - Each gateway is slightly different
7. **Contact Support** - Gateway teams are helpful

---

**Happy selling! 🇳🇵🛍️**
