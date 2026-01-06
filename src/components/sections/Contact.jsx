import React from 'react';
import styles from './Contact.module.css';

const Contact = () => {
    return (
        <section className={styles.contact} id="contact">
            <div className={styles.container}>
                <h2 className={styles.title}>Get In Touch</h2>
                <p className={styles.text}>
                    I'm currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is always open!
                </p>
                <a href="mailto:hello@example.com" className={styles.emailBtn}>Say Hello</a>
            </div>
        </section>
    );
};

export default Contact;
