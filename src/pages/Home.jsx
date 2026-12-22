import { useState } from 'react'
import { HashRouter, Route, Routes, Link } from "react-router-dom";
import './Home.css'

function Home() {

  return (
    <>
      <div className='background'></div>
      <h1>Monster Misfire's Web App Repository</h1>
      <br/>
      <ul>
        <li>
          <Link to="/riichi-companion">Riichi Mahjong Companion</Link>
        </li>
        <li>
          <Link to="/dayattheraces" className='disabled-link'>Day at the Races (Coming Soon)</Link>
        </li>
      </ul>
    </>
  )
}

export default Home
