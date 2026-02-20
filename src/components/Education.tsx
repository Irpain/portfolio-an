'use client';

import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import styles from './Education.module.css';

const educationData = [
    {
        degree: 'Master of Information Technology',
        university: 'Rutgers University',
        location: 'Newark, NJ, USA',
        period: 'Sept 2024 – Dec 2025',
        gpa: '3.8/4.0',
        courses: 'Distributed Systems, Machine Learning, Cloud Computing, Algorithms, Database Systems',
        accent: 'var(--neon-purple)'
    },
    {
        degree: 'Bachelor of Engineering',
        university: 'RV College of Engineering',
        location: 'India',
        period: 'Aug 2017 - Aug 2021',
        gpa: null,
        courses: null,
        accent: 'var(--neon-blue)'
    }
];

const certifications = [
    {
        name: 'AWS Certified Developer – Associate',
        issuer: 'Amazon',
        icon: '☁️',
        accent: 'var(--neon-orange)'
    }
];

export default function Education() {
    const { ref: eduRef, isVisible: eduVisible } = useIntersectionObserver({ threshold: 0.2 });
    const { ref: certRef, isVisible: certVisible } = useIntersectionObserver({ threshold: 0.2 });

    return (
        <section id="education" className={styles.educationSection}>
            <div className={`section-container ${styles.educationContainer}`}>

                <h2
                    ref={eduRef as React.RefObject<HTMLHeadingElement>}
                    className={`${styles.sectionTitle} orbitron ${eduVisible ? styles.visible : ''}`}
                >
                    <span className={styles.bracket}>&lt;</span> Training Arc <span className={styles.slash}>/</span><span className={styles.bracket}>&gt;</span>
                </h2>

                <div className="kanji-watermark">修行</div>

                <div className={styles.contentGrid}>

                    {/* Education Timeline */}
                    <div className={styles.eduColumn}>
                        {educationData.map((edu, index) => (
                            <div
                                key={edu.degree}
                                className={`${styles.eduCard} clip-l-top ${eduVisible ? styles.cardVisible : ''}`}
                                style={{
                                    '--border-accent': edu.accent,
                                    transitionDelay: `${index * 200}ms`
                                } as React.CSSProperties}
                            >
                                <div className={styles.cardGlow}></div>
                                <div className={styles.cardHeader}>
                                    <div className={styles.eduIconWrapper}>
                                        <span className={styles.eduIcon}>📜</span>
                                    </div>
                                    <div>
                                        <h3 className="orbitron">{edu.degree}</h3>
                                        <h4 className="rajdhani">{edu.university}</h4>
                                    </div>
                                </div>

                                <div className={styles.metaInfo}>
                                    <div className={styles.pill}>{edu.period}</div>
                                    <span className={styles.location}>📍 {edu.location}</span>
                                </div>

                                {edu.gpa && (
                                    <div className={styles.gpaContainer}>
                                        <span className={`${styles.gpaLabel} jetbrains-mono`}>GPA</span>
                                        <span className={`${styles.gpaValue} orbitron`}>{edu.gpa}</span>
                                    </div>
                                )}

                                {edu.courses && (
                                    <div className={styles.coursesBlock}>
                                        <p className="inter">
                                            <span className={styles.highlight}>Core Grimoire:</span> {edu.courses}
                                        </p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Certifications Side Panel */}
                    <div className={styles.certColumn}>
                        <h3
                            ref={certRef as React.RefObject<HTMLHeadingElement>}
                            className={`${styles.subTitle} orbitron ${certVisible ? styles.visible : ''}`}
                        >
                            Achievements
                        </h3>

                        <div className={styles.certList}>
                            {certifications.map((cert, index) => (
                                <div
                                    key={cert.name}
                                    className={`${styles.certBadge} clip-l-top ${certVisible ? styles.badgeVisible : ''}`}
                                    style={{
                                        '--cert-accent': cert.accent,
                                        transitionDelay: `${index * 150}ms`
                                    } as React.CSSProperties}
                                >
                                    <div className={styles.certIcon}>{cert.icon}</div>
                                    <div className={styles.certInfo}>
                                        <h4 className="inter">{cert.name}</h4>
                                        <span className="jetbrains-mono">{cert.issuer}</span>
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
