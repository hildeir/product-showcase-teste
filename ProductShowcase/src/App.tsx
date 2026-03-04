import { Routes, Route,BrowserRouter } from 'react-router-dom';
import './App.css'
import Home from './telas/Home';
import Detalhes from './telas/Detalhes';

function App() {

  return (
    <div>
      <BrowserRouter>
          <Routes>
          <Route path="/" element = {<Home/>} />
          <Route path="/detalhes/:name" element = {<Detalhes/>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
