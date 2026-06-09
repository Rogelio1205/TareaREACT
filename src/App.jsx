import { Profiler, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Count from './components/Count'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import Profile from './components/Profile'
import Nav from './components/nav'
import Footer from './components/Footer'


function App() {
  
  return (
    <BrowserRouter>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Nav/>
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path='/Home' element={<Home/>}/>
            <Route path='/count' element={<Count/>}/>
            <Route path='/profile' element={<Profile/>}/>
          </Routes>
        </main>
        <Footer/>
      </div>
    </BrowserRouter>
  )
}

export default App
