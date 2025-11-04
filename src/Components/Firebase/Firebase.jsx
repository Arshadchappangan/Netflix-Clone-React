import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyAPwtKv3s68xmXtkH3ufSQRQskde6Vnhfw",
  authDomain: "netflix-clone-71b2d.firebaseapp.com",
  projectId: "netflix-clone-71b2d",
  storageBucket: "netflix-clone-71b2d.firebasestorage.app",
  messagingSenderId: "738108818779",
  appId: "1:738108818779:web:6009b7acb7237527dc867e"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)