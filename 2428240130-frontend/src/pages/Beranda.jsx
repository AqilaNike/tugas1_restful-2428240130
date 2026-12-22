import { Link } from 'react-router';
import { useAuth } from '@/context/AuthContext.jsx';

export default function Beranda() {
  const { isLoggedIn, user } = useAuth();
  return (
    <>
      <section className="hero-am">
        <div className="hero-kicker">AM // PAW II EDITION</div>
        <h1 className="hero-title">Task Manager</h1>
        <svg className="hero-wave" viewBox="0 0 600 64" fill="none" aria-hidden="true">
          <path
            d="M0 32H170C186 32 192 26 200 26C208 26 212 38 220 38C228 38 232 18 242 18C252 18 256 46 266 46C276 46 280 6 290 6C300 6 304 58 314 58C324 58 328 12 338 12C348 12 352 48 362 48C372 48 376 22 384 22C392 22 396 36 404 36C412 36 416 32 430 32H600"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p className="hero-sub">Kelola tugas, kategori, dan progres harian dalam satu ruang kerja gelap bergaya monokrom.</p>
      </section>

      {isLoggedIn && <div className="sukses">Halo, <b>{user.username}</b>! Anda masuk sebagai <b>{user.role}</b>.</div>}
      <div className="beranda-grid">
        <div className="kartu">
          <span className="kartu-idx">01</span>
          <h2>Kategori</h2>
          <p>Daftar kategori tugas dari API Tugas 3.</p>
          <Link className="btn" to="/kategori">Lihat kategori</Link>
        </div>
        <div className="kartu">
          <span className="kartu-idx">02</span>
          <h2>Tugas</h2>
          <p>Daftar tugas dengan filter, sorting, dan pagination.</p>
          <Link className="btn" to="/tugas">Lihat tugas</Link>
        </div>
        <div className="kartu">
          <span className="kartu-idx">03</span>
          <h2>{isLoggedIn ? 'Profil' : 'Akun'}</h2>
          <p>{isLoggedIn ? 'Data akun dari token JWT.' : 'Masuk atau daftar untuk mengelola tugas.'}</p>
          {isLoggedIn
            ? <Link className="btn" to="/profil">Lihat profil</Link>
            : <Link className="btn utama" to="/login">Masuk</Link>}
        </div>
      </div>
    </>
  );
}
