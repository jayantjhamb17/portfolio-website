import React from 'react';
import styles from './About.module.css';

const About = () => {
    return (
        <section className={styles.about} id="about">
            <div className={styles.container}>
                <span className={styles.sectionHeader}>About</span>
                <p className={styles.bio}>
                    I'm Jayant Jhamb, a first-year student with a passion for logic and structure.
                    Formerly a dedicated JEE aspirant, I've channeled that discipline into learning the fundamentals of computer science and web development.
                </p>

                <div className={styles.detailsGrid}>
                    <div className={styles.detailItem}>
                        <h3>Education</h3>
                        <p>B.Tech, Chandigarh University</p>
                    </div>
                    <div className={styles.detailItem}>
                        <h3>Schooling</h3>
                        <p>Hiralal Public School, Delhi</p>
                    </div>
                    <div className={styles.detailItem}>
                        <h3>Focus</h3>
                        <p>Web Development & DSA</p>
                    </div>
                    <div className={styles.detailItem}>
                        <h3>Location</h3>
                        <p>Chandigarh, India</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
