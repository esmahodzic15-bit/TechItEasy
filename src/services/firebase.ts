import { initializeApp } from "firebase/app";
import {
  browserSessionPersistence,
  initializeAuth,
  onAuthStateChanged,
  signInAnonymously,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
 
const firebaseConfig = {
  apiKey: "AIzaSyC0gJxA7wQdmZgT8i_oQXXHlCGCZpoTUOY",
  authDomain: "techiteasy-71cce.firebaseapp.com",
  projectId: "techiteasy-71cce",
  storageBucket: "techiteasy-71cce.firebasestorage.app",
  messagingSenderId: "160743045515",
  appId: "1:160743045515:web:fe099c9b52bf8310ff178e",
};
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const auth = initializeAuth(app, {
  persistence: browserSessionPersistence,
});

export async function getApplicant() {
  await auth.authStateReady();

  if (auth.currentUser) {
    return auth.currentUser;
  }

  return (await signInAnonymously(auth)).user;
}

export function signInAdmin(email: string, password: string) {
  return signInWithEmailAndPassword(auth, email.trim(), password);
}

export function signOutAdmin() {
  return signOut(auth);
}

export function subscribeToAuth(
  callback: (user: User | null) => void
) {
  return onAuthStateChanged(auth, callback);
}