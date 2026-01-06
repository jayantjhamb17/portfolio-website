import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <p>&copy; {new Date().getFullYear()} Built with <span className={styles.heart}>♥</span> using React & Vite</p>
            </div>
        </footer>
    );
};

export default Footer;
