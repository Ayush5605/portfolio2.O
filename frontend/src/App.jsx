import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Demo from './hero/Ayush.jsx'
import HelixRibbon from './components/ribbon.jsx'
import PortfolioFolders from './content/vault.jsx'

function App() {
 

  return (
    <>
    <Demo/>
    <HelixRibbon/>
    <PortfolioFolders/>
     
    </>
  )
}

export default App
