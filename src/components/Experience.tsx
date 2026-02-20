'use client';

import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import styles from './Experience.module.css';
import { useEffect, useRef, useState } from 'react';

const experiences = [
    {
        company: 'Snap Life Sciences',
        role: 'Software Developer',
        location: 'Remote',
        period: 'Jul 2025 – Dec 2025',
        type: 'Intern full-time',
        accent: 'var(--neon-magenta)',
        bullets: [
            'Architected AI-powered healthcare platform backend using Python and FastAPI, integrating OpenAI and Claude APIs for intelligent medical document processing',
            'Engineered RAG-based semantic search system with FAISS and Pinecone vector databases achieving 87% search relevance accuracy',
            'Optimized API response pipelines resulting in 84% performance improvement through async processing and Redis caching',
            'Implemented LangChain workflows for multi-step reasoning and automated medical report summarization',
            'Built secure HIPAA-compliant data handling with encryption at rest and in transit'
        ],
        metrics: [
            { label: 'Search Accuracy', value: '87%', color: 'var(--neon-green)' },
            { label: 'Performance Gain', value: '84%', color: 'var(--neon-blue)' },
            { label: 'AI Integration', value: 'OpenAI + Claude', color: 'var(--neon-purple)' }
        ]
    },
    {
        company: 'CGI Inc.',
        role: 'Software Engineer',
        location: 'Bengaluru, India',
        period: 'Sep 2022 – Jul 2024',
        type: 'Full-time',
        accent: 'var(--neon-purple)',
        bullets: [
            'Designed and deployed event-driven microservices architecture processing 27,000 TPS using Java, Spring Boot, and Apache Kafka',
            'Achieved 99.6% system uptime through resilient service design with circuit breakers, retries, and health monitoring',
            'Automated CI/CD pipelines using Jenkins, Docker, and Kubernetes reducing deployment errors by 100%',
            'Optimized Oracle and PostgreSQL database queries achieving 55% performance improvement',
            'Mentored team of 4 junior engineers on microservices patterns and test-driven development practices',
            'Integrated Datadog and Prometheus monitoring for real-time system observability'
        ],
        metrics: [
            { label: 'Throughput', value: '27,000 TPS', color: 'var(--neon-orange)' },
            { label: 'Uptime', value: '99.6%', color: 'var(--neon-green)' },
            { label: 'Deploy Errors Eliminated', value: '100%', color: 'var(--neon-gold)' },
            { label: 'DB Optimization', value: '55%', color: 'var(--neon-blue)' }
        ]
    },
    {
        company: 'Vishwas Coffee',
        role: 'Software Developer',
        location: 'India',
        period: 'Sep 2021 – Aug 2022',
        type: 'Full-time',
        accent: 'var(--neon-blue)',
        bullets: [
            'Developed Flask-based REST APIs for inventory management automating manual tracking processes',
            'Built real-time order tracking system reducing order processing errors by 42%',
            'Designed MySQL database schema and optimized queries for high-volume inventory operations',
            'Implemented automated testing with 85% code coverage using pytest'
        ],
        metrics: [
            { label: 'Latency Reduction', value: '42%', color: 'var(--neon-blue)' },
            { label: 'Code Coverage', value: '85%', color: 'var(--neon-green)' }
        ]
    }
];

export default function Experience() {
    const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });
    const [scrollProgress, setScrollProgress] = useState(0);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!scrollContainerRef.current) return;
            const element = scrollContainerRef.current;
            const rect = element.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            if (rect.top > windowHeight) {
                setScrollProgress(0);
                return;
            }

            if (rect.bottom < windowHeight / 2) {
                setScrollProgress(100);
                return;
            }

            const totalDistance = rect.height;
            const scrolledDistance = windowHeight - Math.max(0, rect.top);
            const progress = (scrolledDistance / totalDistance) * 100;
            setScrollProgress(Math.min(100, Math.max(0, progress)));
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        // Init calculation
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <section id="experience" className={styles.experienceSection} ref={ref as React.RefObject<HTMLElement>}>
            <div className={`section-container ${styles.experienceContainer}`}>

                <h2 className={`${styles.sectionTitle} orbitron ${isVisible ? styles.visible : ''}`}>
                    <span className={styles.bracket}>&lt;</span> Battle Log <span className={styles.slash}>/</span><span className={styles.bracket}>&gt;</span>
                </h2>

                <div className="kanji-watermark">経歴</div>

                <div className={styles.timelineWrapper}>

                    {/* Animated SVG Path */}
                    <div className={styles.pathGraphic}>
                        <div className={styles.pathTrack}></div>
                        <div
                            className={styles.pathFill}
                            style={{ height: `${Math.max(10, scrollProgress)}%` }}
                        ></div>
                    </div>

                    <div className={styles.timelineScrollArea} ref={scrollContainerRef}>
                        <div className={styles.timelineTrack}>
                            {experiences.map((exp, index) => (
                                <div
                                    key={exp.company}
                                    className={`${styles.node} ${isVisible ? styles.nodeVisible : ''}`}
                                    style={{
                                        '--node-accent': exp.accent,
                                        transitionDelay: `${index * 200}ms`
                                    } as React.CSSProperties}
                                >
                                    <div className={`${styles.nodeCard} clip-r-bottom`}>
                                        <div className={styles.nodeHeader}>
                                            <div>
                                                <h3 className="orbitron">{exp.company}</h3>
                                                <div className={styles.role}>{exp.role}</div>
                                            </div>
                                            <div className={styles.periodBadge}>{exp.period}</div>
                                        </div>

                                        <div className={styles.metaInfo}>
                                            <span>📍 {exp.location}</span>
                                            <span>💼 {exp.type}</span>
                                        </div>

                                        <ul className={styles.bulletPoints}>
                                            {exp.bullets.map((bullet, i) => (
                                                <li key={i}>{bullet}</li>
                                            ))}
                                        </ul>

                                        <div className={styles.metricsContainer}>
                                            {exp.metrics.map(metric => (
                                                <div key={metric.label} className={styles.metricBadge} style={{ '--metric-color': metric.color } as React.CSSProperties}>
                                                    <span className={`${styles.metricValue} orbitron`}>{metric.value}</span>
                                                    <span className={styles.metricLabel}>{metric.label}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
