import React from 'react';
import logo from '../assets/logodecreceplus.jpeg';

const Header = () => {
  return (
    <header className="hero fade-in">
      <div className="logo-container">
        <img src={logo} alt="Creceplus Logo" className="logo-img" />
        <h1 className="brand-name">Crece +</h1>
      </div>
      <p className="hero-slogan">
        “Crece en tus finanzas, ahorra con propósito y construye tu futuro paso a paso.”
      </p>
      <p className="hero-intro">
        Simula cuánto podrías ahorrar según tu edad, tus ingresos y tu meta de retiro o inversión.
      </p>
    </header>
  );
};

export default Header;
