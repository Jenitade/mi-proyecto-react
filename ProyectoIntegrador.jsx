import { useState } from 'react';

// 1. COMPONENTE ENCABEZADO
function Encabezado({ titulo, subtitulo }) {
  return (
    <header className="bg-primary text-white text-center py-4 mb-4 rounded shadow-sm">
      <h1 className="h2 mb-1">{titulo}</h1>
      <p className="lead mb-0">{subtitulo}</p>
    </header>
  );
}

// 2. COMPONENTE MENÚ DE NAVEGACIÓN
function MenuNavegacion({ vistaActual, setVistaActual }) {
  return (
    <nav className="navbar navbar-expand bg-light mb-4 rounded border shadow-sm">
      <div className="container-fluid justify-content-center">
        <ul className="navbar-nav gap-2">
          <li className="nav-item">
            <button 
              className={`btn ${vistaActual === 'dashboard' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setVistaActual('dashboard')}
            >
              📊 Panel Principal
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`btn ${vistaActual === 'acerca' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setVistaActual('acerca')}
            >
              ℹ️ Acerca del Sistema
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

// 3. COMPONENTE FORMULARIO VALIDADO
function FormularioRegistro({ agregarRegistro }) {
  const [formData, setFormData] = useState({ nombre: '', correo: '', rol: 'Desarrollador' });
  const [errores, setErrores] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validar = () => {
    let err = {};
    if (!formData.nombre.trim()) err.nombre = 'El nombre es obligatorio.';
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.correo || !regexEmail.test(formData.correo)) err.correo = 'Ingrese un correo válido.';
    setErrores(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validar()) {
      agregarRegistro(formData);
      setFormData({ nombre: '', correo: '', rol: 'Desarrollador' });
      setErrores({});
    }
  };

  return (
    <div className="card shadow-sm p-3 mb-4">
      <h3 className="h5 mb-3 text-primary">Añadir Nuevo Registro</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label font-weight-bold">Nombre Completo:</label>
          <input 
            type="text" 
            name="nombre" 
            className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
            value={formData.nombre} 
            onChange={handleChange}
            placeholder="Ej. Sofía Torres"
          />
          {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label font-weight-bold">Correo Electrónico:</label>
          <input 
            type="text" 
            name="correo" 
            className={`form-control ${errores.correo ? 'is-invalid' : ''}`}
            value={formData.correo} 
            onChange={handleChange}
            placeholder="sofia@ejemplo.com"
          />
          {errores.correo && <div className="invalid-feedback">{errores.correo}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label font-weight-bold">Rol en el Proyecto:</label>
          <select name="rol" className="form-select" value={formData.rol} onChange={handleChange}>
            <option value="Desarrollador">Desarrollador</option>
            <option value="Diseñadora">Diseñadora</option>
            <option value="Administrador">Administrador</option>
          </select>
        </div>

        <button type="submit" className="btn btn-success w-100">➕ Agregar Registro</button>
      </form>
    </div>
  );
}

// 4. COMPONENTE TABLA CON BOTONES DE ACCIÓN
function TablaRegistros({ registros, eliminarRegistro }) {
  return (
    <div className="card shadow-sm p-3">
      <h3 className="h5 mb-3 text-primary">Lista de Registros</h3>
      <div className="table-responsive">
        <table className="table table-striped table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Rol</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {registros.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center text-muted">No hay registros cargados.</td>
              </tr>
            ) : (
              registros.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.nombre}</td>
                  <td>{item.correo}</td>
                  <td><span className="badge bg-info text-dark">{item.rol}</span></td>
                  <td>
                    <button 
                      className="btn btn-danger btn-sm"
                      onClick={() => eliminarRegistro(item.id)}
                    >
                      🗑️ Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 5. INTERFAZ INTEGRADA PRINCIPAL
export default function ProyectoIntegrador() {
  const [vistaActual, setVistaActual] = useState('dashboard');

  // Datos temporales de prueba
  const [registros, setRegistros] = useState([
    { id: 1, nombre: 'Ana López', correo: 'ana@ejemplo.com', rol: 'Administrador' },
    { id: 2, nombre: 'Carlos Ruiz', correo: 'carlos@ejemplo.com', rol: 'Desarrollador' },
    { id: 3, nombre: 'María Gómez', correo: 'maria@ejemplo.com', rol: 'Diseñadora' }
  ]);

  const agregarRegistro = (nuevo) => {
    const nuevoObj = { ...nuevo, id: Date.now() };
    setRegistros([...registros, nuevoObj]);
  };

  const eliminarRegistro = (id) => {
    setRegistros(registros.filter(reg => reg.id !== id));
  };

  return (
    <div className="container my-4" style={{ maxWidth: '900px' }}>
      <Encabezado 
        titulo="Sistema Integrado de Gestión" 
        subtitulo="Frontend Responsivo, Navegable y Validado en React" 
      />

      <MenuNavegacion vistaActual={vistaActual} setVistaActual={setVistaActual} />

      {vistaActual === 'dashboard' ? (
        <div className="row g-4">
          <div className="col-12 col-md-5">
            <FormularioRegistro agregarRegistro={agregarRegistro} />
          </div>
          <div className="col-12 col-md-7">
            <TablaRegistros registros={registros} eliminarRegistro={eliminarRegistro} />
          </div>
        </div>
      ) : (
        <div className="card p-4 shadow-sm text-center">
          <h2>ℹ️ Acerca del Proyecto</h2>
          <p className="mt-3">
            Esta interfaz integra de forma modular un encabezado, menú de navegación, 
            formulario validado en tiempo real con <code>useState</code> y una tabla dinámica 
            responsiva construida con Bootstrap.
          </p>
        </div>
      )}
    </div>
  );
}