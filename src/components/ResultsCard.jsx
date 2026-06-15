import React from 'react';

const ResultsCard = ({ data }) => {
  // Utility to format HNL currency: e.g. L. 120,000.00
  const formatHNL = (value) => {
    const num = parseFloat(value);
    if (isNaN(num)) return 'L 0.00';
    const formatted = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num);
    return `L. ${formatted}`;
  };

  if (!data) {
    return (
      <div className="results-empty fade-in">
        <span className="results-empty-icon" role="img" aria-label="Ahorro">🌱</span>
        <h3 style={{ color: 'var(--color-accent-dark)', marginBottom: '10px' }}>Tu Proyección</h3>
        <p className="results-empty-text">
          Completa tus datos y presiona calcular para ver tu proyección.
        </p>
      </div>
    );
  }

  const {
    nombre,
    edadActual,
    edadRetiro,
    ahorroMensual,
    ingresoMensual,
    aniosEstablecidos,
    mesesAhorro,
    ahorroTotal,
  } = data;

  return (
    <div className="card fade-in">
      <h2 className="card-title">Tu Proyección de Ahorro</h2>
      <div className="results-active">
        {/* Personalized Message */}
        <p className="results-personalized">
          {nombre}, si ahorras <strong style={{ color: 'var(--color-accent-dark)' }}>{formatHNL(ahorroMensual)}</strong> al mes durante <strong style={{ color: 'var(--color-accent-dark)' }}>{aniosEstablecidos}</strong> años, podrías acumular aproximadamente:
        </p>

        {/* Big Highlighted Total */}
        <div className="results-highlight">
          {formatHNL(ahorroTotal)}
        </div>

        {/* Small Summary Cards */}
        <div className="results-grid">
          <div className="summary-card">
            <div className="summary-label">Edad Actual</div>
            <div className="summary-value">{edadActual} años</div>
          </div>
          <div className="summary-card">
            <div className="summary-label">Edad Objetivo</div>
            <div className="summary-value">{edadRetiro} años</div>
          </div>
          <div className="summary-card">
            <div className="summary-label">Tiempo de Ahorro</div>
            <div className="summary-value">{aniosEstablecidos} {aniosEstablecidos === 1 ? 'año' : 'años'}</div>
          </div>
          <div className="summary-card">
            <div className="summary-label">Meses de Ahorro</div>
            <div className="summary-value">{mesesAhorro} meses</div>
          </div>
          <div className="summary-card">
            <div className="summary-label">Ahorro Mensual</div>
            <div className="summary-value">{formatHNL(ahorroMensual)}</div>
          </div>
          <div className="summary-card">
            <div className="summary-label">Ingreso Mensual</div>
            <div className="summary-value">{formatHNL(ingresoMensual)}</div>
          </div>
        </div>

        {/* Dynamic Text */}
        <div className="results-description">
          En los {aniosEstablecidos} años establecidos, tu ahorro podría crecer hasta {formatHNL(ahorroTotal)} si mantienes este hábito mensual.
        </div>
      </div>
    </div>
  );
};

export default ResultsCard;
