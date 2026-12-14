// Mengambil pesan error yang ramah dari error Axios
export function pesanError(err) {
  if (!err.response) return 'Tidak dapat terhubung ke server. Pastikan API Tugas 3 berjalan di localhost:3000 dan CORS_ORIGIN=http://localhost:5173.';
  const pesan = err.response.data?.message || `Terjadi kesalahan (HTTP ${err.response.status})`;
  if (/E11000|duplicate key/i.test(pesan)) return 'Data sudah ada (nilai unik duplikat), misalnya NIM atau username sudah dipakai.';
  return pesan;
}
