import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LocarLanding from "@/components/LocarLanding";
import SistemasPage from "@/components/SistemasPage";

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