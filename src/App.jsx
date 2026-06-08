import { useState, useEffect, useMemo } from 'react';
import './App.css';

import Header from './components/Header';
import Footer from './components/Footer';
import Card from './components/Card';

function App() {
  const [politicians, setPoliticians] = useState([]);
  const [imgErrors, setImgErrors] = useState([]);
  const [search, setSearch] = useState('');

  const loadPoliticians = async () => {
    const res = await fetch('http://localhost:3333/politicians');
    const data = await res.json();
    return setPoliticians(data);
  };

  const filteredPoliticians = useMemo(() => {
    return politicians.filter((p) => {
      return (
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.biography.toLowerCase().includes(search.toLowerCase())
      );
    });
  }, [politicians, search]);

  useEffect(() => {
    loadPoliticians();
  }, []);

  console.log(politicians);

  return (
    <div className="container mt-5">
      <h1>Pagina useMemo</h1>

      <div class="input-group pr-3 my-3">
        <input
          type="text"
          value={search}
          placeholder="Inserisci qui il testo"
          onChange={(e) => setSearch(e.target.value)}
          id="filtro-politici"
        />
      </div>

      <Card
        array={filteredPoliticians}
        imgErrors={imgErrors}
        setImgErrors={setImgErrors}
      ></Card>
    </div>
  );
}

export default App;
