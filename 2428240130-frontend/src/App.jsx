import { Route, Routes } from 'react-router';
import Layout from '@/components/Layout.jsx';
import ProtectedRoute from '@/components/ProtectedRoute.jsx';
import Beranda from '@/pages/Beranda.jsx';
import Kategori from '@/pages/Kategori.jsx';
import Tugas from '@/pages/Tugas.jsx';
import TugasForm from '@/pages/TugasForm.jsx';
import Login from '@/pages/Login.jsx';
import Register from '@/pages/Register.jsx';
import Profil from '@/pages/Profil.jsx';
import NotFound from '@/pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Publik */}
        <Route index element={<Beranda />} />
        <Route path="kategori" element={<Kategori />} />
        <Route path="tugas" element={<Tugas />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />

        {/* Wajib login (user atau admin) */}
        <Route element={<ProtectedRoute />}>
          <Route path="profil" element={<Profil />} />
          <Route path="tugas/tambah" element={<TugasForm />} />
          <Route path="tugas/:id/edit" element={<TugasForm />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
