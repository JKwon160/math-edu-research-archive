import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase 콘솔에서 발급받은 웹 앱 설정값 (.env 없이 직접 구성)
const firebaseConfig = {
  apiKey: 'AIzaSyBSzBBk4c6xBpgk11s6raflVeojiIOTgzw',
  authDomain: 'mathedu-84eea.firebaseapp.com',
  projectId: 'mathedu-84eea',
  storageBucket: 'mathedu-84eea.firebasestorage.app',
  messagingSenderId: '574517273262',
  appId: '1:574517273262:web:7d82576d012af534c9c33f',
  measurementId: 'G-M42TLXHKWS',
};

// 관리자 권한을 가질 Google 이메일 목록 (소문자로 비교)
// 다른 계정도 관리자로 추가하려면 배열에 쉼표로 이어 적어 주세요.
export const ADMIN_EMAILS = ['mathkjk26@gnu.ac.kr'];

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export function isAdminEmail(email) {
  if (!email) return false;
  return ADMIN_EMAILS.map((e) => e.trim().toLowerCase()).includes(
    email.trim().toLowerCase()
  );
}

export async function loginWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export async function logoutGoogle() {
  return signOut(auth);
}
