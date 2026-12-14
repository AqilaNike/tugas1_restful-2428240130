import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import api from '@/api/axios.js';
import Field from '@/components/Field.jsx';
import { pesanError } from '@/utils/pesanError.js';

const AWAL = { username: '', password: '', konfirmasi: '' };

// Aturan disamakan dengan backend: username min 3, password 8–72 byte
function validasi(f) {
  const e = {};
  const u = f.username.trim();
  if (!u) e.username = 'Username wajib diisi';
  else if (u.length < 3) e.username = 'Username minimal 3 karakter';
  else if (u.length > 30) e.username = 'Username maksimal 30 karakter';
  else if (!/^[a-zA-Z0-9_]+$/.test(u)) e.username = 'Hanya huruf, angka, dan underscore';

  if (!f.password) e.password = 'Password wajib diisi';
  else if (f.password.length < 8) e.password = 'Password minimal 8 karakter';
  else if (new TextEncoder().encode(f.password).length > 72) e.password = 'Password maksimal 72 byte';
  else if (!/[A-Za-z]/.test(f.password) || !/\d/.test(f.password)) e.password = 'Password harus mengandung huruf dan angka';

  if (!f.konfirmasi) e.konfirmasi = 'Konfirmasi password wajib diisi';
  else if (f.konfirmasi !== f.password) e.konfirmasi = 'Konfirmasi password tidak sama';
  return e;
}

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState(AWAL);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [errorServer, setErrorServer] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const baru = { ...form, [e.target.name]: e.target.value };
    setForm(baru);
    if (touched[e.target.name] || touched.konfirmasi) setErrors(validasi(baru));
  };
  const handleBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validasi(form));
  };
  const tampil = (n) => (touched[n] ? errors[n] : undefined);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const hasil = validasi(form);
    setErrors(hasil);
    setTouched({ username: true, password: true, konfirmasi: true });
    if (Object.keys(hasil).length) return;

    setLoading(true);
    setErrorServer(null);
    try {
      await api.post('/auth/register', { username: form.username.trim(), password: form.password });
      navigate('/login', { state: { sukses: 'Registrasi berhasil. Silakan masuk.' } });
    } catch (err) {
      setErrorServer(pesanError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="kartu form-kartu sempit" onSubmit={handleSubmit} noValidate>
      <h1 style={{ marginBottom: 14 }}>Daftar</h1>
      {errorServer && <div className="error">{errorServer}</div>}

      <Field label="Username" error={tampil('username')} hint="3–30 karakter: huruf, angka, underscore">
        <input name="username" value={form.username} onChange={handleChange} onBlur={handleBlur} autoComplete="username" />
      </Field>
      <Field label="Password" error={tampil('password')} hint="Minimal 8 karakter, ada huruf dan angka">
        <input name="password" type="password" value={form.password} onChange={handleChange} onBlur={handleBlur} autoComplete="new-password" />
      </Field>
      <Field label="Konfirmasi password" error={tampil('konfirmasi')}>
        <input name="konfirmasi" type="password" value={form.konfirmasi} onChange={handleChange} onBlur={handleBlur} autoComplete="new-password" />
      </Field>
      <button className="btn utama lebar" disabled={loading}>{loading ? 'Memproses…' : 'Daftar'}</button>
      <p className="redup tengah" style={{ marginBottom: 0 }}>Sudah punya akun? <Link to="/login">Masuk</Link></p>
    </form>
  );
}
