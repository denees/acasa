import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// 1. Go to https://console.firebase.google.com → Add project (free, no card needed)
// 2. Inside the project: build icon (</>) → register a web app → it shows you this exact object
// 3. Paste your real values in below, replacing every "REPLACE_ME"
const firebaseConfig = {
  apiKey: 'AIzaSyCIxpBv84zA-ilVkz4Q1cBPRuQIoBD5pf0',
  authDomain: 'acasa-a9dd6.firebaseapp.com',
  projectId: 'acasa-a9dd6',
  storageBucket: 'acasa-a9dd6.firebasestorage.app',
  messagingSenderId: '625734988201',
  appId: '1:625734988201:web:ce303ba0ecd6b3257bd4b8',
  measurementId: 'G-D184GLH45J'
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);
