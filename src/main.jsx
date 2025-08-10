import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ListaDeInstrumentosCards from './assets/Telas/ListagemDeInstrumentosCards.jsx'
import ListaDeInstrumentosTabela from './assets/Telas/ListagemDeInstrumentosTabela.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ListaDeInstrumentosTabela />
  </StrictMode>,
)
