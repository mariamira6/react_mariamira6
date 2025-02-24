import React, { useState } from 'react';
import './App.css';

function App() {
  let [estado, setEstado] = useState({
    usuario: '',
    datos: {},
    mensajeError: '',
    usuarioEncontrado: false,
  });

  let fetchGitHub = async (event) => {
    event.preventDefault();

    setEstado({
      usuario: estado.usuario,
      datos: {},
      mensajeError: '',
      usuarioEncontrado: false,
    });

    try {
      let response = await fetch(`https://api.github.com/users/${estado.usuario}`);
      if (response.ok) {
        let datosGit = await response.json();

        setEstado({
          usuario: estado.usuario,
          datos: datosGit,
          mensajeError: '',
          usuarioEncontrado: true,
        });
      } else {
        throw new Error("No se ha encontrado el usuario");
      }
    } catch (error) {
      setEstado({
        usuario: estado.usuario,
        datos: {},
        mensajeError: error.message,
        usuarioEncontrado: false,
      });
    }
  };

  return (
    <div className="contenedor">
      <h1>Práctica React - DWEC</h1>

      <form onSubmit={fetchGitHub}>
        <input
          type="text"
          value={estado.usuario}
          onChange={(e) => setEstado({
            ...estado,
            usuario: e.target.value,
          })}
          placeholder="Introduce un usuario de GitHub"
          required
        />
        <button type="submit">Obtener datos</button>
      </form>
    </div>
  );
}

export default App;
