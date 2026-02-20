'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import styles from './Projects.module.css';

const projects = [
    {
        title: 'Apna-Pharmacy',
        subtitle: 'Full-Stack Microservices E-Commerce Platform',
        description: 'A comprehensive pharmacy e-commerce platform built with microservices architecture. Features independent User, Orders, and Products services communicating asynchronously through RabbitMQ, with an Angular frontend and full Docker Compose deployment.',
        tags: ['Java', 'Spring Boot', 'RabbitMQ', 'Angular', 'Docker', 'Docker Compose', 'Microservices', 'REST API'],
        link: 'https://github.com/Irpain/apna-pharmacy',
        accent: 'var(--neon-blue)',
        imagePath: '/assets/images/project1.png'
    },
    {
        title: 'Depth Regression Model',
        subtitle: 'Monocular Depth Estimation with Ensemble Neural Networks',
        description: 'An ensemble deep learning model for monocular depth estimation from single RGB images. Combines a GlobalDepthNetwork for wide spatial context with a LocalGradientNetwork for precise edge detection, producing accurate depth maps from 2D photographs.',
        tags: ['Python', 'TensorFlow', 'Keras', 'NumPy', 'OpenCV', 'Deep Learning', 'Computer Vision', 'CNN'],
        link: 'https://github.com/Irpain/depth-regression',
        accent: 'var(--neon-purple)',
        imagePath: '/assets/images/project2.png'
    },
    {
        title: 'Serverless React Notes App',
        subtitle: 'Cloud-Native Notes Platform on AWS',
        description: 'A fully serverless notes application built with React and AWS Amplify. Features secure authentication with MFA via AWS Cognito, per-user isolated media storage, and automated CI/CD pipeline through AWS Amplify hosting.',
        tags: ['React', 'AWS Amplify', 'AWS Cognito', 'JavaScript', 'Serverless', 'CI/CD', 'MFA', 'Cloud'],
        link: 'https://github.com/Irpain/notes-app',
        accent: 'var(--neon-green)',
        imagePath: '/assets/images/project3.png'
    }
];

// 3D Tilt Card Component
interface TiltCardProps {
    children: React.ReactNode;
    accent: string;
    className?: string;
    style?: React.CSSProperties;
}
const TiltCard = ({ children, accent, className, style }: TiltCardProps) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [rotation, setRotation] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const card = cardRef.current;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; // x position within the element.
        const y = e.clientY - rect.top;  // y position within the element.

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -5; // max ±5 deg
        const rotateY = ((x - centerX) / centerX) * 5;

        setRotation({ x: rotateX, y: rotateY });
    };

    const handleMouseEnter = () => setIsHovered(true);

    const handleMouseLeave = () => {
        setIsHovered(false);
        setRotation({ x: 0, y: 0 });
    };

    return (
        <div
            ref={cardRef}
            className={`${styles.tiltWrapper} ${className}`}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
                ...style,
                '--card-accent': accent,
                transform: isHovered
                    ? `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale3d(1.02, 1.02, 1.02)`
                    : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
                transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out',
            } as React.CSSProperties}
        >
            {children}
        </div>
    );
};

export default function Projects() {
    const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });

    return (
        <section id="projects" className={styles.projectsSection} ref={ref as React.RefObject<HTMLElement>}>
            <div className={`section-container ${styles.projectsContainer}`}>

                <h2 className={`${styles.sectionTitle} orbitron ${isVisible ? styles.visible : ''}`}>
                    <span className={styles.bracket}>&lt;</span> Project Forge <span className={styles.slash}>/</span><span className={styles.bracket}>&gt;</span>
                </h2>

                <div className="kanji-watermark">開発</div>

                <div className={styles.projectsGrid}>
                    {projects.map((project, index) => (
                        <TiltCard
                            key={project.title}
                            accent={project.accent}
                            className={`${styles.projectCard} clip-l-top ${isVisible ? styles.cardVisible : ''}`}
                            style={{ transitionDelay: `${index * 150}ms` }}
                        >
                            {/* Image Area placeholder */}
                            <div className={styles.imageArea}>
                                <div className={styles.imageOverlay}></div>
                                <Image
                                    src={project.imagePath}
                                    alt={project.title}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>

                            {/* Content Area */}
                            <div className={styles.contentArea}>
                                <h3 className="orbitron">
                                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                                        {project.title}
                                    </a>
                                </h3>
                                <h4 className="rajdhani">{project.subtitle}</h4>
                                <p className="inter">{project.description}</p>

                                <div className={styles.tagsContainer}>
                                    {project.tags.map(tag => (
                                        <span key={tag} className={`${styles.tag} jetbrains-mono`}>{tag}</span>
                                    ))}
                                </div>

                                <a href={project.link} target="_blank" rel="noopener noreferrer" className={styles.cardLink}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                                    </svg>
                                    <span>View Repository</span>
                                </a>
                            </div>
                        </TiltCard>
                    ))}
                </div>

            </div>
        </section>
    );
}
