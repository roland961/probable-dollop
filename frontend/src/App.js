import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import LiveDemo from "./components/LiveDemo";
import Pricing from "./components/Pricing";
import CompetitorComparison from "./components/CompetitorComparison";
import Testimonials from "./components/Testimonials";
import Chatbot from "./components/Chatbot";
import Footer from "./components/Footer";

const LandingPage = () => {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-page)' }}>
      <Header />
      <Hero />
      <Features />
      <LiveDemo />
      <Pricing />
      <CompetitorComparison />
      <Testimonials />
      <Footer />
      <Chatbot />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
