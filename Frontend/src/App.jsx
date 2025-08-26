import React from 'react';
import Home from './home/home';
import Signup from './Components/signup';
import Contact from './contact/Contact';
import Dashboard from './Dashboard/Dashboard';
import About from './About/About';
import Admin from './Admin/Admin';
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
  <div className="dark:bg-slate-900 dark:text-white">
   <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup  />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/about" element={<About />} />
      <Route path="/admin" element={<Admin />} />
   </Routes>
   </div>
    </>
  )
}

export default App 
