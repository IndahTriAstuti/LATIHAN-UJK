export default function DataGuru() {
  const teachers = [
    { id: 1, name: "Budi Santoso", subject: "Matematika" },
    { id: 2, name: "Siti Aminah", subject: "Bahasa Indonesia" },
    { id: 3, name: "Agus Salim", subject: "Ilmu Pengetahuan Alam" },
    { id: 4, name: "Rina Putri", subject: "Bahasa Inggris" },
    { id: 5, name: "Dewi Lestari", subject: "PPKN" },
  ];
  return (
    <div className="container py-4">
      <h2 className="mb-4">Informasi Guru & Mata Pelajaran</h2>
      <div className="card shadow-sm">
        <div className="card-body">
          <table className="table table-striped table-bordered align-middle">
            <thead className="table-primary">
              <tr>
                <th style={{ width: "50px" }}>No</th>
                <th>Nama Guru</th>
                <th>Mata Pelajaran</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map((guru) => (
                <tr key={guru.id}>
                  <td>{guru.id}</td>
                  <td>{guru.name}</td>
                  <td>{guru.subject}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
