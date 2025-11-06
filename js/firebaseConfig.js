// =====================================================
// 🔹 Import modul utama dari Firebase
// =====================================================
// Digunakan untuk menghubungkan aplikasi web dengan layanan Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-analytics.js";

// =====================================================
// 🔹 Konfigurasi Firebase (dari project barumu)
// =====================================================
// Data di bawah ini otomatis dibuat oleh Firebase saat kamu membuat project.
// Berfungsi sebagai “kunci penghubung” antara web dan project Firebase.
const firebaseConfig = {
  apiKey: "AIzaSyDNTKYXTdwzQ6nNHWSwjNG_RJ5dgXZN__Y",             // Kunci API untuk akses ke project Firebase
  authDomain: "input-nilai-mahasiswa-5c40b.firebaseapp.com",      // Domain autentikasi Firebase
  projectId: "input-nilai-mahasiswa-5c40b",                       // ID unik project Firebase
  storageBucket: "input-nilai-mahasiswa-5c40b.firebasestorage.app", // Tempat penyimpanan file (opsional)
  messagingSenderId: "388499177901",                              // ID untuk fitur pesan Firebase (opsional)
  appId: "1:388499177901:web:8561cfb364d3435d806124",             // ID unik aplikasi web
  measurementId: "G-T548VMS76B"                                   // ID untuk pelacakan analitik (opsional)
};

// =====================================================
// 🔹 Inisialisasi koneksi aplikasi ke Firebase
// =====================================================
// Menghubungkan aplikasi web kita ke project Firebase di atas
const app = initializeApp(firebaseConfig);

// =====================================================
// 🔹 Inisialisasi layanan Firestore dan Analytics
// =====================================================
// Firestore digunakan sebagai database utama,
// sedangkan Analytics untuk memantau aktivitas pengguna (opsional)
const db = getFirestore(app);
const analytics = getAnalytics(app);

// =====================================================
// 🔹 Ekspor koneksi database
// =====================================================
// Variabel "db" diekspor agar bisa digunakan di file lain,
// misalnya untuk membaca atau menulis data ke Firestore.
export { db };
