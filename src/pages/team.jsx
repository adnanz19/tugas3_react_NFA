import Header from "../components/header";

export default function Team() {
  return (
    <>
      <Header />
      <div className="container marketing py-5">
        <div className="row">
          <div className="col-lg-4 text-center">
            <img 
              className="bd-placeholder-img rounded-circle"
              width="140"
              height="140"
              src="https://i.pravatar.cc/140?u=adnan"
              alt="Bima Adnandita"
            />
            <h2 className="fw-normal mt-3">Bima Adnandita</h2>
            <p>
              Sebagai CEO, Bima memimpin visi strategis perusahaan dengan semangat inovasi dan dedikasi untuk kesuksesan klien.
            </p>
            <p>
              <a className="btn btn-secondary" href="#">
                Lihat Profil &raquo;
              </a>
            </p>
          </div>

          <div className="col-lg-4 text-center">
            <img 
              className="bd-placeholder-img rounded-circle"
              width="140"
              height="140"
              src="https://i.pravatar.cc/140?u=denis"
              alt="Siti Aisyah"
            />
            <h2 className="fw-normal mt-3">Denis Pangestu</h2>
            <p>
              Lead Developer kami yang handal, mengubah ide-ide kompleks menjadi solusi digital yang fungsional dan efisien.
            </p>
            <p>
              <a className="btn btn-secondary" href="#">
                Lihat Profil &raquo;
              </a>
            </p>
          </div>

          <div className="col-lg-4 text-center">
            <img 
              className="bd-placeholder-img rounded-circle"
              width="140"
              height="140"
              src="https://i.pravatar.cc/140?u=agus"
              alt="Agus Santoso"
            />
            <h2 className="fw-normal mt-3">Agus Santoso</h2>
            <p>
              Dengan mata yang tajam terhadap detail, Agus menciptakan desain antarmuka yang intuitif dan menarik secara visual.
            </p>
            <p>
              <a className="btn btn-secondary" href="#">
                Lihat Profil &raquo;
              </a>
            </p>
          </div>
          
        </div>
      </div>
    </>
  );
}
