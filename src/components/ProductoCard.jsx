import './ProductoCard.css';

export default function ProductoCard({ producto, onEditar, onDesactivar }) {
  const inactivo = producto.estado === 'INACTIVO';

  return (
    <div className={`producto-card ${inactivo ? 'producto-card-inactivo' : ''}`}>
      <div className="producto-card-header">
        <div>
          <h3>{producto.nombre}</h3>
          <span className="producto-sku">{producto.sku}</span>
        </div>
        <span className={`producto-badge ${inactivo ? 'producto-badge-inactivo' : ''}`}>
          {producto.estado}
        </span>
      </div>

      <p className="producto-dato">
        <span>Categoría</span> {producto.categoria?.nombre || '—'}
      </p>
      <p className="producto-dato">
        <span>Unidad</span> {producto.unidadMedida}
      </p>
      <p className="producto-dato">
        <span>Stock mínimo</span> {producto.stockMinimo}
      </p>

      <div className="producto-card-acciones">
        <button onClick={() => onEditar(producto)}>Editar</button>
        {!inactivo && (
          <button className="producto-card-desactivar" onClick={() => onDesactivar(producto)}>
            Desactivar
          </button>
        )}
      </div>
    </div>
  );
}
