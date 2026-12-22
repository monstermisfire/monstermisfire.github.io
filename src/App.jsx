import { useState } from 'react'
import { HashRouter, Route, Routes, Link } from "react-router-dom";
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
//import './App.css'
import Home from "./pages/Home.jsx";
import Riichi from "./pages/Riichi.jsx";
import Race from "./pages/Race.jsx";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <HashRouter>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/riichi-companion" element={<Riichi />} />
            <Route path="/dayattheraces" element={<Race />} />
        </Routes>
      </HashRouter>
    </>
  )
}

export default App
