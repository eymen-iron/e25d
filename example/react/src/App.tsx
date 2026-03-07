import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { e25d } from 'e25d'
import { useLanguage } from 'e25d/react'
import Home from './pages/Home'
import About from './pages/About'
import './App.css'

function LangSwitcher() {
  const lang = useLanguage()

  const toggleLang = () => {
    e25d.language = lang === 'en' ? 'tr' : 'en'
  }

  return (
    <button onClick={toggleLang} style={{ position: 'fixed', top: 16, right: 16 }}>
      {lang === 'en' ? 'TR' : 'EN'}
    </button>
  )
}

function App() {
  return (
    <BrowserRouter>
      <LangSwitcher />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
