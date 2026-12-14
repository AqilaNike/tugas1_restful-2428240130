// Membaca nilai dari state bersarang: getNested(form, 'catatan.0.teks') atau 'alamat.kota'
export function getNested(obj, path) {
  return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
}

// Mengubah satu nilai bersarang tanpa memutasi state lama (mendukung objek dan array):
// setNested(form, 'catatan.0.teks', 'baru')
export function setNested(obj, path, value) {
  const [kunci, ...sisa] = path.split('.');
  const salin = Array.isArray(obj) ? [...obj] : { ...obj };
  if (sisa.length === 0) {
    salin[kunci] = value;
  } else {
    const anak = obj?.[kunci] ?? (/^\d+$/.test(sisa[0]) ? [] : {});
    salin[kunci] = setNested(anak, sisa.join('.'), value);
  }
  return salin;
}
