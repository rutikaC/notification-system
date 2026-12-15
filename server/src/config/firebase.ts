import { initializeApp, cert } from "firebase-admin/app";
import  ServiceAccount  from "./firebase-services-account.json" with {type:"json"};


const firebaseApp = initializeApp({
    credential: cert(ServiceAccount as Parameters<typeof cert>[0]),
});

export default firebaseApp;