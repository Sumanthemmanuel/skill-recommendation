// Firebase Configuration
// Create a project at https://console.firebase.google.com/
// Then copy your config values to .env file

import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getDatabase, type Database } from 'firebase/database';
import { getStorage, type FirebaseStorage } from 'firebase/storage';

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
    databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
};

// Check if Firebase is properly configured BEFORE initializing
export const isFirebaseConfigured = (): boolean => {
    return !!(
        firebaseConfig.apiKey &&
        firebaseConfig.authDomain &&
        firebaseConfig.projectId &&
        firebaseConfig.apiKey !== 'undefined' &&
        firebaseConfig.apiKey !== 'your_firebase_api_key'
    );
};

// Check if Realtime Database is configured
export const isRealtimeDatabaseConfigured = (): boolean => {
    return !!(
        isFirebaseConfigured() &&
        firebaseConfig.databaseURL &&
        firebaseConfig.databaseURL !== 'undefined' &&
        firebaseConfig.databaseURL !== 'your_database_url'
    );
};

// Initialize Firebase only if configured and not already initialized
let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let database: Database | null = null;
let storage: FirebaseStorage | null = null;
let googleProvider: GoogleAuthProvider | null = null;

if (isFirebaseConfigured()) {
    try {
        app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
        auth = getAuth(app);
        db = getFirestore(app);
        googleProvider = new GoogleAuthProvider();
        googleProvider.setCustomParameters({
            prompt: 'select_account'
        });

        // Initialize Realtime Database if configured
        if (isRealtimeDatabaseConfigured()) {
            database = getDatabase(app);
            console.log('✅ Firebase Realtime Database initialized');
        }

        storage = getStorage(app);
        console.log('✅ Firebase Storage initialized');

        console.log('✅ Firebase initialized successfully');
    } catch (error) {
        console.warn('⚠️ Firebase initialization failed:', error);
        app = null;
        auth = null;
        db = null;
        database = null;
        googleProvider = null;
    }
} else {
    console.log('ℹ️ Firebase not configured. Using localStorage fallback for authentication and data storage.');
    console.log('   To enable Firebase, add your config to .env file. See .env.example for details.');
}

// Export potentially null values - consumers must check isFirebaseConfigured()
export { app, auth, db, database, storage, googleProvider };

export default app;

