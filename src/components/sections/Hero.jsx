import React from 'react';
import styles from './Hero.module.css';

const Hero = () => {
    return (
        <section className={styles.hero} id="home">
            <div className={styles.container}>
                <div className={styles.content}>
                    <span className={styles.greeting}>Portfolio</span>
                    <h1 className={styles.title}>Jayant<br />Jhamb</h1>
                    <p className={styles.subtitle}>
                        A minimalistic approach to digital experiences. Exploring the intersection of design and technology.
                    </p>
                    <div className={styles.ctaGroup}>
                        <a href="#projects" className={styles.primaryBtn}>Selected Works</a>
                        <a href="#contact" className={styles.primaryBtn}>Get in Touch</a>
                    </div>
                </div>
                <div className={styles.imageWrapper}>
                    <img src="/profile.jpg" alt="Jayant Jhamb" className={styles.profileImage} />
                </div>
            </div>
        </section>
    );
};

export default Hero;
