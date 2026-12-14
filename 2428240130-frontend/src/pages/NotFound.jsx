import { Link } from 'react-router';

export default function NotFound() {
  return (
    <div className="kartu form-kartu tengah">
      <h1>404</h1>
      <p className="redup">Halaman tidak ditemukan.</p>
      <Link className="btn" to="/">Kembali ke beranda</Link>
    </div>
  );
}
