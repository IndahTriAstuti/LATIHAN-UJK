export default function Beranda() { 
  return (
    <div className="container py-4">
      <div className="row g-4 align-items-center">
        <div className="col-12 col-md-6">
        <img 
        src="sekolah.jpeg"
        alt="Sekolah"
        className="img-fluid rounded shadow-sm"
        />
        </div>
        <div className="col-12 col-md-6">
        <h3>VISI</h3>
        <p>
        Menjadi sekolah yang bermutu dan unggul dalam ilmu pengetahuan dan teknologi informasi berdasarkan iman dan taqwa, berkarakter bangsa, serta berbudaya lingkungan.
        </p>
        <h3>MISI</h3>
        <ol>
        <li className="mb-2">Menyelenggarakan pendidikan di bidang teknologi telekomunikasi dan informasi.</li>
        <li className="mb-2">Mengembangkan kurikulum yang mendukung kebutuhan pengguna lulusan.</li>
        <li className="mb-2">Menciptakan suasana akademis yang dilandasi iman dan taqwa.</li>
        <li className="mb-2">Menghasilkan lulusan yang berkarakter bangsa dan berbudaya lingkungan.</li>
      </ol>
        </div>
      </div>
    </div>
  );
}