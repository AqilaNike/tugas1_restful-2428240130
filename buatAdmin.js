// Menjadikan sebuah akun sebagai admin.
// Pakai:  node buatAdmin.js username_anda
// (daftar dulu lewat halaman Daftar / POST /auth/register)
require("dotenv").config({ quiet: true });
const mongoose = require("mongoose");
const User = require("./models/userModel");

async function main() {
  const username = (process.argv[2] || "").trim().toLowerCase();
  if (!username) throw new Error("Cara pakai: node buatAdmin.js username_anda");

  await mongoose.connect(process.env.DB_URI);
  const hasil = await User.updateOne({ username }, { $set: { role: "admin" } });
  if (hasil.matchedCount === 0)
    throw new Error(`User "${username}" tidak ditemukan. Daftar dulu.`);
  console.log(
    `"${username}" sekarang admin. Keluar lalu masuk lagi di aplikasi.`,
  );
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
