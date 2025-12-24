import { Routes, Route, Link } from "react-router-dom";
import Beranda from "../pages/Beranda";
import BukuTamu from "../pages/BukuTamu";
import DataGuru from "../pages/DataGuru";
import DataSiswa from "../pages/DataSiswa";
import EditForm from "../pages/EditForm";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Beranda />} />
      <Route path="/data-guru" element={<DataGuru />} />
      <Route path="/buku-tamu" element={<BukuTamu />} />
      <Route path="/data-siswa" element={<DataSiswa />} />
      <Route path="/data-siswa/edit/:id" element={<EditForm/>} />
    </Routes>
  );
}

export default App;
