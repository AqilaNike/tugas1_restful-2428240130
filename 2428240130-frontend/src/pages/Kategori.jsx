import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router';
import api from '@/api/axios.js';
import Field from '@/components/Field.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import { pesanError } from '@/utils/pesanError.js';

const AWAL = { nama: '', deskripsi: '', warna: '#c9a96e' };

function validasi(f) {
  const e = {};
  const nama = f.nama.trim();
  if (!nama) e.nama = 'Nama kategori wajib diisi';
  else if (nama.length < 2) e.nama = 'Nama kategori minimal 2 karakter';
  else if (nama.length > 50) e.nama = 'Nama kategori maksimal 50 karakter';

  if (f.deskripsi.trim().length > 200) e.deskripsi = 'Deskripsi maksimal 200 karakter';
  if (!/^#[0-9a-fA-F]{6}$/.test(f.warna)) e.warna = 'Pilih warna yang valid';
  return e;
}

export default function Kategori() {
  const { isLoggedIn } = useAuth();

  const [kategori, setKategori] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [info, setInfo] = useState(null);

  const [tampilForm, setTampilForm] = useState(false);
  const [form, setForm] = useState(AWAL);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [errorServer, setErrorServer] = useState(null);
  const [saving, setSaving] = useState(false);

  const muat = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/categories');
      setKategori(res.data.data);
    } catch (err) {
      setError(pesanError(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { muat(); }, [muat]);

  const handleChange = (e) => {
    const baru = { ...form, [e.target.name]: e.target.value };
    setForm(baru);
    if (touched[e.target.name]) setErrors(validasi(baru));
  };

  const handleBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validasi(form));
  };

  const tampilErr = (nama) => (touched[nama] ? errors[nama] : undefined);

  const tutupForm = () => {
    setTampilForm(false);
    setForm(AWAL);
    setErrors({});
    setTouched({});
    setErrorServer(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorServer(null);
    setInfo(null);
    const hasil = validasi(form);
    setErrors(hasil);
    setTouched({ nama: true, deskripsi: true, warna: true });
    if (Object.keys(hasil).length > 0) return;

    setSaving(true);
    try {
      const { data } = await api.post('/categories', {
        nama: form.nama.trim(),
        deskripsi: form.deskripsi.trim(),
        warna: form.warna,
      });
      setInfo(`Kategori "${data.data.nama}" berhasil ditambahkan.`);
      tutupForm();
      await muat();
    } catch (err) {
      setErrorServer(pesanError(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="judul-halaman">
        <h1>Kategori</h1>
        {isLoggedIn ? (
          <button
            type="button"
            className={`btn ${tampilForm ? 'tipis' : 'utama'}`}
            onClick={() => (tampilForm ? tutupForm() : setTampilForm(true))}
          >
            {tampilForm ? 'Tutup form' : '+ Tambah kategori'}
          </button>
        ) : (
          <Link className="btn tipis" to="/login">Masuk untuk menambah kategori</Link>
        )}
      </div>

      {info && <div className="sukses">{info}</div>}
      {error && <div className="error">{error}</div>}

      {isLoggedIn && tampilForm && (
        <form className="kartu form-kartu" style={{ marginBottom: 18 }} onSubmit={handleSubmit} noValidate>
          <h2>Tambah Kategori</h2>
          {errorServer && <div className="error">{errorServer}</div>}

          <div className="grid-2">
            <Field label="Nama kategori" wajib error={tampilErr('nama')}>
              <input
                name="nama"
                value={form.nama}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Mis. Organisasi, Pribadi, Kuliah"
                autoFocus
              />
            </Field>

            <Field label="Warna label" wajib error={tampilErr('warna')}>
              <div className="warna-picker">
                <input
                  type="color"
                  name="warna"
                  value={form.warna}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-label="Pilih warna kategori"
                />
                <span className="mono">{form.warna}</span>
              </div>
            </Field>
          </div>

          <Field label="Deskripsi" error={tampilErr('deskripsi')} hint="Opsional, maksimal 200 karakter">
            <input
              name="deskripsi"
              value={form.deskripsi}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Keterangan singkat kategori"
            />
          </Field>

          <div className="aksi-form">
            <button type="submit" className="btn utama" disabled={saving}>
              {saving ? 'Menyimpan…' : 'Simpan kategori'}
            </button>
            <button type="button" className="btn tipis" onClick={tutupForm} disabled={saving}>
              Batal
            </button>
          </div>
        </form>
      )}

      {loading && <p className="redup">Memuat…</p>}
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
          {kategori.length === 0 && <p className="kosong">Belum ada kategori. Jalankan <code>node seed.js</code> di backend atau tambah kategori di atas.</p>}
        </div>
      )}
    </>
  );
}
