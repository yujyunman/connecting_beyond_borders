// Firebase settings for the GitHub Pages version.
// Fill these in from Firebase console → Project settings → Your apps → Web app (firebaseConfig).
// Leave apiKey empty to run the site as a plain static page (no shared presence or statistics).
window.FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  databaseURL: "",
  projectId: "",
  storageBucket: "",
  appId: "",
};

// Google accounts allowed to edit school content (must match database.rules.json).
window.NSB_EDITORS = [
  // "your.name@gmail.com",
];

// File uploads need Cloud Storage, which requires the Blaze plan. Set to true once Storage is set up.
window.NSB_STORAGE = false;
