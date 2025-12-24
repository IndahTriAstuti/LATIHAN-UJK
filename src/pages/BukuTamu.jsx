export default function BukuTamu() {
  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title mb-3">Silakan Isi Di Sini😊</h5>
              <form>
                <div className="mb-3">
                  <label htmlFor="nama" className="form-label">Nama</label>
                  <input
                    type="text"
                    className="form-control"
                    id="nama"
                    placeholder="Masukkan nama Anda"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    placeholder="nama@example.com"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="pesan" className="form-label">
                    Pertanyaan / Pesan
                  </label>
                  <textarea
                    className="form-control"
                    id="pesan"
                    rows="4"
                    placeholder="Tulis pesan Anda..."
                  ></textarea>
                </div>
                <div className="d-flex gap-2 mt-3">
                  <button type="submit" className="btn btn-primary">
                    Kirim
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
