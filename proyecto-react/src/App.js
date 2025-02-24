import React, { useState } from 'react';
import './App.css';

function App() {
  let [estado, setEstado] = useState({
    usuario: '',
    datos: {},
    mensajeError: '',
    usuarioEncontrado: false,
  });

}

export default App;
