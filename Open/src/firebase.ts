import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

// Detect whether we are still using placeholder keys
export const isFirebaseFallback = 
  !firebaseConfig || 
  firebaseConfig.apiKey === 'placeholder-key' ||
  firebaseConfig.projectId.includes('placeholder');

let firebaseApp;
let firestoreDb = null;
let firebaseAuth = null;

if (!isFirebaseFallback) {
  try {
    firebaseApp = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    firestoreDb = getFirestore(firebaseApp, firebaseConfig.firestoreDatabaseId);
    firebaseAuth = getAuth(firebaseApp);
    console.log('ScolerBites: Connected to Cloud Firebase successfully.');
  } catch (error) {
    console.error('ScolerBites: Failed to initialize Firebase SDK', error);
  }
} else {
  console.log('ScolerBites: Firebase is in placeholder mode. Falling back to robust client-side LocalStorage DB.');
}

export const db = firestoreDb;
export const auth = firebaseAuth;
