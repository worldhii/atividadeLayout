import './App.css'
import Home from './assets/components/pages/Home'
import Contato from './assets/components/pages/Contato'
import Empresa from './assets/components/pages/Empresa'
import Navbar from './assets/components/Layout/Navbar'
import Footer from './assets/components/Layout/Footer'
import { Routes } from 'react-router-dom'

function App(){
  return (
    <>
    <Navbar />
     <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/empresa" element={<Empresa/>}/>
      <Route path="/contato" element={<Contato/>}/>
     </Routes>
     <Footer />
    </>
  );
}

export default App;
