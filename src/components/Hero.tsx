'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './Hero.module.css';

const phrases = [
    "> Building intelligent systems at scale with Python, Java, and AI",
    "> Crafting resilient microservices that handle 27,000 TPS",
    "> Fusing AI/ML with production-grade backend architecture",
    "> Turning complexity into clean, scalable code"
];

export default function Hero() {
    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const [typingSpeed, setTypingSpeed] = useState(50);

    useEffect(() => {
        const handleType = () => {
            const i = loopNum % phrases.length;
            const fullText = phrases[i];

            setText(isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1));

            // Calculate speed
            setTypingSpeed(isDeleting ? 30 : 50);

            if (!isDeleting && text === fullText) {
                // Pause at end
                setTypingSpeed(3000);
                setIsDeleting(true);
            } else if (isDeleting && text === '') {
                setIsDeleting(false);
                setLoopNum(loopNum + 1);
                setTypingSpeed(500); // Pause before next word
            }
        };

        const timer = setTimeout(handleType, typingSpeed);
        return () => clearTimeout(timer);
    }, [text, isDeleting, loopNum, typingSpeed]);

    return (
        <section id="home" className={styles.heroSection}>
            <div className={styles.parallaxLayer3}></div>
            <div className={`section-container ${styles.heroContainer}`}>

                {/* Left Content Stack */}
                <div className={styles.contentStack}>
                    <div className="kanji-watermark" style={{ left: '-20px' }}>主人公</div>
                    <h1 className={`${styles.name} orbitron`}>
                        Irfan Melekkandy Puthalath
                    </h1>
                    <h2 className={`${styles.subtitle} rajdhani`}>
                        Backend Software Engineer | Python & Java Specialist
                    </h2>
                    <div className={`${styles.taglineBox} jetbrains-mono`}>
                        <span className={styles.tagline}>{text}</span>
                        <span className={styles.cursor}></span>
                    </div>

                    <div className={styles.ctaGroup}>
                        <a href="/assets/Irfan_Resume.pdf" className={`${styles.btn} ${styles.btnPrimary} rajdhani`} target="_blank" rel="noopener noreferrer">
                            Download Resume
                        </a>
                        <a href="#projects" className={`${styles.btn} ${styles.btnSecondary} rajdhani`}>
                            View Projects
                        </a>
                        <a href="#contact" className={`${styles.btn} ${styles.btnTertiary} rajdhani`}>
                            Let&apos;s Connect
                        </a>
                    </div>

                    <div className={styles.contactBadges}>
                        <a href="mailto:irfan.aham1999@gmail.com" className={styles.badge} title="Email">
                            📧 irfan.aham1999@gmail.com
                        </a>
                        <a href="tel:+18624233940" className={styles.badge} title="Phone">
                            📱 (862) 423-3940
                        </a>
                        <a href="https://www.linkedin.com/in/irfanahamp" target="_blank" rel="noopener noreferrer" className={styles.badge} title="LinkedIn">
                            🔗 linkedin.com/in/irfanahamp
                        </a>
                        <a href="https://github.com/Irpain" target="_blank" rel="noopener noreferrer" className={styles.badge} title="GitHub">
                            💻 github.com/Irpain
                        </a>
                    </div>
                </div>

                {/* Right Avatar Area */}
                <div className={styles.avatarArea}>
                    <div className={styles.hexPlatform}>
                        <div className={styles.avatarPlaceholder} style={{ background: 'transparent' }}>
                            <div className={styles.avatarGlow}></div>
                            <Image
                                src="/assets/images/hero_avatar.png"
                                alt="Irfan Melekkandy Puthalath"
                                width={250}
                                height={350}
                                style={{ objectFit: 'cover', width: '100%', height: '100%', zIndex: 2 }}
                            />
                        </div>
                        <div className={styles.energyRing}></div>
                    </div>
                </div>

            </div>
        </section>
    );
}
