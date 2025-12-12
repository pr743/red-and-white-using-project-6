import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBi51Jz9-5UfK4KMfsLJZ4k0gM2GLyVwK8",
  authDomain: "red-and-white-using-project-6.firebaseapp.com",
  databaseURL: "https://red-and-white-using-project-6-default-rtdb.firebaseio.com",
  projectId: "red-and-white-using-project-6",
  storageBucket: "red-and-white-using-project-6.firebasestorage.app",
  messagingSenderId: "510893820238",
  appId: "1:510893820238:web:08085106af268d77a5361f"
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
