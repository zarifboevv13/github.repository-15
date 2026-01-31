import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Menu from './components/Menu';
import Portfolio from './components/Portfolio';
import Library from './components/Library';
import Rating from './components/Rating';
import Timetable from './components/Timetable';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="app-header">
          <h1>AMALIY.ARTUR</h1>
          <p className="app-subtitle">Shaxsiy portfel va interaktiv platforma</p>
        </header>
        
        <nav className="app-nav">
          <Link to="/">Asosiy</Link>
          <Link to="/portfolio">Portfel</Link>
          <Link to="/library">Kutubxona</Link>
          <Link to="/rating">Reyting</Link>
          <Link to="/timetable">Jadval</Link>
        </nav>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Menu />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/library" element={<Library />} />
            <Route path="/rating" element={<Rating />} />
            <Route path="/timetable" element={<Timetable />} />
          </Routes>
        </main>

        <footer className="app-footer">
          <p>&copy; {new Date().getFullYear()} Amaliy.Artur. Barcha huquqlar himoyalangan.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;