
import { initializeApp, cert } from "firebase-admin/app";
import { readFileSync } from "node:fs";

const serviceAccountPath =
    process.env.FIREBASE_SERVICE_ACCOUNT_PATH ||
    "./src/config/firebase-services-account.json";

const serviceAccount = JSON.parse(
    readFileSync(serviceAccountPath, "utf8")
);

const firebaseApp = initializeApp({
    credential: cert(serviceAccount),
});

export default firebaseApp;
