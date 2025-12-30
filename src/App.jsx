import React, { useEffect, useState } from "react";
import "./style.css";

function App() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character")
      .then((res) => res.json())
      .then((data) => setCharacters(data.results.slice(0, 4)))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="wrapper">
      {characters.map((char) => (
        <div className="card" key={char.id}>
          <img src={char.image} alt={char.name} className="character-img" />
          <div>
          <h3>{char.name}</h3>
          <h3>{char.status}</h3>
          <h3>{char.gender}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
