import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Demo from './hero/Ayush.jsx'
import HelixRibbon from './components/ribbon.jsx'
import PortfolioFolders from './content/vault.jsx'
import Footer from './footer/footer.jsx'
import ExperienceFolder from './content/Experience.jsx'



function App() {
 

  return (
    <>
    <Demo/>
    <HelixRibbon/>
    <PortfolioFolders/>
    <ExperienceFolder/>
    
    <Footer/>
    
     
    </>
  )
}

export default App
