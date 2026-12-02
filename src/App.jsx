import Transactions from "./pages/Transactions";
import FundDistribution from "./pages/FundDistribution";
import Schemes from "./pages/Schemes";
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Farmers from "./pages/Farmers";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/farmers" element={<Farmers />} />
        <Route path="/schemes" element={<Schemes />} />
        <Route path="/distribution" element={<FundDistribution />} />
        <Route path="/transactions" element={<Transactions />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
