import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './Login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const { iniciarSesion } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setCargando(true);

    try {
      const data = await login(email, password);
      iniciarSesion(data);
      navigate('/dashboard');
    } catch (err) {
      if (err.response?.status === 401) {
        setError('Correo o contraseña incorrectos.');
      } else if (err.response?.status === 403) {
        setError('Tu usuario está inactivo. Contacta al administrador.');
      } else {
        setError('No se pudo conectar con el servidor. Intenta de nuevo.');
      }
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">

        {/* Panel izquierdo: identidad de la plataforma */}
        <div className="login-side">
          <div className="login-brand">
            <div className="login-brand-mark">SU</div>
            <div>
              <div className="login-brand-name">SUCargo</div>
              <div className="login-brand-sub">OMS · WMS</div>
            </div>
          </div>

          <div className="login-side-content">
            <h1 className="login-tagline">
              Del pedido al despacho, todo en un solo lugar.
            </h1>
            <p className="login-copy">
              Gestiona pedidos, inventario, almacén y planificación de
              despachos de tu distribuidora desde una sola plataforma.
            </p>

            <div className="login-illustration">
              <svg width="230" height="120" viewBox="0 0 230 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 70 L10 40 L45 20 L80 40 L80 70" stroke="rgba(255,255,255,0.55)" strokeWidth="2" fill="none"/>
                <rect x="10" y="70" width="70" height="3" fill="rgba(255,255,255,0.3)"/>
                <rect x="35" y="50" width="12" height="20" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" fill="none"/>
                <g className="login-truck-body">
                  <rect x="95" y="55" width="60" height="28" rx="2" stroke="#fff" strokeWidth="2" fill="none"/>
                  <path d="M155 65 H180 L192 78 V83 H155 Z" stroke="#fff" strokeWidth="2" fill="none"/>
                </g>
                <circle className="login-wheel" cx="115" cy="87" r="7" stroke="#fff" strokeWidth="2" fill="#4338CA"/>
                <circle cx="115" cy="87" r="2" fill="#fff" className="login-wheel"/>
                <circle className="login-wheel" cx="172" cy="87" r="7" stroke="#fff" strokeWidth="2" fill="#4338CA"/>
                <circle cx="172" cy="87" r="2" fill="#fff" className="login-wheel"/>
                <rect x="198" y="60" width="16" height="16" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" fill="none"/>
                <rect x="200" y="46" width="14" height="14" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" fill="none"/>
                <path d="M10 95 H220" stroke="rgba(255,255,255,0.3)" strokeWidth="1" strokeDasharray="2 3"/>
              </svg>
            </div>
          </div>

          <div className="login-side-footer">
            <span>SUC-OMS-WMS</span>
            <span>v1.0</span>
          </div>
        </div>

        {/* Panel derecho: formulario */}
        <div className="login-form-panel">
          <h2>Iniciar sesión</h2>
          <p className="login-form-sub">Ingresa con tu cuenta de empresa registrada.</p>

          <form onSubmit={handleSubmit} className="login-form">
            <label htmlFor="email">Correo electrónico</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nombre@empresa.com"
              required
            />

            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />

            <a href="/olvide-password" className="login-forgot">
              ¿Olvidaste tu contraseña?
            </a>

            {error && <p className="login-error">{error}</p>}

            <button type="submit" disabled={cargando}>
              {cargando ? 'Ingresando…' : 'Ingresar'}
            </button>
          </form>

          <p className="login-footnote">
            ¿Problemas para ingresar? Contacta a tu administrador.
          </p>
        </div>

      </div>
    </div>
  );
}
