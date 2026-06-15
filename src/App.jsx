import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import SavingsForm from './components/SavingsForm';
import ResultsCard from './components/ResultsCard';
import ProjectionTable from './components/ProjectionTable';
import SavingsChart from './components/SavingsChart';

function App() {
  const [projectionData, setProjectionData] = useState(null);

  const handleCalculate = (formData) => {
    const {
      nombre,
      edadActual,
      edadRetiro,
      ocupacion,
      profesion,
      estudio,
      ingresoMensual,
      ahorroMensual,
    } = formData;

    // Calculations:
    // Años establecidos = edadRetiro - edadActual
    const aniosEstablecidos = edadRetiro - edadActual;

    // Meses de ahorro = años establecidos * 12
    const mesesAhorro = aniosEstablecidos * 12;

    // Ahorro total = ahorro mensual * meses de ahorro
    const ahorroTotal = ahorroMensual * mesesAhorro;

    // Update state to render results
    setProjectionData({
      nombre,
      edadActual,
      edadRetiro,
      ocupacion,
      profesion,
      estudio,
      ingresoMensual,
      ahorroMensual,
      aniosEstablecidos,
      mesesAhorro,
      ahorroTotal,
    });
  };

  const handleClear = () => {
    setProjectionData(null);
  };

  return (
    <div className="container">
      {/* 1. Encabezado / Hero */}
      <Header />

      {/* 2. Layout principal (2 Columnas en desktop, 1 Columna en móvil) */}
      <div className="layout-grid">
        {/* Columna izquierda: Formulario */}
        <div className="layout-column">
          <SavingsForm onCalculate={handleCalculate} onClear={handleClear} />
        </div>

        {/* Columna derecha: Resultados */}
        <div className="layout-column">
          <ResultsCard data={projectionData} />
        </div>
      </div>

      {/* 3. Detalles de Proyección (Tabla y Gráfica) */}
      {projectionData && (
        <div className="slide-up">
          <ProjectionTable data={projectionData} />
          <SavingsChart data={projectionData} />
        </div>
      )}
    </div>
  );
}

export default App;
