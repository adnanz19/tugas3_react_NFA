import { Link } from "react-router";

export default function Heroes() {
  return (
    <>
      <div className="container col-xxl-8 px-4 py-5">
        <div className="row flex-lg-row-reverse align-items-center g-5 py-5">
          <div className="col-10 col-sm-8 col-lg-6">
            <img
              src="https://picsum.photos/id/180/720/600"
              className="d-block mx-lg-auto img-fluid"
              alt="Bootstrap Themes"
              width="700"
              height="500"
              loading="lazy"
            />
          </div>
          <div className="col-lg-6">
            <h1 className="display-5 fw-bold text-body-emphasis lh-1 mb-3">
              Setiap Buku Adalah Sebuah Perjalanan
            </h1>
            <p className="lead">
              Buka lembaran pertama dan mulailah petualangan Anda. Dari
              lorong-lorong fantasi yang magis hingga jalanan berliku novel
              misteri, kami memiliki ribuan cerita yang siap membawa Anda ke
              tempat yang belum pernah terbayangkan.
            </p>
            <div className="d-grid gap-2 d-md-flex justify-content-md-start">
              <Link to="/book">
                <button
                  type="button"
                  className="btn btn-primary btn-lg px-4 me-md-2"
                >Jelajahi Buku</button>
              </Link>
              <button
                type="button"
                className="btn btn-outline-secondary btn-lg px-4"
              >
                Lihat Buku Terlaris
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
