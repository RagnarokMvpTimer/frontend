import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAe6lJh_6G6jkxp626JX-1PoMQrxJQZ8FI",
  authDomain: "uaro-mvp-timer.firebaseapp.com",
  projectId: "uaro-mvp-timer",
  storageBucket: "uaro-mvp-timer.firebasestorage.app",
  messagingSenderId: "575108725722",
  appId: "1:575108725722:web:b3d81572e5cf6b5a9c5ee3"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export default app;
