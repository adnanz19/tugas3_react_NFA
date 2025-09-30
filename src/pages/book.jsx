import Header from "../components/header";
import booksData from "../utils/books";
import { useState } from "react";
export default function Book() {
  const [bookList, setBookList] = useState([...booksData]);

  const handleCLick = () => {
    const newBook = {
      id: bookList.length + 1,
      title: "To Kill a Mockingbird",
      year: 1960,
      author: "Harper Lee",
      description: "A classic novel about racial injustice, tolerance, and the loss of innocence in a small Alabama town during the 1930s.",
      image: "https://ebooks.gramedia.com/ebook-covers/25313/image_highres/HCO_TKAM2018MTH11.jpeg",
    };
    setBookList((prevList) => [...prevList, newBook]);
    alert("Buku berhasil ditambahkan!");
  };

  return (
    <>
      <Header />
      <section className="py-5 text-center container">
        <div className="row py-lg-5">
          <div className="col-lg-6 col-md-8 mx-auto">
            <h1 className="fw-light">Koleksi Buku Pilihan</h1>
            <p className="lead text-body-secondary">
              Temukan petualangan baru di setiap halaman. Berikut adalah koleksi
              buku pilihan dari berbagai genre yang telah kami kurasi khusus
              untuk Anda, para pecinta literasi.
            </p>
            <p className="mb-3">
              <a href="#" className="btn btn-primary me-2 mb-2">
                Jelajahi Semua Kategori
              </a>
              <a href="#" className="btn btn-secondary me-2 mb-2">
                Lihat Promo Spesial
              </a>
            </p>
          </div>
        </div>
      </section>

      <div className="album py-5 bg-body-tertiary">
        <div className="container">
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
            {bookList.map((book) => (
              <div className="col" key={book.id}>
                <div className="card shadow-sm">
                  <img
                    style={{ height: "225px", objectFit: "cover" }}
                    className="card-img-top"
                    src={book.image}
                    alt={book.title}
                  />
                  <div className="card-body">
                    <h4>{book.title}</h4>
                    <p className="card-text">{book.description}</p>
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="btn-group">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary"
                        >
                          Lihat Detail
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-primary"
                        >
                          Tambah
                        </button>
                      </div>
                      <small>{book.author}, {book.year}</small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="text-center m-5">
        <h6>Klik tombol di bawah ini untuk menambahkan buku</h6>
        <button onClick={handleCLick} className="btn btn-primary">Tambah Buku</button>
      </div>
    </>
  );
}


