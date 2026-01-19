/* ============================================
   CHEZ MANDELA - FIREBASE CONFIGURATION
   ============================================

   SETUP INSTRUCTIONS:
   1. Go to https://console.firebase.google.com
   2. Create a new project or select existing
   3. Enable Realtime Database
   4. Get your config from Project Settings > Your Apps > Web
   5. Replace the values below with your config

   ============================================ */

const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT-default-rtdb.firebaseio.com",
    projectId: "YOUR_PROJECT",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
let db = null;
let isFirebaseConfigured = false;

function initializeFirebase() {
    try {
        // Check if config has been updated from defaults
        if (firebaseConfig.apiKey === "YOUR_API_KEY") {
            console.log('Firebase not configured - running in demo mode');
            return false;
        }

        firebase.initializeApp(firebaseConfig);
        db = firebase.database();
        isFirebaseConfigured = true;
        console.log('Firebase initialized successfully');
        return true;
    } catch (error) {
        console.error('Firebase initialization error:', error);
        return false;
    }
}

// Helper function to check if Firebase is ready
function isFirebaseReady() {
    return isFirebaseConfigured && db !== null;
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { firebaseConfig, initializeFirebase, isFirebaseReady, db };
}
