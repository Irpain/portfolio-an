'use client';

import { useEffect, useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import styles from './Stats.module.css';

const statsData = [
    { label: 'API Performance Improvement', value: 84, suffix: '%', icon: '⚡', color: 'var(--neon-blue)' },
    { label: 'Peak Throughput', value: 27000, suffix: ' TPS', icon: '🔥', color: 'var(--neon-orange)' },
    { label: 'System Uptime', value: 99.6, suffix: '%', icon: '🛡', color: 'var(--neon-green)' },
    { label: 'AI Search Accuracy', value: 87, suffix: '%', icon: '🎯', color: 'var(--neon-purple)' },
    { label: 'Database Optimization', value: 55, suffix: '%', icon: '💾', color: 'var(--neon-blue)' },
    { label: 'Latency Reduction', value: 42, suffix: '%', icon: '⏱', color: 'var(--neon-magenta)' },
    { label: 'Deployment Error Elimination', value: 100, suffix: '%', icon: '✅', color: 'var(--neon-gold)' },
];

interface StatProps { label: string; value: number; suffix: string; icon: string; color: string; }
const StatCard = ({ stat, index }: { stat: StatProps, index: number }) => {
    const { ref, isVisible } = useIntersectionObserver({ threshold: 0.5 });
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isVisible) return;

        const end = stat.value;
        // Determine step and duration based on end value to keep animation ~1.5s
        const steps = 60; // 60fps for ~1s
        const stepValue = end / steps;
        let currentStep = 0;

        const timer = setInterval(() => {
            currentStep++;
            if (currentStep >= steps) {
                setCount(end);
                clearInterval(timer);
            } else {
                setCount(prev => prev + stepValue);
            }
        }, 1000 / 60);

        return () => clearInterval(timer);
    }, [isVisible, stat.value]);

    // Format number (e.g., 27000 -> 27,000) and handle decimals for 99.6
    const formatCount = (num: number) => {
        if (stat.value % 1 !== 0) {
            return num.toFixed(1); // One decimal if original has one
        }
        return Math.floor(num).toLocaleString();
    };

    const circleRadius = 40;
    const circleCircumference = 2 * Math.PI * circleRadius;
    // Progress is technically maxed out at 100%, 
    // but for 27000 TPS we'll just show it a full ring.
    const progressPercent = stat.value > 100 ? 100 : stat.value;
    const strokeDashoffset = isVisible
        ? circleCircumference - (progressPercent / 100) * circleCircumference
        : circleCircumference;

    return (
        <div
            ref={ref as React.RefObject<HTMLDivElement>}
            className={`${styles.statCard} clip-angled ${isVisible ? styles.cardVisible : ''}`}
            style={{ '--stat-color': stat.color, transitionDelay: `${index * 100}ms` } as React.CSSProperties}
        >
            <div className={styles.iconWrapper}>{stat.icon}</div>

            <div className={styles.ringWrapper}>
                <svg width="100" height="100" className={styles.svgRing}>
                    <circle
                        cx="50" cy="50" r="40"
                        className={styles.bgRing}
                    />
                    <circle
                        cx="50" cy="50" r="40"
                        className={styles.progressRing}
                        style={{
                            strokeDasharray: circleCircumference,
                            strokeDashoffset: strokeDashoffset,
                            transition: 'stroke-dashoffset 2s ease-out 0.2s'
                        }}
                    />
                </svg>
                <div className={`${styles.countWrapper} orbitron`}>
                    <span className={styles.number}>{formatCount(count)}</span>
                    <span className={styles.suffix}>{stat.suffix}</span>
                </div>
            </div>

            <div className={`${styles.label} jetbrains-mono`}>{stat.label}</div>
        </div>
    );
};

export default function Stats() {
    const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });

    return (
        <section id="stats" className={styles.statsSection}>
            <div className={styles.scouterBg}></div>
            <div className={`section-container ${styles.statsContainer}`}>

                <h2
                    ref={ref as React.RefObject<HTMLHeadingElement>}
                    className={`${styles.sectionTitle} orbitron ${isVisible ? styles.visible : ''}`}
                >
                    <span className={styles.bracket}>&lt;</span> Power Level <span className={styles.slash}>/</span><span className={styles.bracket}>&gt;</span>
                </h2>

                <div className="kanji-watermark">能力</div>

                <div className={styles.statsGrid}>
                    {statsData.slice(0, 4).map((stat, i) => (
                        <StatCard key={stat.label} stat={stat} index={i} />
                    ))}
                    <div className={styles.statsRowBottom}>
                        {statsData.slice(4).map((stat, i) => (
                            <StatCard key={stat.label} stat={stat} index={i + 4} />
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
