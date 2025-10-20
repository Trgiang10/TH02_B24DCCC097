import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Bai1Weather from "./components/Bai1Weather";
import Bai2Users from "./components/Bai2Users";
import Bai2UserDetail from "./components/Bai2UserDetail";
import Bai3News from "./components/Bai3News";

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui, Arial, sans-serif" }}>
      <Navbar />
      <div style={{ maxWidth: 960, margin: "24px auto" }}>
        <Routes>
          {}
          <Route path="/" element={<Navigate to="/trangchu" />} />

          {}
          <Route path="/trangchu" element={<Home />} />

          {}
          <Route path="/bai1" element={<Bai1Weather />} />
          <Route path="/bai2" element={<Bai2Users />} />
          <Route path="/bai2/:id" element={<Bai2UserDetail />} />
          <Route path="/bai3" element={<Bai3News />} />

          {}
          <Route path="*" element={<h3>404 - Không tìm thấy trang</h3>} />
        </Routes>
      </div>
    </div>
  );
}



