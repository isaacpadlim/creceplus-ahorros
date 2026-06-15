import React, { useState } from 'react';

const SavingsForm = ({ onCalculate, onClear }) => {
  const [nombre, setNombre] = useState('');
  const [edadActual, setEdadActual] = useState('');
  const [edadRetiro, setEdadRetiro] = useState('');
  const [ocupacion, setOcupacion] = useState('');

  // Conditional fields
  const [profesion, setProfesion] = useState('');
  const [salario, setSalario] = useState('');
  const [estudio, setEstudio] = useState('');
  const [ingresoEstudiante, setIngresoEstudiante] = useState('');
  const [ingresoTotal, setIngresoTotal] = useState('');

  // Savings
  const [ahorroMensual, setAhorroMensual] = useState('');

  // Errors & Warnings
  const [error, setError] = useState('');

  // Utility to only allow digits
  const handleNumericChange = (setter) => (e) => {
    const value = e.target.value;
    const cleanValue = value.replace(/\D/g, ''); // Remove all non-digits
    setter(cleanValue);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // 1. Nombre no debe estar vacío.
    if (!nombre.trim()) {
      setError('Por favor ingresa tu nombre.');
      return;
    }

    // 2. Edad actual debe ser mayor que 0.
    const edadActNum = parseInt(edadActual, 10);
    if (!edadActual || isNaN(edadActNum) || edadActNum <= 0) {
      setError('Por favor ingresa una edad actual válida (mayor a 0).');
      return;
    }

    // 3. Edad de retiro debe ser mayor que la edad actual.
    const edadRetNum = parseInt(edadRetiro, 10);
    if (!edadRetiro || isNaN(edadRetNum) || edadRetNum <= edadActNum) {
      setError('La edad objetivo de retiro debe ser mayor que tu edad actual.');
      return;
    }

    // 4. Ocupación debe estar seleccionada.
    if (!ocupacion || ocupacion === 'Selecciona una opción') {
      setError('Por favor selecciona una ocupación.');
      return;
    }

    // Determine current income based on occupation
    let ingresoMensual = 0;
    if (ocupacion === 'Trabajo') {
      ingresoMensual = parseFloat(salario) || 0;
    } else if (ocupacion === 'Estudio') {
      ingresoMensual = parseFloat(ingresoEstudiante) || 0;
    } else if (ocupacion === 'Estudio y trabajo') {
      ingresoMensual = parseFloat(ingresoTotal) || 0;
    }

    // 5. Ingreso mensual debe ser mayor o igual a 0. (Already guaranteed by parsing, but let's check)
    if (ingresoMensual < 0) {
      setError('El ingreso mensual no puede ser negativo.');
      return;
    }

    // 6. Ahorro mensual debe ser mayor que 0.
    const ahorroMensualNum = parseFloat(ahorroMensual) || 0;
    if (!ahorroMensual || ahorroMensualNum <= 0) {
      setError('Ingresa cuánto deseas ahorrar mensualmente (debe ser mayor a 0).');
      return;
    }

    // 7. El ahorro mensual no debe ser mayor que el ingreso mensual.
    if (ahorroMensualNum > ingresoMensual) {
      setError('Tu ahorro mensual no debería ser mayor que tu ingreso mensual. Ajusta el monto para tener una proyección más realista.');
      return;
    }

    // Call success handler
    onCalculate({
      nombre: nombre.trim(),
      edadActual: edadActNum,
      edadRetiro: edadRetNum,
      ocupacion,
      profesion: ocupacion === 'Trabajo' || ocupacion === 'Estudio y trabajo' ? profesion : '',
      estudio: ocupacion === 'Estudio' || ocupacion === 'Estudio y trabajo' ? estudio : '',
      ingresoMensual,
      ahorroMensual: ahorroMensualNum,
    });
  };

  const handleReset = () => {
    setNombre('');
    setEdadActual('');
    setEdadRetiro('');
    setOcupacion('');
    setProfesion('');
    setSalario('');
    setEstudio('');
    setIngresoEstudiante('');
    setIngresoTotal('');
    setAhorroMensual('');
    setError('');
    onClear();
  };

  return (
    <div className="card card-form fade-in">
      <h2 className="card-title">Datos para tu proyección</h2>

      {error && (
        <div className="alert-banner">
          <span className="alert-icon">⚠️</span>
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Nombre completo */}
        <div className="form-group">
          <label className="form-label" htmlFor="nombre">Nombre completo</label>
          <input
            type="text"
            id="nombre"
            className="form-input"
            placeholder="Ej. Ana Martínez"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        {/* Edad actual & Edad objetivo */}
        <div className="form-group">
          <label className="form-label" htmlFor="edadActual">Edad actual</label>
          <div className="input-container">
            <input
              type="text"
              id="edadActual"
              className="form-input form-input-suffix"
              placeholder="Ej. 20"
              value={edadActual}
              onChange={handleNumericChange(setEdadActual)}
            />
            <span className="input-suffix-text">años</span>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="edadRetiro">Edad en la que quieres retirar o usar tu ahorro</label>
          <div className="input-container">
            <input
              type="text"
              id="edadRetiro"
              className="form-input form-input-suffix"
              placeholder="Ej. 25"
              value={edadRetiro}
              onChange={handleNumericChange(setEdadRetiro)}
            />
            <span className="input-suffix-text">años</span>
          </div>
        </div>

        {/* Ocupación */}
        <div className="form-group">
          <label className="form-label" htmlFor="ocupacion">Ocupación</label>
          <select
            id="ocupacion"
            className="form-select"
            value={ocupacion}
            onChange={(e) => setOcupacion(e.target.value)}
          >
            <option value="">Selecciona una opción</option>
            <option value="Estudio">Estudio</option>
            <option value="Trabajo">Trabajo</option>
            <option value="Estudio y trabajo">Estudio y trabajo</option>
          </select>
        </div>

        {/* Conditional Fields based on Occupation */}
        {ocupacion === 'Trabajo' && (
          <div className="slide-up">
            <div className="form-group">
              <label className="form-label" htmlFor="profesion">¿Cuál es tu trabajo o profesión actual?</label>
              <input
                type="text"
                id="profesion"
                className="form-input"
                placeholder="Ej. Asistente administrativo, diseñador, vendedor"
                value={profesion}
                onChange={(e) => setProfesion(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="salario">¿Cuál es tu salario mensual actual?</label>
              <div className="input-container">
                <input
                  type="text"
                  id="salario"
                  className="form-input"
                  placeholder="Ej. 12000"
                  value={salario}
                  onChange={handleNumericChange(setSalario)}
                />
              </div>
            </div>
          </div>
        )}

        {ocupacion === 'Estudio' && (
          <div className="slide-up">
            <div className="form-group">
              <label className="form-label" htmlFor="estudio">¿Qué estudias actualmente?</label>
              <input
                type="text"
                id="estudio"
                className="form-input"
                placeholder="Ej. Ingeniería, Administración, Bachillerato"
                value={estudio}
                onChange={(e) => setEstudio(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="ingresoEstudiante">¿Cuál es tu ingreso mensual como estudiante?</label>
              <input
                type="text"
                id="ingresoEstudiante"
                className="form-input"
                placeholder="Ej. 3000"
                value={ingresoEstudiante}
                onChange={handleNumericChange(setIngresoEstudiante)}
              />
              <span className="help-text">
                Puede ser mesada, apoyo familiar, beca, ingresos por trabajos pequeños, etc.
              </span>
            </div>
          </div>
        )}

        {ocupacion === 'Estudio y trabajo' && (
          <div className="slide-up">
            <div className="form-group">
              <label className="form-label" htmlFor="estudioCombo">¿Qué estudias actualmente?</label>
              <input
                type="text"
                id="estudioCombo"
                className="form-input"
                placeholder="Ej. Ingeniería, Administración, Bachillerato"
                value={estudio}
                onChange={(e) => setEstudio(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="profesionCombo">¿Cuál es tu trabajo o profesión actual?</label>
              <input
                type="text"
                id="profesionCombo"
                className="form-input"
                placeholder="Ej. Asistente administrativo, diseñador, vendedor"
                value={profesion}
                onChange={(e) => setProfesion(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="ingresoTotal">¿Cuál es tu ingreso mensual total?</label>
              <input
                type="text"
                id="ingresoTotal"
                className="form-input"
                placeholder="Ej. 15000"
                value={ingresoTotal}
                onChange={handleNumericChange(setIngresoTotal)}
              />
            </div>
          </div>
        )}

        {/* Fixed Moneda */}
        <div className="form-group" style={{ marginTop: '10px' }}>
          <label className="form-label">Moneda</label>
          <div className="badge-currency">Lempiras (HNL)</div>
        </div>

        {/* Ahorro Mensual */}
        <div className="form-group" style={{ marginTop: '15px' }}>
          <label className="form-label" htmlFor="ahorroMensual">¿Cuánto quieres ahorrar mensualmente?</label>
          <input
            type="text"
            id="ahorroMensual"
            className="form-input"
            placeholder="Ej. 2000"
            value={ahorroMensual}
            onChange={handleNumericChange(setAhorroMensual)}
          />
          <span className="help-text">
            Escribe el monto sin comas ni puntos. Ejemplo: 2000
          </span>
        </div>

        {/* Buttons */}
        <div className="btn-group">
          <button type="submit" className="btn btn-primary">
            Calcular proyección
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleReset}>
            Limpiar
          </button>
        </div>
      </form>
    </div>
  );
};

export default SavingsForm;
