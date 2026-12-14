import { Link } from 'react-router';
import { useAuth } from '@/context/AuthContext.jsx';

export default function Beranda() {
  const { isLoggedIn, user } = useAuth();
  return (
    <>
      <div className="judul-halaman"><h1>Task Manager</h1></div>
      {isLoggedIn && <div className="sukses">Halo, <b>{user.username}</b>! Anda masuk sebagai <b>{user.role}</b>.</div>}
      <div className="beranda-grid">
        <div className="kartu">
          <h2>Kategori</h2>
          <p>Daftar kategori tugas dari API Tugas 3.</p>
          <Link className="btn" to="/kategori">Lihat kategori</Link>
        </div>
        <div className="kartu">
          <h2>Tugas</h2>
          <p>Daftar tugas dengan filter, sorting, dan pagination.</p>
          <Link className="btn" to="/tugas">Lihat tugas</Link>
        </div>
        <div className="kartu">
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
