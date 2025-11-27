function CardOverlay() {
  return (
    <div className="card text-bg-dark card-custom">
      <img src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg"
           className="card-img" alt="Overlay" />

      <div className="card-img-overlay d-flex flex-column justify-content-end">
        <h5 className="card-title">Ciberseguridad</h5>
        <p className="card-text">
          Protección de sistemas y datos ante accesos no autorizados.
        </p>
      </div>
    </div>
  );
}


function CardHorizontal() {
  return (
    <div className="card shadow-lg card-custom">
      <div className="row g-0">

        <div className="col-md-4 bg-primary text-white d-flex align-items-center justify-content-center">
          <h1 className="display-6">UX/UI</h1>
        </div>

        <div className="col-md-8 p-3">
          <h5 className="fw-bold">Diseño de Interfaces</h5>
          <p>Enfocado en crear experiencias visuales atractivas y funcionales.</p>
        </div>

      </div>
    </div>
  );
}


function CardGlass() {
  return (
    <div 
      className="card p-4 text-center shadow-lg"
      style={{
        background: "rgba(255,255,255,0.25)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(255,255,255,0.3)"
      }}
    >
      <h4 className="fw-bold mb-2">Inteligencia Artificial</h4>
      <p className="text-muted">
        Modelos computacionales que imitan el aprendizaje humano.
      </p>
    </div>
  );
}


export default function CardExtraStyles() {
  return (
    <section className="container fade-in">
      <h2 className="text-center fw-bold mb-4">Especialidades Tecnológicas</h2>

      <div className="row g-4">

        <div className="col-md-4">
          <CardOverlay />
        </div>

        <div className="col-md-4">
          <CardHorizontal />
        </div>

        <div className="col-md-4">
          <CardGlass />
        </div>

      </div>
    </section>
  );
}
