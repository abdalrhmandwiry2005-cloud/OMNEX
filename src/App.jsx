import './App.css';
import Home from "./pages/Home";
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';



function Services() {
  return <main className="page"><h1>Our Services</h1></main>;
}

function Work() {
  return <main className="page"><h1>Our Work</h1></main>;
}

function Contact() {
  return <main className="page"><h1>Contact Us</h1></main>;
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/work" element={<Work />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
