
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-analytics.js";
  import { getDatabase, ref, set, onValue } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";

  const firebaseConfig = {
    apiKey: "AIzaSyAhA526T0pVbUcsE9duuR8F4nqE0SsCwUs",
    authDomain: "app-vortex.firebaseapp.com",
    databaseURL: "https://app-vortex-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "app-vortex",
    storageBucket: "app-vortex.firebasestorage.app",
    messagingSenderId: "546007017652",
    appId: "1:546007017652:web:afd6a5a5fa044200984fe1",
    measurementId: "G-Y7P99JC6ZG"
  };

  const app = initializeApp(firebaseConfig);
  try { getAnalytics(app); } catch (e) {}
  const db = getDatabase(app);

  // Dipakai oleh game (classic script) untuk menyimpan akun
  window.FG = {
    saveUser(id, name) {
      set(ref(db, "users/" + id), { name: name, lastLogin: Date.now() }).catch(() => {});
    }
  };

  // Maintenance & event dibaca realtime dari admin app
  onValue(ref(db, "config"), (snap) => {
    const c = snap.val() || {};
    const maint = document.getElementById("maint");
    const bar = document.getElementById("evbar");
    maint.hidden = !c.maintenance;
    document.getElementById("mtext").textContent = c.maintMsg || "The server is under maintenance. Please try again later.";
    bar.hidden = !c.event;
    bar.textContent = c.event ? "EVENT: " + c.event : "";
  }, () => {});
