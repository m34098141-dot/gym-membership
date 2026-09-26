import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Plans from "./pages/Plans";
import JoinGym from "./pages/JoinGym";
import MembershipHistory from "./pages/MembershipHistory";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/join" element={<JoinGym />} />
        <Route path="/history" element={<MembershipHistory />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;