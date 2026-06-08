import { useState, useEffect } from 'react';
import './App.css';

import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  const [politicians, setPoliticians] = useState([]);
  const [imgErrors, setImgErrors] = useState([]);

  const loadPoliticians = async () => {
    const res = await fetch('http://localhost:3333/politicians');
    const data = await res.json();
    return setPoliticians(data);
  };

  useEffect(() => {
    loadPoliticians();
  }, []);

  console.log(politicians);

  return (
    <div className="container mt-5">
      <h1>Pagina useMemo</h1>
      <div className="row gy-4">
        {politicians.map((p, i) => {
          return (
            <div className="col " key={i}>
              <div className="card" style={{ width: '18rem' }}>
                {p.image && !imgErrors.includes(p.id) ? (
                  <img
                    className="card-img-top"
                    src={p.image}
                    alt={p.name}
                    onError={() =>
                      setImgErrors((current) => [...current, p.id])
                    }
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
                  <h6 className="card-subtitle mb-2 text-muted">
                    {p.position}
                  </h6>
                  <p className="card-text">{p.biography}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
