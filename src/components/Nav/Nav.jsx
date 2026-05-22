import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Nav.module.css';
import { CartContext } from '../../context/CartContext';

export default function Nav() {
  const { getTotalItems } = useContext(CartContext);

  const enlaces = [
    { id: 1, nombre: 'Inicio', to: '/' },
    { id: 2, nombre: 'Productos', to: '/productos' },
    { id: 3, nombre: 'Contacto', to: '/contacto' }
  ];

  return (
    <nav className={styles.nav}>
      <ul>
        {enlaces.map((enlace) => (
          <li key={enlace.id}>
            <NavLink to={enlace.to} title={`Ir a ${enlace.nombre}`} className={({ isActive }) => isActive ? styles.active : styles.link}>
              {enlace.nombre}
            </NavLink>
          </li>
        ))}
        <li>
          <NavLink to="/carrito" className={({ isActive }) => isActive ? styles.cartActive : styles.cartLink}>
            Carrito ({getTotalItems()})
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

