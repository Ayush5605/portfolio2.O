import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Demo from './hero/Ayush.jsx'
import HelixRibbon from './components/ribbon.jsx'
import PortfolioFolders from './content/vault.jsx'
import Footer from './footer/footer.jsx'


function App() {
 

  return (
    <>
    <Demo/>
    <HelixRibbon/>
    <PortfolioFolders/>
    <Footer/>
    
     
    </>
  )
}

export default App
