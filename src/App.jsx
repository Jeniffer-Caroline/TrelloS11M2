

import ListaDeInstrumentosCards from './assets/Telas/ListagemDeInstrumentosCards'

function App() {
    <div>
      
      <Router>

        <Routes>
          <Route path="/" element={<ListaDeInstrumentosCards />}/>
          <Route path="/instrumentos" element={<ListaDeInstrumentosTabela />}/>
        </Routes>

      </Router>

    </div>
  
}

export default App