export default function Features() {
  return (
    <>
      <div class="container px-4 py-5" id="featured-3">
        <h2 class="pb-2 border-bottom">Kenapa Memilih Kami?</h2>
        <div class="row g-4 py-5 row-cols-1 row-cols-lg-3">
          <div class="feature col">
            <div class="feature-icon d-inline-flex align-items-center justify-content-center fs-2 mb-3">
              <i
                className="fa-solid fa-bookmark"
                style={{ color: "#0d6efd" }}
              ></i>
            </div>
            <h3 class="fs-2 text-body-emphasis">Koleksi Terkurasi & Lengkap</h3>
            <p>
              Kami tidak hanya menjual buku, kami memilihnya. Dari judul
              terlaris internasional hingga permata tersembunyi dari penulis
              lokal, temukan buku favorit Anda berikutnya dengan mudah di antara
              ribuan pilihan berkualitas.
            </p>
            <a href="#" class="icon-link">
              Jelajahi Kategori
            </a>
          </div>
          <div class="feature col">
            <div class="feature-icon d-inline-flex align-items-center justify-content-center fs-2 mb-3">
              <i
                class="fa-solid fa-truck-fast"
                style={{ color: "#0d6efd" }}
              ></i>
            </div>
            <h3 class="fs-2 text-body-emphasis">
              Pengiriman Cepat & Terpercaya
            </h3>
            <p>
              Pesanan Anda kami kemas dengan aman dan kirimkan ke seluruh
              penjuru Indonesia. Nikmati proses belanja yang mudah, cepat, dan
              dijamin sampai di tangan Anda dalam kondisi sempurna.
            </p>
            <a href="#" class="icon-link">
              Cek Opsi Pengiriman
            </a>
          </div>
          <div class="feature col">
            <div class="feature-icon d-inline-flex align-items-center justify-content-center fs-2 mb-3">
              <i
                class="fa-solid fa-people-arrows"
                style={{ color: "#0d6efd" }}
              ></i>
            </div>
            <h3 class="fs-2 text-body-emphasis">Komunitas Pembaca Aktif</h3>
            <p>
              Bergabunglah dalam diskusi seru, ikuti klub buku online, dan
              hadiri acara virtual eksklusif bersama penulis favorit Anda. Di
              sini, Anda adalah bagian dari keluarga besar pecinta buku.
            </p>
            <a href="#" class="icon-link">
              Masuk ke Forum
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
