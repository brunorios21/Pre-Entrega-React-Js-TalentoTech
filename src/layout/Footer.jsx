import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  const yearActual = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div style={{ display: 'grid', gap: '10px', width: '100%', maxWidth: '700px', textAlign: 'center' }}>
        <p style={{ margin: 0, fontWeight: '700', color: '#fff' }}>Black Frame Studio</p>
        <p style={{ margin: 0, color: '#d1d5db', fontSize: '14px' }}>
          Tienda especializada en equipos fotográficos, soluciones de iluminación y accesorios profesionales.
        </p>
        <p style={{ margin: 0, color: '#d1d5db', fontSize: '13px' }}>
          Av. Libertador 1234, Buenos Aires · contacto@blackframestudio.com · +54 9 11 4321-8765
        </p>
      </div>
      <div style={{ display: 'flex', gap: '16px', marginTop: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <div style={{ padding: '16px', background: '#fff', borderRadius: '16px', minWidth: '220px', textAlign: 'left', color: '#0f172a' }}>
          <strong style={{ display: 'block', marginBottom: '8px' }}>Misión</strong>
          <span style={{ fontSize: '13px', color: '#475569' }}>Brindar equipos confiables y asesoría técnica para proyectos creativos.</span>
        </div>
        <div style={{ padding: '16px', background: '#fff', borderRadius: '16px', minWidth: '220px', textAlign: 'left', color: '#0f172a' }}>
          <strong style={{ display: 'block', marginBottom: '8px' }}>Visión</strong>
          <span style={{ fontSize: '13px', color: '#475569' }}>Ser la opción preferida de fotógrafos profesionales y creadores de contenido.</span>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '18px', gap: '10px', flexWrap: 'wrap' }}>
        <a href="/terminos.html" target="_blank" rel="noreferrer" style={{ color: '#93c5fd', textDecoration: 'underline', fontSize: '13px' }}>
          Términos y condiciones
        </a>
      </div>
      <p style={{ fontSize: '12px', color: '#9ca3af', marginTop: '14px' }}>
        © {yearActual} Black Frame Studio. Todos los derechos reservados.
      </p>
    </footer>
  );
}



