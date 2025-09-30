export default function Pricing() {
  return (
    <>
      <div className="container">
        <div className="pricing-header p-3 pb-md-4 mx-auto text-center">
          <h1 className="display-4 fw-normal text-body-emphasis">
            Paket Keanggotaan Klub Buku
          </h1>
          <p className="fs-5 text-body-secondary">
            Dapatkan lebih banyak dari setiap halaman yang Anda baca. Pilih
            paket keanggotaan yang paling sesuai untuk menikmati diskon
            eksklusif, gratis ongkir, dan berbagai keuntungan istimewa lainnya
            sebagai bagian dari komunitas kami.
          </p>
        </div>

        <div className="row row-cols-1 row-cols-md-3 mb-3 text-center">
          {/* Card: Free */}
          <div className="col">
            <div className="card mb-4 rounded-3 shadow-sm">
              <div className="card-header py-3">
                <h4 className="my-0 fw-normal">Dasar</h4>
              </div>
              <div className="card-body">
                <h1 className="card-title pricing-card-title">
                  Rp 0
                  <small className="text-body-secondary fw-light">/thn</small>
                </h1>
                <ul className="list-unstyled mt-3 mb-4">
                  <li>Wishlist buku tak terbatas</li>
                  <li>Kumpulkan poin setiap belanja</li>
                  <li>Akses ke forum komunitas</li>
                  <li>Newsletter mingguan</li>
                </ul>
                <button
                  type="button"
                  className="w-100 btn btn-lg btn-outline-primary"
                >
                  Daftar Gratis
                </button>
              </div>
            </div>
          </div>
          {/* Card: Pro */}
          <div className="col">
            <div className="card mb-4 rounded-3 shadow-sm">
              <div className="card-header py-3">
                <h4 className="my-0 fw-normal">Pembaca Setia</h4>
              </div>
              <div className="card-body">
                <h1 className="card-title pricing-card-title">
                  Rp 150rb
                  <small className="text-body-secondary fw-light">/thn</small>
                </h1>
                <ul className="list-unstyled mt-3 mb-4">
                  <li>Semua di paket Dasar</li>
                  <li>Diskon 10% semua buku</li>
                  <li>Gratis ongkir se-Indonesia</li>
                  <li>Akses awal ke masa promo</li>
                </ul>
                <button type="button" className="w-100 btn btn-lg btn-primary">
                  Jadi Anggota
                </button>
              </div>
            </div>
          </div>
          {/* Card: Enterprise */}
          <div className="col">
            <div className="card mb-4 rounded-3 shadow-sm border-primary">
              <div className="card-header py-3 text-bg-primary border-primary">
                <h4 className="my-0 fw-normal">Kolektor</h4>
              </div>
              <div className="card-body">
                <h1 className="card-title pricing-card-title">
                  Rp 300rb
                  <small className="text-body-secondary fw-light">/thn</small>
                </h1>
                <ul className="list-unstyled mt-3 mb-4">
                  <li>Semua di paket Pembaca Setia</li>
                  <li>Diskon 15% semua buku</li>
                  <li>Hadiah sambutan eksklusif</li>
                  <li>Undangan acara spesial penulis</li>
                </ul>
                <button type="button" className="w-100 btn btn-lg btn-primary">
                  Pilih Paket Premium
                </button>
              </div>
            </div>
          </div>
        </div>

        <h2 className="display-6 text-center mb-4">Perbandingan Paket</h2>
        <div className="table-responsive">
          <table className="table text-center">
            <thead>
              <tr>
                <th style={{ width: "34%" }}></th>
                <th style={{ width: "22%" }}>Gratis</th>
                <th style={{ width: "22%" }}>Pembaca Setia</th>
                <th style={{ width: "22%" }}>Kolektor</th>
              </tr>
            </thead>
            {/* Hanya satu <tbody> untuk semua baris */}
            <tbody>
              <tr>
                <th scope="row" className="text-start">
                  Akses Komunitas
                </th>
                <td>
                  <i class="fa-solid fa-check"></i>
                </td>
                <td>
                  <i class="fa-solid fa-check"></i>
                </td>
                <td>
                  <i class="fa-solid fa-check"></i>
                </td>
              </tr>
              <tr>
                <th scope="row" className="text-start">
                  Diskon Buku
                </th>
                <td></td>
                <td>
                  <i class="fa-solid fa-check"></i>
                </td>
                <td>
                  <i class="fa-solid fa-check"></i>
                </td>
              </tr>
              <tr>
                <th scope="row" className="text-start">
                  Gratis Ongkir
                </th>
                <td></td>
                <td>
                  <i class="fa-solid fa-check"></i>
                </td>
                <td>
                  <i class="fa-solid fa-check"></i>
                </td>
              </tr>
              <tr>
                <th scope="row" className="text-start">
                  Akses Awal Promo
                </th>
                <td></td>
                <td>
                  <i class="fa-solid fa-check"></i>
                </td>
                <td>
                  <i class="fa-solid fa-check"></i>
                </td>
              </tr>
              <tr>
                <th scope="row" className="text-start">
                  Undangan Eksklusif
                </th>
                <td></td>
                <td></td>
                <td>
                  <i class="fa-solid fa-check"></i>
                </td>
              </tr>
              <tr>
                <th scope="row" className="text-start">
                  Hadiah Sambutan
                </th>
                <td></td>
                <td></td>
                <td>
                  <i class="fa-solid fa-check"></i>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
