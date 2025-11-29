import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Components/Main/Navbar/Navbar'
import Home from './Pages/Home/Home'
import Footer from './Components/Main/Footer/Footer'
import Start from './Components/Main/Start/Start'
import Movies from './Pages/Movies/Movies'
import Support from './Pages/Support/Support'
import Sobscriptions from './Pages/Sobscriptions/Sobscriptions'
import Arrow from './Components/Main/Arrow/Arrow'

function App() {
  const [count, setCount] = useState(0)

  return (

    <div><BrowserRouter>
      <Navbar />
      <Arrow />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/movies' element={<Movies />} />
        <Route path='/support' element={<Support />} />
        <Route path='/sobscription' element={<Sobscriptions />} />
      </Routes>
      <Start />
      <Footer />
    </BrowserRouter></div>

  )
}

export default App
