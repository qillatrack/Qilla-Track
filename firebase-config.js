// ============================================================
// QILLA TRACK — FIREBASE CONFIGURATION
// ============================================================

window.QILLATRACK_CONFIG = {
  appName: "Qilla Track",
  adminEmail: "qillatrack@gmail.com",
  adminWhatsApp: "923006743311",

  firebase: {
    apiKey: "AIzaSyDIRnRx0j79qOME8BaQy4YDUhpjr1G-7KM",
    authDomain: "qilla-track.firebaseapp.com",
    databaseURL: "https://qilla-track-default-rtdb.firebaseio.com",
    projectId: "qilla-track",
    storageBucket: "qilla-track.firebasestorage.app",
    messagingSenderId: "644317749715",
    appId: "1:644317749715:web:57d664ad81f5340ff50f26",
    measurementId: "G-RL9B5FJJ99"
  }
};

window.isFirebaseConfigured = function () {
  const fb = window.QILLATRACK_CONFIG && window.QILLATRACK_CONFIG.firebase;
  return Boolean(
    fb &&
    fb.apiKey &&
    !fb.apiKey.includes("PASTE_") &&
    fb.databaseURL &&
    !fb.databaseURL.includes("PASTE_")
  );
};
