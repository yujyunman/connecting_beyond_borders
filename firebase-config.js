// Firebase settings for the GitHub Pages version.
// Leave apiKey or databaseURL empty to run the site as a plain static page (no shared presence or statistics).
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyDxCmVEGuulqpt3Rig3ZKaFcykU96mEtQQ",
  authDomain: "connecting-beyond-borders.firebaseapp.com",
  // Realtime Database → 資料頁上方的網址，例如
  // https://connecting-beyond-borders-default-rtdb.asia-southeast1.firebasedatabase.app
  databaseURL: "https://connecting-beyond-borders-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "connecting-beyond-borders",
  storageBucket: "connecting-beyond-borders.firebasestorage.app",
  messagingSenderId: "404658684283",
  appId: "1:404658684283:web:1e81f998bfe0230d4f3dde",
};

// Google accounts allowed to edit school content (must match database.rules.json).
window.NSB_EDITORS = [
  // "your.name@gmail.com",
];

// File uploads need Cloud Storage, which requires the Blaze plan. Set to true once Storage is set up.
window.NSB_STORAGE = false;
