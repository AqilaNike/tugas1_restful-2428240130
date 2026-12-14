import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import Field from '@/components/Field.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import { pesanError } from '@/utils/pesanError.js';

export default function Login() {
  const { login, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const tujuan = location.state?.dari || '/tugas';

  const [form, setForm] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});
  const [errorServer, setErrorServer] = useState(null);
  const [loading, setLoading] = useState(false);

  if (isLoggedIn && !loading) return <Navigate to={tujuan} replace />;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.username.trim()) err.username = 'Username wajib diisi';
    if (!form.password) err.password = 'Password wajib diisi';
    setErrors(err);
    if (Object.keys(err).length) return;

    setLoading(true);
    setErrorServer(null);
    try {
      await login(form.username.trim(), form.password);
      navigate(tujuan, { replace: true });
    } catch (e2) {
      setErrorServer(pesanError(e2));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="kartu form-kartu sempit" onSubmit={handleSubmit} noValidate>
      <h1 style={{ marginBottom: 14 }}>Masuk</h1>
      {location.state?.sukses && <div className="sukses">{location.state.sukses}</div>}
      {location.state?.pesan && <div className="error">{location.state.pesan}</div>}
      {errorServer && <div className="error">{errorServer}</div>}

      <Field label="Username" error={errors.username}>
        <input name="username" value={form.username} onChange={handleChange} autoComplete="username" autoFocus />
      </Field>
      <Field label="Password" error={errors.password}>
        <input name="password" type="password" value={form.password} onChange={handleChange} autoComplete="current-password" />
      </Field>
      <button className="btn utama lebar" disabled={loading}>{loading ? 'Memproses…' : 'Masuk'}</button>
      <p className="redup tengah" style={{ marginBottom: 0 }}>Belum punya akun? <Link to="/register">Daftar</Link></p>
    </form>
  );
}
