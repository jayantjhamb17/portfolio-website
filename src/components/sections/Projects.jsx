import React from 'react';
import styles from './Projects.module.css';

const Projects = () => {
    const projects = [
        {
            id: 1,
            title: 'Digital Clock',
            type: 'JS DOM Manipulation',
            link: '#'
        },
        {
            id: 2,
            title: 'Calculator',
            type: 'Logic & State',
            link: '#'
        },
        {
            id: 3,
            title: 'To-Do List',
            type: 'CRUD Operations',
            link: '#'
        },
        {
            id: 4,
            title: 'Portfolio v1',
            type: 'React & CSS',
            link: '#'
        }
    ];

    return (
        <section className={styles.projects} id="projects">
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Selected Projects</h2>
                    <span>(2025 - 2026)</span>
                </div>
                <div className={styles.projectList}>
                    {projects.map(project => (
                        <a href={project.link} key={project.id} className={styles.projectItem}>
                            <span className={styles.projectName}>{project.title}</span>
                            <span className={styles.projectType}>{project.type}</span>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
