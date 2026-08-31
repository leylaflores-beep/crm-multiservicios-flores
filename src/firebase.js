import{initializeApp}from"firebase/app";import{getAuth}from"firebase/auth";import{getFirestore}from"firebase/firestore";
const firebaseConfig={apiKey:"AIzaSyCW6qgf7yRVsh0EIWu-WCRIFQ_LPC1FDT8",authDomain:"crm-multiservicios-flores.firebaseapp.com",projectId:"crm-multiservicios-flores",storageBucket:"crm-multiservicios-flores.firebasestorage.app",messagingSenderId:"45531027904",appId:"1:45531027904:web:2fb3a9794cb8cfeaead1025"};
const app=initializeApp(firebaseConfig);export const auth=getAuth(app);export const db=getFirestore(app);
