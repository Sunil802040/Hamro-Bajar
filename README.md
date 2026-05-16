# 🇳🇵 Hamro Bajar — हाम्रो बजार

**Complete Multi-Gateway E-Commerce Platform for Nepal**

A modern, secure, and scalable marketplace supporting all major Nepali payment gateways.

---

## 🎯 Features

✅ **Multi-Payment Gateway Support**
- eSewa
- Khalti
- IME Pay
- Fonepay
- ConnectIPS

✅ **Secure Payment Processing**
- Backend payment verification (Cloud Functions)
- Never expose API secrets in frontend
- Firestore security rules

✅ **Complete Admin Panel**
- Add/edit/delete products
- View orders in real-time
- Order status tracking

✅ **User Features**
- Easy registration & login
- Shopping cart
- Order history
- Multi-gateway payment selection

✅ **Production Ready**
- Responsive mobile-first design
- Fast performance
- SEO optimized
- HTTPS secured

---

## 📁 Project Structure

```
Hamro-bajar/
├── index.html                 # Main shopping application
├── admin.html                 # Admin panel (login: admin123)
├── firebase-config.js         # Firebase public configuration
├── firestore.rules            # Database security rules
├── firebase.json              # Firebase deployment config
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore rules
├── functions/
│   ├── index.js               # Main Cloud Functions
│   ├── gateways/
│   │   ├── esewa.js           # eSewa integration
│   │   ├── khalti.js          # Khalti integration
│   │   ├── imepay.js          # IME Pay integration
│   │   ├── fonepay.js         # Fonepay integration
│   │   └── connectips.js      # ConnectIPS integration
│   ├── package.json           # Node dependencies
│   └── .env                   # Secrets (never commit!)
├── README.md                  # This file
└── PAYMENT_SETUP.md           # Payment gateway setup guide
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Firebase account (free)
- Git

### 1️⃣ Clone Repository
```bash
git clone https://github.com/Sunil802040/Hamro-bajar.git
cd Hamro-bajar
```

### 2️⃣ Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable Firestore Database
4. Enable Authentication (Email/Password)
5. Enable Cloud Functions
6. Copy your Firebase config

### 3️⃣ Configure Firebase

Edit `firebase-config.js` with your Firebase credentials:
```javascript
const FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 4️⃣ Setup Payment Gateways

See **PAYMENT_SETUP.md** for detailed instructions on:
- eSewa configuration
- Khalti setup
- IME Pay integration
- Fonepay configuration
- ConnectIPS setup

### 5️⃣ Deploy Cloud Functions

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Set your project
firebase use your-project-id

# Install dependencies
cd functions
npm install
cd ..

# Create .env with your API keys
cp .env.example functions/.env
# Edit functions/.env with actual values

# Deploy functions
firebase deploy --only functions
```

### 6️⃣ Deploy to Firebase Hosting

```bash
# Deploy everything
firebase deploy

# Or just hosting
firebase deploy --only hosting
```

---

## 🔐 Security

### API Keys Protection
- ✅ Public keys only in `firebase-config.js`
- ✅ Secret keys stored in Firebase Cloud Functions `.env`
- ✅ `.env` file in `.gitignore` (never committed)
- ✅ Firestore Security Rules enforce access control

### Payment Verification
- ✅ All payments verified on backend (not frontend)
- ✅ Cloud Functions use secret keys for verification
- ✅ Orders created only after verified payment
- ✅ User can only access their own orders

### Best Practices
1. Never expose API secrets in frontend code
2. Always verify payments on backend
3. Use Firestore security rules
4. Implement rate limiting
5. Log suspicious activities

---

## 📱 Admin Panel

**Access:** `yoursite.com/admin.html`

**Login:** 
- Password: `admin123`

**Features:**
- ➕ Add new products
- 📦 View product list
- 🗑️ Delete products
- 📋 View recent orders
- 📊 Order statistics

---

## 🛒 Shopping App

**Access:** `yoursite.com/index.html`

**User Flow:**
1. Browse products
2. Filter by category or search
3. Add items to cart
4. Register/Login
5. Checkout
6. Select payment method
7. Complete payment
8. Order confirmation

---

## 💳 Payment Flow

### User Perspective
```
Add to Cart → Checkout → Select Gateway → Pay → Confirm
```

### Backend Verification
```
User initiates payment
  ↓
Cloud Function called
  ↓
Verify with payment gateway (using secret key)
  ↓
If verified: Save order to Firestore
  ↓
Return order ID to user
  ↓
Display confirmation
```

---

## 📊 Database Schema

### `items` Collection
```javascript
{
  id: "p1",
  name: "Fresh Spinach",
  price: 45,
  oldPrice: 60,
  category: "Vegetables",
  emoji: "🥬",
  badge: "sale",
  createdAt: Timestamp
}
```

### `orders` Collection
```javascript
{
  userId: "uid123",
  userEmail: "user@example.com",
  userName: "John Doe",
  gateway: "khalti",
  amount: 500,
  status: "paid",
  items: [
    { id: "p1", name: "Spinach", price: 45, qty: 2 }
  ],
  paymentData: { /* gateway response */ },
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

---

## 🐛 Troubleshooting

### Firebase not connecting
- Check `firebase-config.js` has correct values
- Verify Firebase Authentication is enabled
- Check Firestore security rules

### Payment gateway failing
- Verify API keys in `functions/.env`
- Check payment gateway sandbox/live mode
- See **PAYMENT_SETUP.md** for each gateway

### Cloud Functions not deploying
```bash
cd functions
npm install
cd ..
firebase deploy --only functions
```

---

## 📖 Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Khalti Docs](https://docs.khalti.com)
- [eSewa Docs](https://docs.esewa.com.np)
- [IME Pay Docs](https://docs.imepay.com.np)
- [Fonepay Docs](https://docs.fonepay.com)
- [ConnectIPS Docs](https://docs.connectips.com)

---

## 📝 License

MIT License - Feel free to use for commercial purposes

---

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📧 Support

For issues or questions:
1. Check the troubleshooting section
2. Review PAYMENT_SETUP.md
3. Check Firebase documentation
4. Open an issue on GitHub

---

**Built with ❤️ for Nepal's marketplace**
