import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

// Módulos del sistema, su ruta y qué roles pueden verlos, según la Matriz
// de Roles y Permisos del documento de proyecto.
const MODULOS = [
  { nombre: 'Dashboard', ruta: '/dashboard', roles: ['ADMIN_EMPRESA', 'VENTAS', 'ALMACENERO', 'SUPERVISOR_ALMACEN', 'LOGISTICA', 'DESPACHO'] },
  { nombre: 'Clientes', ruta: '/clientes', roles: ['ADMIN_EMPRESA', 'VENTAS'] },
  { nombre: 'Productos', ruta: '/productos', roles: ['ADMIN_EMPRESA'] },
  { nombre: 'Almacenes', ruta: '/almacenes', roles: ['ADMIN_EMPRESA'] },
  { nombre: 'Inventario', ruta: '/inventario', roles: ['ADMIN_EMPRESA', 'ALMACENERO'] },
  { nombre: 'Pedidos', ruta: '/pedidos', roles: ['ADMIN_EMPRESA', 'VENTAS', 'ALMACENERO', 'SUPERVISOR_ALMACEN', 'LOGISTICA', 'DESPACHO'] },
  { nombre: 'Picking', ruta: '/picking', roles: ['ALMACENERO', 'SUPERVISOR_ALMACEN'] },
  { nombre: 'Packing', ruta: '/packing', roles: ['SUPERVISOR_ALMACEN'] },
  { nombre: 'Distribución', ruta: '/distribucion', roles: ['LOGISTICA', 'DESPACHO'] },
  { nombre: 'Despachos', ruta: '/despacho', roles: ['DESPACHO'] },
  { nombre: 'Usuarios', ruta: '/usuarios', roles: ['ADMIN_EMPRESA'] },
  { nombre: 'Empresas', ruta: '/empresas', roles: ['ADMIN_SUC'] },
];

export default function Sidebar({ rol }) {
  const location = useLocation();
  const modulosVisibles = MODULOS.filter((m) => m.roles.includes(rol));

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="sidebar-logo-mark">SU</span>
        <span className="sidebar-logo-text">
          SUCargo
          <span className="sidebar-logo-sub">OMS · WMS</span>
        </span>
      </div>

      <nav className="sidebar-nav">
        {modulosVisibles.map((m) => (
          <Link
            key={m.nombre}
            to={m.ruta}
            className={`sidebar-link ${location.pathname === m.ruta ? 'sidebar-link-activo' : ''}`}
          >
            {m.nombre}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
