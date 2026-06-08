function Card({ array, imgErrors, setImgErrors }) {
  console.log('Card Caricate');

  return (
    <div className="row gy-4">
      {array.map((p, i) => {
        return (
          <div className="col " key={i}>
            <div className="card" style={{ width: '18rem' }}>
              {p.image && !imgErrors.includes(p.id) ? (
                <img
                  className="card-img-top"
                  src={p.image}
                  alt={p.name}
                  onError={() => setImgErrors((current) => [...current, p.id])}
                />
              ) : (
                <div
                  className="bg-secondary text-white d-flex align-items-center justify-content-center"
                  style={{ width: '18rem', height: 200 }}
                >
                  Nessuna immagine
                </div>
              )}

              <div className="card-body">
                <h5 className="card-title">{p.name}</h5>
                <h6 className="card-subtitle mb-2 text-muted">{p.position}</h6>
                <p className="card-text">{p.biography}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Card;
