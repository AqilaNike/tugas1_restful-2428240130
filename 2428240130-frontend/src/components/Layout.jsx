import { NavLink, Outlet, useNavigate } from 'react-router';
import { useAuth } from '@/context/AuthContext.jsx';
import { NAMA, NPM } from '@/config.js';

export default function Layout() {
  const { isLoggedIn, isAdmin, user, logout } = useAuth();
  const navigate = useNavigate();

  const keluar = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* NPM selalu terlihat di setiap halaman (syarat screenshot) */}
      <div className="npm-bar">NPM: {NPM} &nbsp;•&nbsp; {NAMA}</div>

      <header className="topbar">
        <div className="topbar-inner">
          <NavLink to="/" className="brand">✅ Task Manager</NavLink>
          <nav className="menu">
            <NavLink to="/" end>Beranda</NavLink>
            <NavLink to="/kategori">Kategori</NavLink>
            <NavLink to="/tugas">Tugas</NavLink>
            {isLoggedIn && <NavLink to="/profil">Profil</NavLink>}
          </nav>
          <div className="akun">
            {isLoggedIn ? (
              <>
                <span>{user.username} <span className={`badge ${isAdmin ? 'role-admin' : ''}`}>{user.role}</span></span>
                <button className="btn tipis kecil" onClick={keluar}>Keluar</button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="btn kecil">Masuk</NavLink>
                <NavLink to="/register" className="btn utama kecil">Daftar</NavLink>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="konten">
        <Outlet />
      </main>

      <footer className="footer">NPM {NPM} — {NAMA}</footer>
    </>
  );
}
