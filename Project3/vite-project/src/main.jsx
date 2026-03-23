import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import Resume from "./Resume";
import { BrowserRouter, Routes, Route } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/resume" element={<Resume />} />
    </Routes>
  </BrowserRouter>
);