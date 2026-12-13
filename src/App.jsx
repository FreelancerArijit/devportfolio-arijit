// App.js
import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Outlets from './global/Outlets';
import AnimatedRoutes from './global/AnimatedRoutes';
import './App.css';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="app">
        <Outlets />
        <main className="main-content">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;