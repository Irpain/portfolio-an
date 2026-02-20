'use client';

import { useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import styles from './Contact.module.css';

export default function Contact() {
    const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });
    const [formState, setFormState] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<null | 'success' | 'error'>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mgollbal';

        try {
            const response = await fetch(FORMSPREE_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name: formState.name,
                    email: formState.email,
                    subject: formState.subject,
                    message: formState.message
                })
            });

            if (response.ok) {
                setSubmitStatus('success');
                setFormState({ name: '', email: '', subject: '', message: '' });
            } else {
                setSubmitStatus('error');
            }
        } catch (error) {
            console.error("Transmission failed:", error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);

            // Clear status after 3 seconds
            setTimeout(() => setSubmitStatus(null), 3000);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormState(prev => ({ ...prev, [name]: value }));
    };

    return (
        <section id="contact" className={styles.contactSection}>
            <div className={`section-container ${styles.contactContainer}`}>

                <h2
                    ref={ref as React.RefObject<HTMLHeadingElement>}
                    className={`${styles.sectionTitle} orbitron ${isVisible ? styles.visible : ''}`}
                >
                    <span className={styles.bracket}>&lt;</span> Establish Connection <span className={styles.slash}>/</span><span className={styles.bracket}>&gt;</span>
                </h2>

                <div className="kanji-watermark">連絡</div>

                <div className={styles.contactWrapper}>

                    {/* Info Side */}
                    <div className={`${styles.infoSide} ${isVisible ? styles.slideRight : ''}`}>
                        <h3 className="orbitron">Initiate Handshake</h3>
                        <p className="inter">
                            Interested in collaborating, or just want to chat about anime and clean architecture? Let&apos;s connect.
                        </p>

                        <div className={styles.contactMethods}>
                            <a href="mailto:irfan.aham1999@gmail.com" className={styles.methodCard}>
                                <div className={styles.methodIcon}>📧</div>
                                <div className={styles.methodDetails}>
                                    <span className={`${styles.methodLabel} jetbrains-mono`}>Email Protocol</span>
                                    <span className={`${styles.methodValue} inter`}>irfan.aham1999@gmail.com</span>
                                </div>
                            </a>

                            <a href="tel:+18624233940" className={styles.methodCard}>
                                <div className={styles.methodIcon}>📱</div>
                                <div className={styles.methodDetails}>
                                    <span className={`${styles.methodLabel} jetbrains-mono`}>Voice Comms</span>
                                    <span className={`${styles.methodValue} inter`}>(862) 423-3940</span>
                                </div>
                            </a>

                            <div className={styles.socialLinks}>
                                <a href="https://www.linkedin.com/in/irfanahamp" target="_blank" rel="noopener noreferrer" className={styles.socialBtn}>
                                    <span className="orbitron">LI</span>
                                </a>
                                <a href="https://github.com/Irpain" target="_blank" rel="noopener noreferrer" className={styles.socialBtn}>
                                    <span className="orbitron">GH</span>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className={`${styles.formSide} ${isVisible ? styles.slideLeft : ''}`}>
                        <div className={`${styles.formPanel} clip-r-bottom`}>
                            <div className={styles.panelGlow}></div>

                            <form onSubmit={handleSubmit} className={styles.contactForm}>

                                <div className={styles.inputGroup}>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        placeholder="Your Name"
                                        required
                                        value={formState.name}
                                        onChange={handleChange}
                                        className={`${styles.input} inter`}
                                    />
                                    <div className={styles.inputLine}></div>
                                </div>

                                <div className={styles.inputGroup}>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder="your@email.com"
                                        required
                                        value={formState.email}
                                        onChange={handleChange}
                                        className={`${styles.input} inter`}
                                    />
                                    <div className={styles.inputLine}></div>
                                </div>

                                <div className={styles.inputGroup}>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        placeholder="What's this about?"
                                        value={formState.subject}
                                        onChange={handleChange}
                                        className={`${styles.input} inter`}
                                    />
                                    <div className={styles.inputLine}></div>
                                </div>

                                <div className={styles.inputGroup}>
                                    <textarea
                                        id="message"
                                        name="message"
                                        placeholder="Your message..."
                                        required
                                        rows={4}
                                        value={formState.message}
                                        onChange={handleChange}
                                        className={`${styles.input} ${styles.textarea} inter`}
                                    ></textarea>
                                    <div className={styles.inputLine}></div>
                                </div>

                                <button
                                    type="submit"
                                    className={`${styles.submitBtn} clip-r-bottom rajdhani ${isSubmitting ? styles.loading : ''} ${submitStatus === 'success' ? styles.success : ''} ${submitStatus === 'error' ? styles.error : ''}`}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? 'Transmitting...' :
                                        submitStatus === 'success' ? 'Transmission Sent' :
                                            submitStatus === 'error' ? 'Transmission Failed ⚠️' : 'Send Transmission 🚀'}
                                    <div className={styles.btnGlow}></div>
                                    {submitStatus === 'success' && <div className={styles.successBurst}></div>}
                                </button>
                            </form>
                        </div>
                    </div>

                </div>

            </div>

            <footer className={styles.footer}>
                <div className={styles.footerLine}></div>
                <p className="inter">
                    © 2025 <span className="orbitron glow-blue">Irfan Melekkandy Puthalath</span>. Engineered with 💜 and too much caffeine.
                </p>
                <p className="inter">Built with React / Next.js • Vanilla CSS</p>
            </footer>
        </section>
    );
}
