import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import api from '@/api/axios.js';
import Field from '@/components/Field.jsx';
import { getNested, setNested } from '@/utils/nested.js';
import { pesanError } from '@/utils/pesanError.js';

// State bersarang: catatan adalah array objek -> nama input 'catatan.0.teks'
const AWAL = {
  judul: '',
  deskripsi: '',
  prioritas: 'sedang',
  tenggat: '',
  selesai: false,
  kategori: '',
  catatan: [],
};

// Mengembalikan objek error datar; kuncinya sama dengan atribut name input
function validasi(f) {
  const e = {};
  const judul = f.judul.trim();
  if (!judul) e.judul = 'Judul wajib diisi';
  else if (judul.length < 3) e.judul = 'Judul minimal 3 karakter';
  else if (judul.length > 100) e.judul = 'Judul maksimal 100 karakter';

  if (f.deskripsi.trim().length > 300) e.deskripsi = 'Deskripsi maksimal 300 karakter';

  if (!['rendah', 'sedang', 'tinggi'].includes(f.prioritas)) e.prioritas = 'Pilih prioritas';

  if (!f.tenggat) e.tenggat = 'Tenggat wajib diisi';
  else if (Number.isNaN(new Date(f.tenggat).getTime())) e.tenggat = 'Tanggal tidak valid';

  if (!f.kategori) e.kategori = 'Pilih kategori';

  f.catatan.forEach((c, i) => {
    const teks = c.teks.trim();
    if (!teks) e[`catatan.${i}.teks`] = 'Isi catatan tidak boleh kosong (atau hapus baris ini)';
    else if (teks.length > 200) e[`catatan.${i}.teks`] = 'Catatan maksimal 200 karakter';
  });
  return e;
}

export default function TugasForm() {
  const { id } = useParams();
  const edit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(AWAL);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [kategoriList, setKategoriList] = useState([]);
  const [loading, setLoading] = useState(edit);
  const [saving, setSaving] = useState(false);
  const [errorServer, setErrorServer] = useState(null);

  useEffect(() => {
    api.get('/categories')
      .then((r) => setKategoriList(r.data.data))
      .catch((e) => setErrorServer(pesanError(e)));
  }, []);

  // Mode edit: ambil data lama lalu isi formulir
  useEffect(() => {
    if (!edit) return;
    api.get(`/tasks/${id}`)
      .then(({ data }) => {
        const t = data.data;
        setForm({
          judul: t.judul ?? '',
          deskripsi: t.deskripsi ?? '',
          prioritas: t.prioritas ?? 'sedang',
          tenggat: t.tenggat ? t.tenggat.slice(0, 10) : '', // yyyy-mm-dd untuk <input type="date">
          selesai: Boolean(t.selesai),
          kategori: t.kategori?._id ?? '',
          catatan: (t.catatan ?? []).map((c) => ({ _id: c._id, teks: c.teks, createdAt: c.createdAt })),
        });
      })
      .catch((e) => setErrorServer(pesanError(e)))
      .finally(() => setLoading(false));
  }, [edit, id]);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target; // name bisa 'catatan.0.teks'
    const baru = setNested(form, name, type === 'checkbox' ? checked : value);
    setForm(baru);
    if (touched[name]) setErrors(validasi(baru)); // validasi ulang saat mengetik
  };

  const handleBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validasi(form));
  };

  const tampilError = (nama) => (touched[nama] ? errors[nama] : undefined);

  const tambahCatatan = () => setForm((f) => ({ ...f, catatan: [...f.catatan, { teks: '' }] }));

  const hapusCatatan = (idx) => {
    const baru = { ...form, catatan: form.catatan.filter((_, i) => i !== idx) };
    setForm(baru);
    setTouched((t) => {
      const sisa = { ...t };
      Object.keys(sisa).filter((k) => k.startsWith('catatan.')).forEach((k) => delete sisa[k]);
      return sisa;
    });
    setErrors(validasi(baru));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorServer(null);
    const hasil = validasi(form);
    setErrors(hasil);
    const semua = { judul: true, deskripsi: true, prioritas: true, tenggat: true, kategori: true };
    form.catatan.forEach((_, i) => { semua[`catatan.${i}.teks`] = true; });
    setTouched(semua);
    if (Object.keys(hasil).length > 0) return;

    const payload = {
      judul: form.judul.trim(),
      deskripsi: form.deskripsi.trim(),
      prioritas: form.prioritas,
      tenggat: form.tenggat,
      selesai: form.selesai,
      kategori: form.kategori,
      catatan: form.catatan.map((c) => ({
        ...(c._id ? { _id: c._id } : {}),
        ...(c.createdAt ? { createdAt: c.createdAt } : {}),
        teks: c.teks.trim(),
      })),
    };

    setSaving(true);
    try {
      if (edit) await api.put(`/tasks/${id}`, payload);
      else await api.post('/tasks', payload);
      navigate('/tugas');
    } catch (err) {
      setErrorServer(pesanError(err));
    } finally {
      setSaving(false);
    }
  };

  const input = (name, props = {}) => (
    <input name={name} value={getNested(form, name)} onChange={handleChange} onBlur={handleBlur} {...props} />
  );

  if (loading) return <p className="redup">Memuat…</p>;

  return (
    <>
      <div className="judul-halaman"><h1>{edit ? 'Edit Tugas' : 'Tambah Tugas'}</h1></div>
      <form className="kartu form-kartu" onSubmit={handleSubmit} noValidate>
        {errorServer && <div className="error">{errorServer}</div>}

        <Field label="Judul" wajib error={tampilError('judul')}>
          {input('judul', { placeholder: 'Mis. Mengerjakan laporan praktikum' })}
        </Field>

        <Field label="Deskripsi" error={tampilError('deskripsi')} hint="Opsional, maksimal 300 karakter">
          <input name="deskripsi" value={form.deskripsi} onChange={handleChange} onBlur={handleBlur} />
        </Field>

        <div className="grid-2">
          <Field label="Prioritas" wajib error={tampilError('prioritas')}>
            <select name="prioritas" value={form.prioritas} onChange={handleChange} onBlur={handleBlur}>
              <option value="rendah">Rendah</option>
              <option value="sedang">Sedang</option>
              <option value="tinggi">Tinggi</option>
            </select>
          </Field>
          <Field label="Tenggat" wajib error={tampilError('tenggat')}>
            {input('tenggat', { type: 'date' })}
          </Field>
        </div>

        <Field label="Kategori" wajib error={tampilError('kategori')}>
          <select name="kategori" value={form.kategori} onChange={handleChange} onBlur={handleBlur}>
            <option value="">— Pilih kategori —</option>
            {kategoriList.map((k) => <option key={k._id} value={k._id}>{k.nama}</option>)}
          </select>
        </Field>

        <label className="centang">
          <input type="checkbox" name="selesai" checked={form.selesai} onChange={handleChange} />
          Tandai sudah selesai
        </label>

        <fieldset>
          <legend>Catatan</legend>
          {form.catatan.length === 0 && <p className="redup" style={{ marginTop: 0 }}>Belum ada catatan.</p>}
          {form.catatan.map((_, i) => (
            <div className="catatan-baris" key={form.catatan[i]._id ?? `baru-${i}`}>
              <Field label={`Catatan ${i + 1}`} error={tampilError(`catatan.${i}.teks`)}>
                {input(`catatan.${i}.teks`, { placeholder: 'Tulis catatan…' })}
              </Field>
              <button type="button" className="btn kecil bahaya" style={{ marginTop: 26 }} onClick={() => hapusCatatan(i)}>Hapus</button>
            </div>
          ))}
          <div style={{ marginBottom: 14 }}>
            <button type="button" className="btn kecil" onClick={tambahCatatan}>+ Tambah catatan</button>
          </div>
        </fieldset>

        <div className="aksi-form">
          <button type="submit" className="btn utama" disabled={saving}>
            {saving ? 'Menyimpan…' : edit ? 'Simpan perubahan' : 'Simpan'}
          </button>
          <button type="button" className="btn tipis" onClick={() => navigate('/tugas')} disabled={saving}>Batal</button>
        </div>
      </form>
    </>
  );
}
