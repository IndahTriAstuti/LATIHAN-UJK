import axios from "axios";
import { useEffect, useState } from "react";
import { FaRegTrashAlt, FaEdit, FaPlus } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

export default function DataSiswa() {
  const navigate = useNavigate();
  const [siswa, setSiswa] = useState([]);
  const [loading, setLoading] = useState(false);
  const [namaSiswa, setNamaSiswa] = useState("");
  const [emailSiswa, setEmailSiswa] = useState("");
  const [alamatSiswa, setAlamatSiswa] = useState("");

  const fetchData = () => {
    setLoading(true);
    axios
      .get("http://72.61.142.187:2025/api/siswa")
      .then((response) => {
        setSiswa(response.data);
      })
      .catch((error) => {
        console.error("GET error:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  // tambah data (POST) 
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    axios
      .post("http://72.61.142.187:2025/api/siswa", {
        name: namaSiswa,
        email: emailSiswa,
        alamat: alamatSiswa,
      })
      .then((res) => {
        alert("Data berhasil diupdate");
        navigate("/data-siswa");
        fetchData();
      })
      .catch((error) => {
        console.error("POST error:", error);
      })
      .finally(() => {
        setLoading(false);
        setNamaSiswa("");
        setEmailSiswa("");
        setAlamatSiswa("");
      });
  };

  // hapus data pake query param id
  const handleDelete = (id) => {
    if (!window.confirm("Apakah anda yakin akan menghapus data ini?")) return;

    setLoading(true);
    axios
      .delete(`http://72.61.142.187:2025/api/siswa/${id}`)
      .then(() => {
        alert("Data Berhasil Terhapus");
        fetchData();
      })
      .catch((err) => {
        console.error("DELETE error:", err);
        alert("Gagal menghapus data (cek console)");
      })
      .finally(() => setLoading(false));
  };

  return (
    <>
      <div className="container mt-4">
        <div className="d-flex justify-content-end my-3">
          <button
            type="button"
            className="flex btn btn-success"
            style={{ width: 120 }}
            data-bs-toggle="modal"
            data-bs-target="#tambahModal"
          >
            <FaPlus/>
            &nbsp;Tambah 
          </button>
        </div>

        <div className="card">
          <div className="card-header">Data Siswa</div>
          <div className="card-body">
            <table className="table">
              <thead>
                <tr>
                  <th>NO</th>
                  <th>ID</th>
                  <th>NAMA SISWA</th>
                  <th>EMAIL SISWA</th>
                  <th>ALAMAT SISWA</th>
                  <th>AKSI</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr>
                    <td colSpan={6} align="center">
                      <div className="spinner-border text-secondary" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    </td>
                  </tr>
                )}

                {!loading && siswa && siswa.length > 0
                  ? siswa.map((item, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{item.id}</td>
                        <td>{item.name}</td>
                        <td>{item.email}</td>
                        <td>{item.alamat}</td>
                        <td>
                          <Link
                            to={`/data-siswa/edit/${item.id}`}
                            className="btn btn-primary btn-sm me-2"
                          >
                            <FaEdit />
                            &nbsp;Edit
                          </Link>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(item.id)}
                          >
                            <FaRegTrashAlt/> 
                            &nbsp;Hapus
                          </button>
                        </td>
                      </tr>
                    ))
                  : !loading && (
                      <tr>
                        <td colSpan={6} className="text-center">
                          Tidak ada data
                        </td>
                      </tr>
                    )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div
        className="modal fade"
        id="tambahModal"
        tabIndex={-1}
        aria-labelledby="tambahModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <form className="modal-content" onSubmit={handleSubmit}>
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="tambahModalLabel">
                Tambah Siswa
              </h1>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>

            <div className="modal-body">
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control"
                  id="floatingInputNama"
                  placeholder="Nama Siswa"
                  value={namaSiswa}
                  onChange={(e) => setNamaSiswa(e.target.value)}
                />
                <label htmlFor="floatingInputNama">Nama Siswa</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="email"
                  className="form-control"
                  id="floatingInputEmail"
                  placeholder="Email Siswa"
                  value={emailSiswa}
                  onChange={(e) => setEmailSiswa(e.target.value)}
                />
                <label htmlFor="floatingInputEmail">Email Siswa</label>
              </div>
              <div className="form-floating">
                <textarea
                  className="form-control"
                  id="floatingTextarea2"
                  style={{ height: "100px" }}
                  placeholder="Alamat Siswa"
                  value={alamatSiswa}
                  onChange={(e) => setAlamatSiswa(e.target.value)}
                />
                <label htmlFor="floatingTextarea2">Alamat Siswa</label>
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                Batal
              </button>
              <button type="submit" className="btn btn-primary">
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
