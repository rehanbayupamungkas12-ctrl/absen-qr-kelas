// ========== KONFIGURASI FIREBASE ==========
const firebaseConfig = {
  apiKey: "AIzaSyBx-Ts0vkd_RhfNGgONVYDbdKOFLsq-EFk",
  authDomain: "absen-sekolah-smp.firebaseapp.com",
  databaseURL: "https://absen-sekolah-smp-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "absen-sekolah-smp",
  storageBucket: "absen-sekolah-smp.firebasestorage.app",
  messagingSenderId: "820225705614",
  appId: "1:820225705614:web:4ac5bcadc1ed1db903abdf"
};

// Inisialisasi Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const database = firebase.database();

// ========== DATA SISWA CONTOH ==========
const contohSiswa = [
  { id: "user_001", nama: "Bayu P", email: "bayu@sekolah.com", password: "bayu123", usia: "14", kelas: "8F", role: "Ketua Kelas" },
  { id: "user_002", nama: "Siti A", email: "siti@sekolah.com", password: "siti123", usia: "14", kelas: "8F", role: "Wakil Ketua" },
  { id: "user_003", nama: "Rizki", email: "rizki@sekolah.com", password: "rizki123", usia: "14", kelas: "8F", role: "Sekretaris" },
  { id: "user_004", nama: "Dewi", email: "dewi@sekolah.com", password: "dewi123", usia: "14", kelas: "8F", role: "Bendahara" },
  { id: "user_005", nama: "Andi", email: "andi@sekolah.com", password: "andi123", usia: "14", kelas: "8F", role: "Anggota" }
];

// Fungsi untuk setup data awal (jalan sekali saja)
function setupDataAwal() {
  contohSiswa.forEach(siswa => {
    auth.createUserWithEmailAndPassword(siswa.email, siswa.password)
      .then((userCredential) => {
        const uid = userCredential.user.uid;
        database.ref('users/' + uid).set({
          id: siswa.id,
          nama: siswa.nama,
          email: siswa.email,
          usia: siswa.usia,
          kelas: siswa.kelas,
          role: siswa.role,
          qrCodeId: siswa.id
        });
        console.log("User " + siswa.nama + " berhasil dibuat");
      })
      .catch((error) => {
        if (error.code === 'auth/email-already-in-use') {
          console.log("User " + siswa.email + " sudah ada");
        } else {
          console.error(error);
        }
      });
  });
}

// UNCOMMENT INI SAAT PERTAMA KALI JALANKAN, LALU COMMENT LAGI
setupDataAwal();