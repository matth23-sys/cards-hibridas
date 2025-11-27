function CardFeatured() {
  return (
    <div className="container fade-in">
      <div className="card shadow-lg border-0 overflow-hidden">

        <div className="row g-0 align-items-center">

          <div className="col-md-5">
            <img 
              src="https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg"
              className="img-fluid"
              alt="Featured"
            />
          </div>

          <div className="col-md-7 p-4">
            <h3 className="fw-bold mb-3">La Programación Hoy</h3>
            <p className="text-muted">
              La programación es una habilidad esencial en el mundo actual. Permite crear aplicaciones,
              automatizar procesos y resolver problemas reales.
            </p>

            <p className="text-secondary">
              <small>Actualizado por Mateo Guerrón</small>
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default CardFeatured;
