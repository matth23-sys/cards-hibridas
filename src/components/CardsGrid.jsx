function CardsGrid() {
  const data = [
    { title: "HTML", img: "https://via.placeholder.com/300", desc: "Lenguaje de marcado para crear la estructura de páginas web." },
    { title: "CSS", img: "https://via.placeholder.com/300", desc: "Define estilos y diseño de interfaces." },
    { title: "JavaScript", img: "https://via.placeholder.com/300", desc: "Lenguaje que da interactividad a las aplicaciones." },
    { title: "React", img: "https://via.placeholder.com/300", desc: "Librería para construir interfaces modernas." },
  ];

  return (
    <section id="cards" className="container py-5 fade-in">
      <h2 className="text-center fw-bold mb-4">Tecnologías Principales</h2>

      <div className="row">
        {data.map((t, i) => (
          <div className="col-md-3 mb-4" key={i}>
            <div className="card card-custom shadow-sm h-100">
              <img src={t.img} className="card-img-top" alt={t.title} />

              <div className="card-body">
                <h5 className="card-title fw-bold">{t.title}</h5>
                <p className="card-text">{t.desc}</p>
                <button className="btn btn-primary w-100">Ver más</button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}

export default CardsGrid;
