const KUNCI = 'token';

export const getToken = () => localStorage.getItem(KUNCI);
export const setToken = (t) => localStorage.setItem(KUNCI, t);
export const clearToken = () => localStorage.removeItem(KUNCI);

// Membaca payload JWT (bagian tengah) tanpa verifikasi.
// Hanya untuk menampilkan UI (nama, role). Keamanan tetap dijaga backend.
export function decodeToken(token) {
  try {
    const bagian = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(
      atob(bagian).split('').map((c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0')).join('')
    );
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function tokenMasihBerlaku(token) {
  const p = token && decodeToken(token);
  return !!p && (!p.exp || p.exp * 1000 > Date.now());
}
