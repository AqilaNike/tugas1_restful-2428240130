import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '@/context/AuthContext.jsx';

// Halaman wajib login. Jika adminOnly, role harus admin.
export default function ProtectedRoute({ adminOnly = false }) {
  const { isLoggedIn, isAdmin } = useAuth();
  const location = useLocation();

  if (!isLoggedIn) {
    // Simpan halaman tujuan agar setelah login kembali ke sana
    return <Navigate to="/login" replace state={{ dari: location.pathname, pesan: 'Silakan login terlebih dahulu.' }} />;
  }
  if (adminOnly && !isAdmin) {
    return (
      <div className="error">
        <b>Akses ditolak.</b> Halaman ini hanya untuk admin.
      </div>
    );
  }
  return <Outlet />;
}
