import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LocarLanding from "./pages/LocarLanding.jsx";
import SistemasPage from "./pages/SistemasPage.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LocarLanding />} />
        <Route path="/sistemas" element={<SistemasPage />} />
      </Routes>
    </Router>
  );
}

export default App;
