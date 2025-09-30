import React from "react";
import booksData from "../utils/books";

export default function Album() {
  let bookList = [...booksData].slice(0, 3);

  return (
    <div>
      <section className="py-5 text-center container">
        <div className="row py-lg-5">
          <div className="col-lg-6 col-md-8 mx-auto">
            <h1 className="fw-medium">Koleksi Buku Best Seller</h1>
            <p className="lead text-body-secondary">
              Temukan petualangan baru di setiap halaman. Berikut adalah koleksi
              buku best seller dari berbagai genre yang telah kami kurasi khusus
              untuk Anda, para pecinta literasi.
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
                      <small>
                        {book.author}, {book.year}
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

