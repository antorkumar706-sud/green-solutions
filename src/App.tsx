import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { TemperaturePage } from './pages/TemperaturePage';
import { PollutionPage } from './pages/PollutionPage';
import { FloodPage } from './pages/FloodPage';
import { CyclonePage } from './pages/CyclonePage';
export function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  return (
    <BrowserRouter>
      <div className="flex h-screen w-full bg-gray-50">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
          <main className="flex-1 overflow-y-auto p-6">
            <Routes>
              <Route
                path="/"
                element={<Navigate to="/temperature" replace />} />
              
              <Route path="/temperature" element={<TemperaturePage />} />
              <Route path="/pollution" element={<PollutionPage />} />
              <Route path="/flood" element={<FloodPage />} />
              <Route path="/cyclone" element={<CyclonePage />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>);

}