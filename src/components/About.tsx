'use client';

import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import styles from './About.module.css';

export default function About() {
    const { ref, isVisible } = useIntersectionObserver({ threshold: 0.2 });

    return (
        <section id="about" className={styles.aboutSection}>
            <div className={`section-container ${styles.aboutContainer}`}>

                {/* Section Title */}
                <h2
                    ref={ref as React.RefObject<HTMLHeadingElement>}
                    className={`${styles.sectionTitle} orbitron ${isVisible ? styles.visible : ''}`}
                >
                    <span className={styles.bracket}>&lt;</span> About Me <span className={styles.slash}>/</span><span className={styles.bracket}>&gt;</span>
                </h2>

                <div className="kanji-watermark">自分</div>

                <div className={styles.contentGrid}>
                    {/* Bio Text */}
                    <div className={`${styles.bioColumn} ${isVisible ? styles.visible : ''}`}>
                        <p className="inter">
                            I&apos;m <span className={styles.highlight}>Irfan Melekkandy Puthalath</span> &mdash; a Backend Software Engineer with a Master&apos;s in
                            Information Technology from Rutgers University. I specialize in building
                            high-performance, AI-integrated backend systems using Python and Java that operate
                            at production scale.
                        </p>
                        <p className="inter">
                            From architecting event-driven microservices handling 27,000 transactions per second
                            at CGI Inc., to building AI-powered healthcare platforms with OpenAI and Claude
                            integrations at Snap Life Sciences &mdash; I thrive at the intersection of robust software
                            engineering and intelligent automation.
                        </p>
                        <p className="inter">
                            My philosophy: <span className={styles.highlightAccent}>clean architecture, measurable impact, and systems that scale gracefully
                                under pressure.</span> Every line of code should earn its place.
                        </p>
                    </div>

                    {/* Quick Facts Sidebar */}
                    <div className={`${styles.sidebarColumn} ${isVisible ? styles.visibleDelay : ''}`}>
                        <div className={`${styles.floatingCard} clip-angled`}>
                            <div className={styles.circuitPattern}></div>

                            <div className={styles.cardHeader}>
                                <div className={styles.avatarThumbnail}>
                                    {/* Thumbnail Placeholder */}
                                </div>
                                <h3 className="orbitron glow-blue">Data Card</h3>
                            </div>

                            <ul className={styles.factList}>
                                <li>
                                    <span className={styles.factLabel}>Location</span>
                                    <span className={styles.factValue}>New Jersey, USA</span>
                                </li>
                                <li>
                                    <span className={styles.factLabel}>Degree</span>
                                    <span className={styles.factValue}>M.S. Info Tech, Rutgers</span>
                                </li>
                                <li>
                                    <span className={styles.factLabel}>Specialization</span>
                                    <span className={styles.factValue}>AI/ML</span>
                                </li>
                                <li>
                                    <span className={styles.factLabel}>Languages</span>
                                    <span className={styles.factValue}>English, Hindi, Malayalam</span>
                                </li>
                                <li>
                                    <span className={styles.factLabel}>Interests</span>
                                    <span className={styles.factValue}>Anime, Open Source, System Design</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
