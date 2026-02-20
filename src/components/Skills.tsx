'use client';

import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import styles from './Skills.module.css';

const skillCategories = [
    {
        title: 'Languages',
        accent: 'var(--neon-blue)',
        skills: [
            { name: 'Python', prof: 95 },
            { name: 'Java', prof: 92 },
            { name: 'JavaScript', prof: 85 },
            { name: 'Node.js', prof: 82 },
            { name: 'SQL', prof: 90 },
            { name: 'Go', prof: 70 },
        ],
    },
    {
        title: 'Backend & APIs',
        accent: 'var(--neon-purple)',
        skills: [
            { name: 'Spring Boot', prof: 90 },
            { name: 'FastAPI', prof: 92 },
            { name: 'Flask', prof: 88 },
            { name: 'Express.js', prof: 80 },
            { name: 'RESTful APIs', prof: 95 },
            { name: 'Microservices', prof: 93 },
            { name: 'GraphQL', prof: 75 },
        ],
    },
    {
        title: 'AI/ML',
        accent: 'var(--neon-magenta)',
        skills: [
            { name: 'OpenAI API', prof: 90 },
            { name: 'Claude API', prof: 88 },
            { name: 'LangChain', prof: 85 },
            { name: 'RAG Systems', prof: 87 },
            { name: 'Prompt Engineering', prof: 92 },
            { name: 'PyTorch', prof: 78 },
            { name: 'Hugging Face', prof: 80 },
        ],
    },
    {
        title: 'Databases',
        accent: 'var(--neon-green)',
        skills: [
            { name: 'PostgreSQL', prof: 92 },
            { name: 'MySQL', prof: 88 },
            { name: 'Oracle', prof: 85 },
            { name: 'MongoDB', prof: 86 },
            { name: 'Redis', prof: 84 },
            { name: 'Cassandra', prof: 75 },
            { name: 'FAISS', prof: 80 },
            { name: 'Pinecone', prof: 78 },
        ],
    },
    {
        title: 'Cloud & DevOps',
        accent: 'var(--neon-orange)',
        skills: [
            { name: 'AWS', prof: 90 },
            { name: 'Azure', prof: 82 },
            { name: 'Docker', prof: 92 },
            { name: 'Kubernetes', prof: 85 },
            { name: 'CI/CD', prof: 90 },
            { name: 'Git', prof: 95 },
            { name: 'Jenkins', prof: 85 },
            { name: 'Terraform', prof: 80 },
            { name: 'Maven', prof: 85 },
        ],
    },
    {
        title: 'Message Queues',
        accent: 'var(--neon-gold)',
        skills: [
            { name: 'Kafka', prof: 88 },
            { name: 'RabbitMQ', prof: 85 },
        ],
    },
    {
        title: 'Testing & Monitoring',
        accent: 'var(--neon-blue)',
        skills: [
            { name: 'JUnit', prof: 88 },
            { name: 'Selenium', prof: 82 },
            { name: 'Datadog', prof: 85 },
            { name: 'Prometheus', prof: 80 },
            { name: 'Grafana', prof: 83 },
        ],
    },
];

export default function Skills() {
    const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });

    return (
        <section id="skills" className={styles.skillsSection}>
            <div className={`section-container ${styles.skillsContainer}`}>

                {/* Section Title */}
                <h2 className={`${styles.sectionTitle} orbitron ${isVisible ? styles.visible : ''}`}>
                    <span className={styles.bracket}>&lt;</span> Tech Arsenal <span className={styles.slash}>/</span><span className={styles.bracket}>&gt;</span>
                </h2>

                <div className="kanji-watermark">技術</div>

                <div ref={ref as React.RefObject<HTMLDivElement>} className={styles.cardsGrid}>
                    {skillCategories.map((category, index) => (
                        <div
                            key={category.title}
                            className={`${styles.skillCard} clip-l-top ${isVisible ? styles.cardVisible : ''}`}
                            style={{
                                '--card-accent': category.accent,
                                transitionDelay: `${index * 100}ms`
                            } as React.CSSProperties}
                        >
                            <div className={styles.cardHeader}>
                                <div className={styles.orb} style={{ backgroundColor: category.accent, boxShadow: `0 0 15px ${category.accent}` }}></div>
                                <h3 className="orbitron">{category.title}</h3>
                            </div>

                            <div className={styles.skillsList}>
                                {category.skills.map(skill => (
                                    <div key={skill.name} className={styles.skillItem}>
                                        <div className={styles.skillInfo}>
                                            <span className="jetbrains-mono">{skill.name}</span>
                                            <span className="jetbrains-mono">{skill.prof}%</span>
                                        </div>
                                        <div className={styles.progressBarBg}>
                                            <div
                                                className={styles.progressBarFill}
                                                style={{
                                                    width: isVisible ? `${skill.prof}%` : '0%',
                                                    backgroundColor: category.accent,
                                                    boxShadow: `0 0 10px ${category.accent}`
                                                }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
