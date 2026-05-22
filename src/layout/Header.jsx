import React from 'react';
import styles from './Header.module.css';
import Nav from '../components/Nav/Nav';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <div className={styles.brand}>
          <img src="/logo.svg" alt="BlackFrame" className={styles.logoImg} />
          <div>
            <p className={styles.brandName}>Black Frame Studio <span className={styles.alias}>BlackFrame</span></p>
            <p className={styles.brandTag}>Equipos fotográficos profesionales</p>
          </div>
        </div>
        <Nav />
      </div>
    </header>
  );
}

