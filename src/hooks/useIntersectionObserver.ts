'use client';

import { useEffect, useState, useRef } from 'react';

interface IntersectionObserverOptions {
    threshold?: number | number[];
    rootMargin?: string;
    root?: Element | null;
}

export function useIntersectionObserver(options: IntersectionObserverOptions = { threshold: 0.2 }) {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.unobserve(el); // Only trigger once
            }
        }, options);

        observer.observe(el);

        return () => {
            observer.unobserve(el);
        };
    }, [options.threshold, options.rootMargin, options.root]);

    return { ref, isVisible };
}
