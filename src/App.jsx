import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      {/* <h1>Hello World - Debugging</h1> */}
      {/* <Header /> */}
      <Hero />
      <Stats />
      <Services />
      <Footer />
    </div>
  );
}

export default App;
