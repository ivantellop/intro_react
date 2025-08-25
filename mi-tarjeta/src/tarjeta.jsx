// src/Tarjeta.jsx
import React from 'react';
import './tarjeta.css'; // ¡Importa los estilos aquí!

function Tarjeta() {
  return (
    <div className="tarjeta-container">
      <h2 className="tarjeta-titulo">Iván Tellez</h2>
      <p className="tarjeta-profesion">Estudiante</p>
      <p className="tarjeta-mensaje">"Soy un estudiante, alguien a quien le gusta mucho aprender y trabajar en equipos múltidisciplinarios."</p>
    </div>
  );
}

export default Tarjeta;