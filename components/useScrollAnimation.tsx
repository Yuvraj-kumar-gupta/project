import { useState, useEffect, useRef, RefObject } from 'react';

interface ObserverOptions {
    threshold?: number;
    triggerOnce?: boolean;
}

export function useScrollAnimation<T extends HTMLElement>(options?: ObserverOptions): [RefObject<T>, boolean] {
    const elementRef = useRef<T>(null);
    const [isVisible, setIsVisible] = useState(false);

    const defaultOptions = {
        threshold: 0.1,
        triggerOnce: true,
        ...options
    };

    useEffect(() => {
        const node = elementRef.current; 

        if (!node) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    if (defaultOptions.triggerOnce) {
                        observer.unobserve(node);
                    }
                }
            },
            {
                threshold: defaultOptions.threshold,
            }
        );

        observer.observe(node);

        return () => {
            observer.unobserve(node);
        };
    }, [defaultOptions.triggerOnce, defaultOptions.threshold]); 

    return [elementRef, isVisible];
}
