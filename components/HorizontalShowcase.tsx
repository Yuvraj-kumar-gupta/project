import React, { useState, useRef, useLayoutEffect, useEffect } from 'react';
import { ImageUploader } from './ImageUploader';

interface ShowcaseItem {
    id: number;
    placeholder: string;
    src: string | null;
    width: number;
    height: number;
}

const initialItemsData: Omit<ShowcaseItem, 'width' | 'height'>[] = [
    { id: 1, placeholder: 'Upload primary view', src: "/DS1.png" },
    { id: 2, placeholder: 'Upload secondary view', src: "/DS2.png" },
    { id: 3, placeholder: 'Upload detail screen', src: "/DS3.png" },
    { id: 4, placeholder: 'Upload another detail', src: "/DS4.png" },
    { id: 5, placeholder: 'Upload final component', src: "/DS5.png" },
];

export const HorizontalShowcase: React.FC = () => {
    const showcaseRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const [containerHeight, setContainerHeight] = useState('100vh');
    const [items, setItems] = useState<ShowcaseItem[]>(() => 
        initialItemsData.map(item => ({...item, width: 100, height: 100 }))
    );
    
    // Refs for smooth scrolling animation
    const targetX = useRef(0);
    const currentX = useRef(0);
    const hasScrolled = useRef(false);


    useLayoutEffect(() => {
        const calculateContainerHeight = () => {
            const track = trackRef.current;
            if (track) {
                // Defer calculation slightly to allow images to affect scrollWidth
                setTimeout(() => {
                    if (track) {
                        const trackWidth = track.scrollWidth;
                        const horizontalScrollDistance = trackWidth - window.innerWidth;
                        if (horizontalScrollDistance > 0) {
                            setContainerHeight(`${horizontalScrollDistance + window.innerHeight}px`);
                        } else {
                            setContainerHeight('100vh');
                        }
                    }
                }, 100);
            }
        };

        calculateContainerHeight();
        window.addEventListener('resize', calculateContainerHeight);
        return () => window.removeEventListener('resize', calculateContainerHeight);
    }, [items]);

    useLayoutEffect(() => {
        const DAMPING_FACTOR = 0.1;
        const PRECISION = 0.05;

        const track = trackRef.current;
        if (!track) return;
        
        let animationFrameId: number | null = null;

        const animate = () => {
            const delta = targetX.current - currentX.current;
            
            if (Math.abs(delta) < PRECISION) {
                if (currentX.current !== targetX.current) {
                  currentX.current = targetX.current;
                  track.style.transform = `translateX(${currentX.current}px)`;
                }
                if (animationFrameId) {
                    cancelAnimationFrame(animationFrameId);
                    animationFrameId = null;
                }
                return;
            }

            currentX.current += delta * DAMPING_FACTOR;
            track.style.transform = `translateX(${currentX.current}px)`;
            animationFrameId = requestAnimationFrame(animate);
        };

        const handleScroll = () => {
            const component = showcaseRef.current;
            if (!component) return;

            const { top, height } = component.getBoundingClientRect();
            const scrollableHeight = height - window.innerHeight;

            if (scrollableHeight <= 0) {
                targetX.current = 0;
            } else {
                const clampedTop = Math.max(-scrollableHeight, Math.min(0, top));
                const scrollProgress = -clampedTop / scrollableHeight;
                const trackWidth = track.scrollWidth;
                const horizontalScrollDistance = trackWidth - window.innerWidth;
                targetX.current = -scrollProgress * horizontalScrollDistance;
            }
            
            if (!hasScrolled.current) {
                currentX.current = targetX.current;
                track.style.transform = `translateX(${currentX.current}px)`;
                hasScrolled.current = true;
            }

            if (!animationFrameId) {
                animationFrameId = requestAnimationFrame(animate);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
            }
        };
    }, [containerHeight]);

    const handleImageUpload = (id: number, data: { src: string; width: number; height: number; size: number }) => {
        setItems(prevItems => {
            const newItems = [...prevItems];
            const itemIndex = newItems.findIndex(item => item.id === id);
            
            if (itemIndex !== -1) {
                const oldSrc = newItems[itemIndex].src;
                if (oldSrc && oldSrc.startsWith('blob:')) {
                    URL.revokeObjectURL(oldSrc);
                }
                newItems[itemIndex] = { ...newItems[itemIndex], ...data };
            }
            return newItems;
        });
    };

    const handleImageClear = (id: number) => {
        setItems(prevItems => {
            const newItems = [...prevItems];
            const itemIndex = newItems.findIndex(item => item.id === id);
            if (itemIndex !== -1) {
                const oldSrc = newItems[itemIndex].src;
                if (oldSrc && oldSrc.startsWith('blob:')) {
                    URL.revokeObjectURL(oldSrc);
                }
                const initial = initialItemsData.find(i => i.id === id);
                if (initial) {
                    newItems[itemIndex] = { ...initial, width: 0, height: 0 };
                }
            }
            return newItems;
        });
    };
    
    useEffect(() => {
        return () => {
            items.forEach(item => {
                if (item.src && item.src.startsWith('blob:')) {
                    URL.revokeObjectURL(item.src);
                }
            });
        };
    }, []);

    return (
        <section className="relative bg-bento-bg-light dark:bg-bento-bg-dark">
            <div 
                className="absolute inset-0 opacity-40 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#3C3C3B_1px,transparent_1px)] [background-size:16px_16px]"
                aria-hidden="true"
            ></div>
            <div ref={showcaseRef} style={{ height: containerHeight }} className="relative w-full">
                <div className="sticky top-0 h-screen w-full overflow-hidden">
                    <div 
                        ref={trackRef} 
                        className="absolute top-0 h-full flex items-center gap-8 px-[max(2rem,calc((100vw-1280px)/2))]"
                    >
                        {/* Panel 1: Title and Intro */}
                        <div className="h-full flex flex-col justify-center flex-shrink-0 w-[80vw] sm:w-[70vw] md:w-auto md:max-w-2xl lg:max-w-3xl pr-8 md:pr-16">
                            <h2 className="text-3xl sm:text-4xl font-bold text-page-text-light dark:text-white mb-6">
                                The Design Solution
                            </h2>
                            <p className="text-base md:text-lg text-page-subtext-light dark:text-page-subtext-dark">
                                Scroll to explore the key screens. The solution is an integrated feature providing students with a clear, predictive attendance tracker, turning anxiety into empowerment.
                            </p>
                        </div>

                        {/* Panels 2-6: Image Uploaders */}
                        {items.map((item) => (
                            <div
                                key={item.id}
                                className={`w-[280px] sm:w-[320px] flex-shrink-0 rounded-2xl transition-all duration-300 ${
                                    item.src ? 'max-h-[500px]' : 'h-[60vh] max-h-[500px]'
                                }`}
                            >
                                <ImageUploader
                                    placeholderText={item.placeholder}
                                    imageSrc={item.src}
                                    onImageUpload={(data) => handleImageUpload(item.id, data)}
                                    onClear={() => handleImageClear(item.id)}
                                    className={`w-full shadow-2xl ${item.src ? '' : 'h-full'}`}
                                    adaptiveHeight={true}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};