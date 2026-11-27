import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Layout from './components/Layout';
import HostLayout from './components/HostLayout';
import Home from './pages/Home';
import About from './pages/About';
import Vowels from './pages/Vowels';
import VowelDetail from './pages/VowelDetail';
import Tab1 from './pages/Host/Tab1';
import Tab2 from './pages/Host/Tab2';
import Tab3 from './pages/Host/Tab3';

import "./server"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="vowels" element={<Vowels />} />
          <Route path="vowels/:id" element={<VowelDetail />} />
          <Route path="host" element={<HostLayout />}>
            <Route index element={<Tab1 />} />
            <Route path="tab2" element={<Tab2 />} />
            <Route path="tab3" element={<Tab3 />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

ReactDOM
  .createRoot(document.getElementById('root'))
  .render(<App />);