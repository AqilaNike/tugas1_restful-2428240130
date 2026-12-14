import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import api from '@/api/axios.js';
import { useAuth } from '@/context/AuthContext.jsx';
import { pesanError } from '@/utils/pesanError.js';

const LIMIT = 5; // sama dengan bawaan API

const tglIndo = (iso) =>
  new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

export default function Tugas() {
  const { isLoggedIn, isAdmin } = useAuth();

  const [hasil, setHasil] = useState({ data: [], currentPage: 1, totalData: 0, totalPages: 1 });
  const [filter, setFilter] = useState({ prioritas: '', selesai: '', sort: '-createdAt' });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [info, setInfo] = useState(null);
  const [hapus, setHapus] = useState(null);
  const [menghapus, setMenghapus] = useState(false);
  const dialogRef = useRef(null);

  const muat = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // 'selesai' hanya dikirim bila dipilih: API menganggap string kosong sebagai filter false
      const params = { page, limit: LIMIT, sort: filter.sort };
      if (filter.prioritas) params.prioritas = filter.prioritas;
      if (filter.selesai) params.selesai = filter.selesai;
      const { data } = await api.get('/tasks', { params });
      setHasil(data);
    } catch (err) {
      setError(pesanError(err));
    } finally {
      setLoading(false);
    }
  }, [page, filter]);

  useEffect(() => { muat(); }, [muat]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (hapus && !d.open) d.showModal();
    if (!hapus && d.open) d.close();
  }, [hapus]);

  const ubahFilter = (nama, nilai) => {
    setPage(1);
    setFilter((f) => ({ ...f, [nama]: nilai }));
  };

  const konfirmasiHapus = async () => {
    setMenghapus(true);
    try {
      await api.delete(`/tasks/${hapus._id}`);
      setInfo(`Tugas "${hapus.judul}" berhasil dihapus.`);
      setHapus(null);
      if (hasil.data.length === 1 && page > 1) setPage(page - 1);
      else muat();
    } catch (err) {
      setError(pesanError(err));
      setHapus(null);
    } finally {
      setMenghapus(false);
    }
  };

  const mulai = (hasil.currentPage - 1) * LIMIT;
  const sekarang = new Date();

  return (
    <>
      <div className="judul-halaman">
        <h1>Daftar Tugas</h1>
        {isLoggedIn
          ? <Link className="btn utama" to="/tugas/tambah">+ Tambah tugas</Link>
          : <Link className="btn tipis" to="/login">Masuk untuk menambah tugas</Link>}
      </div>

      {info && <div className="sukses">{info}</div>}
      {error && <div className="error">{error}</div>}

      <div className="kartu" style={{ padding: 16, marginBottom: 14 }}>
        <div className="filter">
          <label className="field">
            <span>Prioritas</span>
            <select value={filter.prioritas} onChange={(e) => ubahFilter('prioritas', e.target.value)}>
              <option value="">Semua</option>
              <option value="tinggi">Tinggi</option>
              <option value="sedang">Sedang</option>
              <option value="rendah">Rendah</option>
            </select>
          </label>
          <label className="field">
            <span>Status</span>
            <select value={filter.selesai} onChange={(e) => ubahFilter('selesai', e.target.value)}>
              <option value="">Semua</option>
              <option value="false">Belum selesai</option>
              <option value="true">Selesai</option>
            </select>
          </label>
          <label className="field">
            <span>Urutkan</span>
            <select value={filter.sort} onChange={(e) => ubahFilter('sort', e.target.value)}>
              <option value="-createdAt">Terbaru dibuat</option>
              <option value="tenggat">Tenggat terdekat</option>
              <option value="-tenggat">Tenggat terjauh</option>
              <option value="judul">Judul A–Z</option>
              <option value="-judul">Judul Z–A</option>
            </select>
          </label>
        </div>
      </div>

      <div className="kartu tabel-wrap">
        <table>
          <thead>
            <tr>
              <th>No</th><th>Judul</th><th>Kategori</th><th>Prioritas</th><th>Tenggat</th><th>Status</th>
              {isLoggedIn && <th className="kanan">Aksi</th>}
            </tr>
          </thead>
          <tbody>
            {!loading && hasil.data.map((t, i) => {
              const terlambat = !t.selesai && new Date(t.tenggat) < sekarang;
              return (
                <tr key={t._id}>
                  <td>{mulai + i + 1}</td>
                  <td>
                    <span className={`judul-tugas ${t.selesai ? 'selesai-teks' : ''}`}>{t.judul}</span>
                    {t.deskripsi && <span className="sub">{t.deskripsi}</span>}
                    {t.catatan?.length > 0 && <span className="sub">📝 {t.catatan.length} catatan</span>}
                  </td>
                  <td>
                    {t.kategori
                      ? <span className="nowrap"><span className="dot" style={{ background: t.kategori.warna }} />{t.kategori.nama}</span>
                      : '—'}
                  </td>
                  <td><span className={`badge prio-${t.prioritas}`}>{t.prioritas}</span></td>
                  <td className="nowrap">
                    {tglIndo(t.tenggat)}
                    {terlambat && <span className="terlambat"> • terlambat</span>}
                  </td>
                  <td>{t.selesai ? <span className="badge prio-rendah">Selesai</span> : <span className="badge">Belum</span>}</td>
                  {isLoggedIn && (
                    <td className="kanan nowrap">
                      <div className="aksi-tabel">
                        <Link className="btn kecil" to={`/tugas/${t._id}/edit`}>Edit</Link>
                        {isAdmin && <button className="btn kecil bahaya" onClick={() => setHapus(t)}>Hapus</button>}
                      </div>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
        {loading && <p className="kosong">Memuat…</p>}
        {!loading && !error && hasil.data.length === 0 && <p className="kosong">Tidak ada tugas.</p>}
      </div>

      <div className="pagination">
        <span className="redup">Total {hasil.totalData} tugas • halaman {hasil.currentPage} dari {hasil.totalPages || 1}</span>
        <div className="pagination-tombol">
          <button className="btn tipis kecil" disabled={page <= 1 || loading} onClick={() => setPage(page - 1)}>← Sebelumnya</button>
          <button className="btn tipis kecil" disabled={page >= hasil.totalPages || loading} onClick={() => setPage(page + 1)}>Berikutnya →</button>
        </div>
      </div>

      <dialog ref={dialogRef} className="dialog" onClose={() => setHapus(null)}>
        <h2>Hapus tugas?</h2>
        <p>Tugas <b>{hapus?.judul}</b> akan dihapus permanen.</p>
        <div className="aksi-dialog">
          <button className="btn tipis" onClick={() => setHapus(null)} disabled={menghapus}>Batal</button>
          <button className="btn bahaya" onClick={konfirmasiHapus} disabled={menghapus}>
            {menghapus ? 'Menghapus…' : 'Ya, hapus'}
          </button>
        </div>
      </dialog>
    </>
  );
}
