import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithRedirect,
  getRedirectResult,
  signInAnonymously, 
  onAuthStateChanged, 
  signOut as firebaseSignOut, 
  User as FirebaseUser 
} from 'firebase/auth';
import { getFirestore, collection, doc, setDoc, getDoc, getDocs, updateDoc, deleteDoc, query, where, orderBy, onSnapshot, Timestamp, addDoc, serverTimestamp, increment } from 'firebase/firestore';

import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// 確保不帶任何額外參數，避免 URL 過長或 400 錯誤
export const signInWithGoogle = async () => {
  try {
    console.log("📱 發起 Google Redirect 登入...");
    await signInWithRedirect(auth, googleProvider);
  } catch (error: any) {
    console.error("❌ Google 登入失敗:", error);
    throw error;
  }
};

export const checkRedirectResult = async () => {
  try {
    // 只有在真的有重導向訊號時才檢查
    if (window.location.hash || window.location.search) {
      console.log("🔄 偵測到重導向訊號，正在處理...");
      const result = await getRedirectResult(auth);
      if (result) console.log("✅ 登入成功:", result.user.uid);
      return result?.user;
    }
    return null;
  } catch (error: any) {
    console.error("❌ 重導向處理錯誤:", error);
    throw error;
  }
};

export const signInAsGuest = async () => {
  try {
    const result = await signInAnonymously(auth);
    return result.user;
  } catch (error: any) {
    console.error("❌ 訪客登入失敗:", error);
    throw error;
  }
};

export const signOut = () => firebaseSignOut(auth);

export enum OperationType { CREATE = 'create', UPDATE = 'update', DELETE = 'delete', LIST = 'list', GET = 'get', WRITE = 'write' }
export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  console.error('Firestore Error: ', error);
}

export { collection, doc, setDoc, getDoc, getDocs, updateDoc, deleteDoc, query, where, orderBy, onSnapshot, Timestamp, addDoc, serverTimestamp, onAuthStateChanged, increment };
export type { FirebaseUser };