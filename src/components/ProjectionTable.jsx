import React from 'react';

const ProjectionTable = ({ data }) => {
  // Utility to format HNL currency: e.g. L 120,000.00
  const formatHNL = (value) => {
    const num = parseFloat(value);
    if (isNaN(num)) return 'L 0.00';
    const formatted = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num);
    return `L. ${formatted}`;
  };

  if (!data) return null;

  const { edadActual, aniosEstablecidos, ahorroMensual } = data;

  // Generate table rows dynamically
  const rows = [];
  for (let year = 1; year <= aniosEstablecidos; year++) {
    const currentAge = edadActual + year;
    const accumulatedSavings = year * 12 * ahorroMensual;
    rows.push({
      year,
      age: currentAge,
      accumulated: accumulatedSavings,
    });
  }

  return (
    <div className="projection-table-section fade-in">
      <h3 className="section-title">Proyección Año por Año</h3>
      <div className="table-container">
        <table className="projection-table">
          <thead>
            <tr>
              <th>Año</th>
              <th>Edad</th>
              <th>Ahorro Acumulado</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.year}>
                <td>Año {row.year}</td>
                <td>{row.age} años</td>
                <td style={{ fontWeight: '600', color: 'var(--color-accent-dark)' }}>
                  {formatHNL(row.accumulated)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProjectionTable;
