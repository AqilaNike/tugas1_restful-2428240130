import { useEffect, useState } from 'react';
import api from '@/api/axios.js';
import { pesanError } from '@/utils/pesanError.js';

// Halaman wajib login: memanggil GET /auth/me (token dikirim otomatis oleh interceptor)
export default function Profil() {
  const [me, setMe] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get('/auth/me').then((r) => setMe(r.data)).catch((e) => setError(pesanError(e)));
  }, []);

  return (
    <>
      <div className="judul-halaman"><h1>Profil Saya</h1></div>
      {error && <div className="error">{error}</div>}
      {!me && !error && <p className="redup">Memuat…</p>}
      {me && (
        <div className="kartu form-kartu">
          <dl className="info-list">
            <dt>ID</dt><dd className="mono">{me.id}</dd>
            <dt>Username</dt><dd>{me.username}</dd>
            <dt>Role</dt><dd><span className={`badge ${me.role === 'admin' ? 'role-admin' : ''}`}>{me.role}</span></dd>
            <dt>Token berlaku</dt><dd>{new Date(me.berlakuSampai).toLocaleString('id-ID')}</dd>
          </dl>
        </div>
      )}
    </>
  );
}
