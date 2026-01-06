import React from 'react';
import styles from './Navbar.module.css';

import ThemeToggle from './ThemeToggle';

const Navbar = () => {
    return (
        <nav className={styles.navbar}>
            <div className={styles.container}>
                <a href="#" className={styles.logo}>Portfolio.</a>
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    <ul className={styles.navLinks}>
                        <li><a href="#about" className={styles.navLink}>About</a></li>
                        <li><a href="#projects" className={styles.navLink}>Projects</a></li>
                        <li><a href="#contact" className={styles.navLink}>Contact</a></li>
                    </ul>
                    <ThemeToggle />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
