import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

const SavingsChart = ({ data }) => {
  if (!data) return null;

  const { edadActual, aniosEstablecidos, ahorroMensual } = data;

  // Generate chart data including starting point (Year 0, Age = edadActual, Savings = 0)
  const chartData = [
    {
      edad: edadActual,
      ahorro: 0,
      yearText: 'Inicio',
    },
  ];

  for (let year = 1; year <= aniosEstablecidos; year++) {
    chartData.push({
      edad: edadActual + year,
      ahorro: year * 12 * ahorroMensual,
      yearText: `Año ${year}`,
    });
  }

  // Formatting for currency in Tooltip and Axis
  const formatCompactHNL = (value) => {
    const num = parseFloat(value);
    if (isNaN(num)) return 'L 0';
    if (num >= 1000) {
      return `L ${new Intl.NumberFormat('en-US', {
        notation: 'compact',
        maximumFractionDigits: 1,
      }).format(num)}`;
    }
    return `L. ${num}`;
  };

  const formatHNL = (value) => {
    const formatted = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
    return `L. ${formatted}`;
  };

  return (
    <div className="chart-section fade-in">
      <h3 className="section-title">Crecimiento de tu Ahorro</h3>
      <p style={{ fontSize: '0.9rem', marginBottom: '20px', color: 'var(--color-primary-text)', opacity: 0.8 }}>
        Visualiza la trayectoria de tu ahorro a lo largo de los años hasta alcanzar tu meta.
      </p>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 10, right: 30, left: 10, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(76, 61, 25, 0.1)" />
            <XAxis
              dataKey="edad"
              label={{
                value: 'Edad (años)',
                position: 'insideBottomRight',
                offset: -5,
                style: { fill: 'var(--color-primary-text)', fontWeight: 600, fontSize: '0.85rem' },
              }}
              stroke="var(--color-primary-text)"
              tick={{ fill: 'var(--color-primary-text)', fontSize: '0.85rem' }}
            />
            <YAxis
              tickFormatter={formatCompactHNL}
              label={{
                value: 'Ahorro Acumulado (HNL)',
                angle: -90,
                position: 'insideLeft',
                offset: 0,
                style: { fill: 'var(--color-primary-text)', fontWeight: 600, fontSize: '0.85rem' },
              }}
              stroke="var(--color-primary-text)"
              tick={{ fill: 'var(--color-primary-text)', fontSize: '0.85rem' }}
            />
            <Tooltip
              formatter={(value) => [formatHNL(value), 'Ahorro Acumulado']}
              labelFormatter={(label) => `Edad: ${label} años`}
              contentStyle={{
                backgroundColor: 'var(--color-bg-light)',
                border: '1.5px solid var(--color-card-bg)',
                borderRadius: '8px',
                color: 'var(--color-primary-text)',
                fontFamily: 'var(--font-family)',
              }}
            />
            <Legend verticalAlign="top" height={36} />
            <Line
              type="monotone"
              dataKey="ahorro"
              name="Ahorro Acumulado"
              stroke="var(--color-accent-dark)"
              strokeWidth={3}
              activeDot={{ r: 8, fill: 'var(--color-interactive)' }}
              dot={{ r: 5, fill: 'var(--color-interactive)', stroke: 'var(--color-white)', strokeWidth: 1.5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SavingsChart;
