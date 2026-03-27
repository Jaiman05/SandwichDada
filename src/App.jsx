import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Specialties from './components/Specialties'
import Menu from './components/Menu'
import Reviews from './components/Reviews'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Specialties />
      <Menu />
      <Reviews />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
