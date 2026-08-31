import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import ProductoCard from '../components/ProductoCard';
import ProductoModal from '../components/ProductoModal';
import CategoriaManagerModal from '../components/CategoriaManagerModal';
import { useAuth } from '../context/AuthContext';
import {
  listarProductos,
  listarCategorias,
  crearProducto,
  editarProducto,
  desactivarProducto,
} from '../services/productos';
import './Productos.css';

export default function Productos() {
  const { usuario } = useAuth();
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [modalAbierto, setModalAbierto] = useState(false);
  const [productoEditando, setProductoEditando] = useState(null);
  const [categoriasModalAbierto, setCategoriasModalAbierto] = useState(false);

  useEffect(() => {
    cargarDatos();
  }, []);

  async function cargarDatos() {
    setCargando(true);
    setError('');
    try {
      const [prods, cats] = await Promise.all([listarProductos(), listarCategorias()]);
      setProductos(prods);
      setCategorias(cats);
    } catch (err) {
      setError('No se pudo conectar con el servidor.');
    } finally {
      setCargando(false);
    }
  }

  function abrirNuevo() {
    setProductoEditando(null);
    setModalAbierto(true);
  }

  function abrirEditar(producto) {
    setProductoEditando(producto);
    setModalAbierto(true);
  }

  async function handleGuardar(form, id) {
    if (id) {
      await editarProducto(id, form);
    } else {
      await crearProducto(form);
    }
    setModalAbierto(false);
    cargarDatos();
  }

  async function handleDesactivar(producto) {
    if (!confirm(`¿Desactivar ${producto.nombre}?`)) return;
    await desactivarProducto(producto.id);
    cargarDatos();
  }

  return (
    <div className="dashboard-layout">
      <Sidebar rol={usuario.rol} />

      <div className="dashboard-content">
        <header className="productos-header">
          <h2>Productos</h2>
          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <button className="productos-nuevo-btn" style={{ background: '#fff', color: '#3457d9', border: '1px solid #3457d9' }} onClick={() => setCategoriasModalAbierto(true)}>
              Categorías
            </button>
            <button className="productos-nuevo-btn" onClick={abrirNuevo}>+ Nuevo producto</button>
          </div>
        </header>

        <main className="productos-main">
          {cargando && <p>Cargando productos…</p>}
          {error && <p className="productos-error">{error}</p>}

          {!cargando && !error && productos.length === 0 && (
            <p className="productos-vacio">Todavía no hay productos registrados.</p>
          )}

          <div className="productos-grid">
            {productos.map((p) => (
              <ProductoCard
                key={p.id}
                producto={p}
                onEditar={abrirEditar}
                onDesactivar={handleDesactivar}
              />
            ))}
          </div>
        </main>
      </div>

      {modalAbierto && (
        <ProductoModal
          producto={productoEditando}
          categorias={categorias}
          onGuardar={handleGuardar}
          onCerrar={() => setModalAbierto(false)}
        />
      )}

      {categoriasModalAbierto && (
        <CategoriaManagerModal
          categorias={categorias}
          onCategoriaCreada={(nueva) => setCategorias((prev) => [...prev, nueva])}
          onCerrar={() => setCategoriasModalAbierto(false)}
        />
      )}
    </div>
  );
}
