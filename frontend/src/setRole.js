// setRole.js
const admin = require("firebase-admin");

// Replace with your Firebase project's service account key
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

// SET THE UID and ROLE HERE
const uid = "5xjOFPdXWUXrsAqdXkeIHmkgKmX2";
const role = "nonclinical";     // or "nonclinical"

admin.auth().setCustomUserClaims(uid, { role })
  .then(() => {
    console.log(`Role '${role}' set for user ${uid}`);
    process.exit(0);
  })
  .catch((err) => {
    console.error("Error setting role:", err);
    process.exit(1);
  });
