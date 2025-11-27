/* Componente para mostrar tarjetas Bootstrap */
function Cards({ data }) {
  return (
    <div className="container mt-4">
      <div className="row">

        {data.map((item, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card shadow">
              <img src={item.img} className="card-img-top" alt={item.title} />

              <div className="card-body">
                <h5 className="card-title">{item.title}</h5>

                {/* Aquí puedes insertar HTML */}
                <p
                  className="card-text"
                  dangerouslySetInnerHTML={{ __html: item.description }}
                />

                <a href={item.link} className="btn btn-primary" target="_blank">
                  Ver más
                </a>
              </div>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Cards;
