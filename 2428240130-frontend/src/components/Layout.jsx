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
          <NavLink to="/" className="brand">
            <svg className="brand-wave" viewBox="0 0 64 20" fill="none" aria-hidden="true">
              <path
                d="M1 10H12L16 10C18 10 19.5 6 21 6C22.5 6 23.5 14 25.5 14C27.5 14 29 2 32 2C35 2 36.5 18 38.5 18C40.5 18 41.5 6 43 6C44.5 6 46 10 48 10H63"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Task Manager</span>
          </NavLink>
          <nav className="menu">
            <NavLink to="/" end>Beranda</NavLink>
            <NavLink to="/kategori">Kategori</NavLink>
            <NavLink to="/tugas">Tugas</NavLink>
            {isLoggedIn && <NavLink to="/profil">Profil</NavLink>}
          </nav>
          <div className="akun">
            {isLoggedIn ? (
              <>
                <span className="akun-info">{user.username} <span className={`badge ${isAdmin ? 'role-admin' : ''}`}>{user.role}</span></span>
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

      <footer className="footer">
        <svg className="footer-wave" viewBox="0 0 320 28" fill="none" aria-hidden="true">
          <path
            d="M0 14H105C113 14 117 11 121 11C125 11 127 17 131 17C135 17 137 6 142 6C147 6 149 22 154 22C159 22 161 2 166 2C171 2 173 24 178 24C183 24 185 8 190 8C195 8 197 17 201 17C205 17 207 14 215 14H320"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
        <div>NPM {NPM} — {NAMA}</div>
      </footer>
    </>
  );
}
