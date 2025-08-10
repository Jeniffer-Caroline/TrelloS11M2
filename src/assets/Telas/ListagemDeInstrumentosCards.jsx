import './ListagemCards.css';
import React, {useState, useEffect} from 'react';

function ListaDeInstrumentosCards() {
  const [instrumentos, setInstrumentos] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/instrumentos')
      .then(response => response.json())
      .then(data => setInstrumentos(data))
      .catch(error => console.error(error));
  }, []);

 /* const instrumentos = [
    {
      id: 1,
      nome: "Guitarra",
      marca: "Gibson",
      ano: 2022,
      preco: 9500,
      ativo: true,
      voltagem: "Nenhuma",
      peso_kg: 4.3
    },
    {
      id: 2,
      nome: "Amplificador",
      marca: "Fender",
      ano: 2023,
      preco: 1290,
      ativo: true,
      voltagem: "220V",
      peso_kg: 5.7
    },
    {
      id: 3,
      nome: "Teclado",
      marca: "Yamaha",
      ano: 2021,
      preco: 1899,
      ativo: true,
      voltagem: "Nenhuma",
      peso_kg: 1.5
    },
    {
      id: 4,
      nome: "Baixo",
      marca: "Yamaha",
      ano: 2022,
      preco: 2990,
      ativo: true,
      voltagem: "Nenhuma",
      peso_kg: 4.5
    },
    {
      id: 5,
      nome: "Mesa de Som",
      marca: "Behringer",
      ano: 2021,
      preco: 1150.5,
      ativo: true,
      voltagem: "Bivolt",
      peso_kg: 2.1
    }
  ];*/
  return ( <div className="container">
        <div className="botoes">
            <button>Cadastro de Instrumentos (cards)</button>
            <button>Lista de Instrumentos (cards)</button>
        </div>
        <h2>Lista de Instrumentos</h2>
        <div className="lista">
            {instrumentos.map((instrumento) => (
                <div className="card">
                    <h3>{instrumento.nome}</h3>
                    <p>{instrumento.marca}</p>
                    <p>{instrumento.ano}</p>
                    <p>{instrumento.preco}</p>
                    <p>{instrumento.ativo}</p>
                    <p>{instrumento.voltagem}</p>
                    <p>{instrumento.peso_kg}</p>
                    <p className={instrumento.status === "Ativo" ? "status.ativo" : 'status.inativo'}>
                        <b>Status:</b> {instrumento.status}
                
                    </p>
                </div>
            ))}

        </div>
    </div>
  );
}

export default ListaDeInstrumentosCards
  