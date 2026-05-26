import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Equipment from './pages/Equipment';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/equipment" element={ <Equipment />}/>
        <Route path="/contact" element={ <Contact />}/>
      </Routes>
    </Router>
  );
}

export default App;