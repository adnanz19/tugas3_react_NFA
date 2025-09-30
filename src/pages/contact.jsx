import Header from "../components/header";

export default function Contact() {
  return (
    <>
      <Header />
      <div className="container py-4">
        <div className="p-5 mb-4 bg-body-tertiary rounded-3">
          <div className="container-fluid py-5">
            <h1 className="display-5 fw-bold">Hubungi Kami</h1>
            <p className="col-md-8 fs-4">
              Kami senang mendengar dari Anda! Baik untuk pertanyaan, masukan,
              atau sekadar menyapa, jangan ragu untuk menghubungi kami melalui
              salah satu cara di bawah ini.
            </p>
          </div>
        </div>

        <div className="row align-items-md-stretch">
          <div className="col-md-6 mb-4 mb-md-0">
            <div className="h-100 p-5 text-bg-dark rounded-3 d-flex flex-column">
              <h2>Kontak Langsung</h2>
              <p>
                Untuk respon yang lebih cepat, Anda bisa menghubungi kami
                langsung melalui kontak berikut.
              </p>
              <div className="d-grid gap-2 mt-auto">
                <a href="" className="btn btn-outline-light" type="button">
                  📧 Kirim Email
                </a>
                <a
                  href=""
                  rel="noopener noreferrer"
                  className="btn btn-outline-light"
                  type="button"
                >
                  💬 Chat di WhatsApp
                </a>
                <a
                  href=""
                  rel="noopener noreferrer"
                  className="btn btn-outline-light"
                  type="button"
                >
                  📱 Chat Kami via Instagram
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="h-100 p-5 bg-body-tertiary border rounded-3 d-flex flex-column">
              <h2>Lokasi Toko</h2>
              <p>
                Kunjungi toko fisik kami di:
                <br />
                <strong>Jl. Literasi No. 42, Jakarta Pusat, Indonesia.</strong>
              </p>
              <p>
                Ikuti kami untuk mendapatkan info buku terbaru dan promo
                menarik!
              </p>
              <a
                href=""
                rel="noopener noreferrer"
                className="btn btn-primary"
                type="button"
              >
                Lihat di Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
