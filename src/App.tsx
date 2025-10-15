
    
    
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Generator from './pages/Generator';
import TextGenerator from './pages/TextGenerator';
import Gallery from './pages/Gallery';
import Styles from './pages/Styles';
import Examples from './pages/Examples';
import Pricing from './pages/Pricing';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#0A0A0A] to-[#1A1A1A]">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/generator" element={<Generator />} />
        <Route path="/text-generator" element={<TextGenerator />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/styles" element={<Styles />} />
        <Route path="/examples" element={<Examples />} />
        <Route path="/pricing" element={<Pricing />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;

    
    