import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout/Layout";
import Home from "./pages/Home/Home";
import Ticket from "./pages/Ticket/Ticket";
import Register from "./pages/Register/Register";
import RegionalVerificationDemo from "./components/RegionalVerificationDemo";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="tickets" element={<Ticket />} />
          <Route path="register" element={<Register />} />
          <Route path="demo" element={<RegionalVerificationDemo />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
