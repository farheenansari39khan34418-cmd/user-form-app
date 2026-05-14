import './App.css';
import Navbar from './components/Navbar'
import Aboutus from './components/Aboutus'
import Home from './components/Home'
import Login from './components/Login'
import Contact from './components/Contact'
import Registered from './components/Registered'

import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className='App'>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Aboutus" element={<Aboutus />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Registered" element={<Registered />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>

    </div>
  )
}

export default App;