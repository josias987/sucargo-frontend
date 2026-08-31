import { useState } from 'react';
import DetailTabs from './DetailTabs';
import { agregarUbicacion, eliminarUbicacion } from '../services/almacenes';
import './AlmacenDetail.css';

export default function AlmacenDetail({ almacen, onActualizar, onCerrar }) {
  const [codigoZona, setCodigoZona] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);

  async function handleAgregarUbicacion(e) {
    e.preventDefault();
    if (!codigoZona.trim()) return;

    setError('');
    setGuardando(true);
    try {
      const nueva = await agregarUbicacion(almacen.id, { codigoZona, descripcion });
      onActualizar({ ...almacen, ubicaciones: [...(almacen.ubicaciones || []), nueva] });
      setCodigoZona('');
      setDescripcion('');
    } catch (err) {
      setError(err.response?.data?.message || 'No se pudo agregar la zona (¿código repetido?).');
    } finally {
      setGuardando(false);
    }
  }

  async function handleEliminarUbicacion(ubicacionId) {
    if (!confirm('¿Eliminar esta zona/ubicación?')) return;
    await eliminarUbicacion(almacen.id, ubicacionId);
    onActualizar({
      ...almacen,
      ubicaciones: almacen.ubicaciones.filter((u) => u.id !== ubicacionId),
    });
  }

  const tabs = [
    {
      id: 'info',
      label: 'Datos generales',
      content: (
        <div className="almacen-tab-section">
          <label>Nombre</label>
          <p className="almacen-dato-readonly">{almacen.nombre}</p>

          <label>Dirección</label>
          <p className="almacen-dato-readonly">{almacen.direccion || '—'}</p>

          <label>Estado</label>
          <span className={`almacen-badge ${almacen.estado === 'INACTIVO' ? 'almacen-badge-inactivo' : ''}`}>
            {almacen.estado}
          </span>
        </div>
      ),
    },
    {
      id: 'zonas',
      label: `Zonas (${almacen.ubicaciones?.length || 0})`,
      content: (
        <div className="almacen-tab-section">
          {(almacen.ubicaciones?.length || 0) === 0 ? (
            <p className="almacen-vacio">Todavía no hay zonas registradas.</p>
          ) : (
            <ul className="almacen-zonas-lista">
              {almacen.ubicaciones.map((u) => (
                <li key={u.id} className="almacen-zona-item">
                  <div>
                    <strong>{u.codigoZona}</strong>
                    {u.descripcion && <span> — {u.descripcion}</span>}
                  </div>
                  <button onClick={() => handleEliminarUbicacion(u.id)}>Eliminar</button>
                </li>
              ))}
            </ul>
          )}

          <form onSubmit={handleAgregarUbicacion} className="almacen-form-zona">
            <input
              placeholder="Código (ej. A-01)"
              value={codigoZona}
              onChange={(e) => setCodigoZona(e.target.value)}
            />
            <input
              placeholder="Descripción (opcional)"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
            />
            <button type="submit" disabled={guardando}>
              {guardando ? 'Agregando…' : '+ Agregar zona'}
            </button>
          </form>
          {error && <p className="almacen-error">{error}</p>}
        </div>
      ),
    },
  ];

  return (
    <div className="almacen-detail">
      <div className="almacen-detail-header">
        <h2>{almacen.nombre}</h2>
        <button className="almacen-detail-cerrar" onClick={onCerrar}>Cerrar</button>
      </div>
      <DetailTabs tabs={tabs} />
    </div>
  );
}
