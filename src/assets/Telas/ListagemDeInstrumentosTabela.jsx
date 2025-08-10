import "./ListagemTabela.css";
import React, {useEffect, useState} from "react";
function ListaInstrumentos() {
    const [instrumentos, setInstrumentos] = useState([]);
    const[loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            const dados = [
                 { nome: "Guitarra Fender Stratocaster", tipo: "Guitarra", marca: "Fender", voltagem: "Bivolt", ano: 2020, preco: 3500, peso: 3.5, status: true },
    { nome: "Microfone Shure SM58", tipo: "Microfone", marca: "Shure", voltagem: "", ano: 2018, preco: 800, peso: 0.4, status: true },
    { nome: "Mesa de Som Behringer X32", tipo: "Mesa de Som", marca: "Behringer", voltagem: "110V", ano: 2019, preco: 12000, peso: 12, status: false },
    { nome: "Teclado Yamaha PSR-E463", tipo: "Teclado", marca: "Yamaha", voltagem: "220V", ano: 2021, preco: 2500, peso: 6.6, status: true },
    { nome: "Amplificador Marshall MG30FX", tipo: "Guitarra", marca: "Marshall", voltagem: "Bivolt", ano: 2022, preco: 1800, peso: 7.8, status: false }
           
];           
  setInstrumentos(dados);
  setLoading(false); 
}, 2000);
    }, []);
    if (loading) {
        return <p>Carregando...</p>;
      }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button>Listagem (cards)</button>
        <button>Listagem (tabela)</button>
      </div>

      <h2>Lista de Instrumentos</h2>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Tipo</th>
            <th>Marca</th>
            <th>Voltagem</th>
            <th>Ano</th>
            <th>Preço (R$)</th>
            <th>Peso (kg)</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {instrumentos.map((item, index) => (
            <tr key={index}>
              <td>{item.nome}</td>
              <td>{item.tipo}</td>
              <td>{item.marca}</td>
              <td>{item.voltagem || "-"}</td>
              <td>{item.ano}</td>
              <td>{item.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td>
              <td>{item.peso}</td>
              <td>{item.status ? "true" : "false"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ListaInstrumentos;