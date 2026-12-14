import { useEffect, useState } from 'react';
import api from '@/api/axios.js';
import { pesanError } from '@/utils/pesanError.js';

export default function Kategori() {
  const [kategori, setKategori] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get('/categories')
      .then((res) => setKategori(res.data.data))
      .catch((err) => setError(pesanError(err)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <div className="judul-halaman"><h1>Kategori</h1></div>
      {loading && <p className="redup">Memuat…</p>}
      {error && <div className="error">{error}</div>}
      {!loading && !error && (
        <div className="kartu tabel-wrap">
          <table>
            <thead><tr><th>No</th><th>Nama</th><th>Deskripsi</th><th>Warna</th></tr></thead>
            <tbody>
              {kategori.map((k, i) => (
                <tr key={k._id}>
                  <td>{i + 1}</td>
                  <td><b>{k.nama}</b></td>
                  <td>{k.deskripsi || '—'}</td>
                  <td className="mono"><span className="dot" style={{ background: k.warna }} />{k.warna}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {kategori.length === 0 && <p className="kosong">Belum ada kategori. Jalankan <code>node seed.js</code> di backend.</p>}
        </div>
      )}
    </>
  );
}
