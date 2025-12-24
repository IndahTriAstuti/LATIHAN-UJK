import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function EditSiswa() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [alamat, setAlamat] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://72.61.142.187:2025/api/siswa`)
      .then((res) => {
        const data = res.data.find((item) => item.id == id);
        if (!data) {
          alert("Data siswa tidak ditemukan");
          return;
        }
        console.log("res", res.data[0]);
        setNama(data.name || "");
        setEmail(data.email || "");
        setAlamat(data.alamat || "");
      })
      .catch((err) => {
        console.log("Gagal mengambil data:", err.message);
      })
      .finally(() => setLoading(false));
  }, [id]);

  // Update data
  const handleUpdate = (e) => {
    e.preventDefault();
    setLoading(true);

    axios
      .put(`http://72.61.142.187:2025/api/siswa/${id}`, {
        name: nama,
        email: email,
        alamat: alamat,
      })
      .then((res) => {
        alert("Data berhasil diupdate!");
        navigate("/data-siswa");
      })
      .catch((err) => {
        console.log(err);
        alert("Gagal memperbarui data!");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <>
      <div className="container mt-4">
        <div className="card p-5">
          <h4>Edit Siswa</h4>
          <form onSubmit={handleUpdate}>
            <div className="form-floating mb-3">
              <input
                type="text"
                className="form-control"
                id="floatingInputId"
                value={id}
                disabled
              />
              <label htmlFor="floatingInputId">ID</label>
            </div>

            <div className="form-floating mb-3">
              <input
                type="text"
                className="form-control"
                id="floatingInputNama"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
              />
              <label htmlFor="floatingInputNama">Nama Siswa</label>
            </div>

            <div className="form-floating mb-3">
              <input
                type="email"
                className="form-control"
                id="floatingInputEmail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <label htmlFor="floatingInputEmail">Email Siswa</label>
            </div>

            <div className="form-floating mb-3">
              <textarea
                className="form-control"
                id="floatingTextarea2"
                style={{ height: "100px" }}
                value={alamat}
                onChange={(e) => setAlamat(e.target.value)}
              ></textarea>
              <label htmlFor="floatingTextarea2">Alamat Siswa</label>
            </div>

            <button type="submit" className="btn btn-primary col-12 my-3" disabled={loading}>
              {loading ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
