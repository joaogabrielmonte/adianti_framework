import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LocarLanding from './components/LocarLanding';
import SistemasPage from './components/SistemasPage';
import './app.css';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LocarLanding />} />
      <Route path="/sistemas" element={<SistemasPage />} />
    </Routes>
  );
}
