// ══════════════════════════════════════════
// 🔧 FIREBASE CONFIGURATION (PUBLIC)
// Replace with your own Firebase project details
// Get these from: https://console.firebase.google.com
// ══════════════════════════════════════════

const FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase (done in index.html)
// This file is imported by index.html and contains public configuration only
// API Keys are safe to expose here - they are restricted by Firebase Security Rules