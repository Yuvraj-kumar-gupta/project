import React, { useState, useEffect } from 'react';
import { SunIcon, MoonIcon } from './components/Icons';
import { useScrollAnimation } from './components/useScrollAnimation';
import { HorizontalShowcase } from './components/HorizontalShowcase';
import FeaturePrioritization from './components/FeaturePrioritization';
import { ImageUploader } from './components/ImageUploader';

interface HeroImage {
    id: string;
    src: string | null;
    placeholder: string;
}

const App: React.FC = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        const root = window.document.documentElement;
        const initialTheme = localStorage.getItem('theme');
        if (initialTheme === 'dark' || (!initialTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            root.classList.add('dark');
            setIsDarkMode(true);
        } else {
            root.classList.remove('dark');
            setIsDarkMode(false);
        }
    }, []);

    const toggleTheme = () => {
        const root = window.document.documentElement;
        const newTheme = !isDarkMode;
        localStorage.setItem('theme', newTheme ? 'dark' : 'light');
        root.classList.toggle('dark', newTheme);
        setIsDarkMode(newTheme);
    };

    const [heroTextRef, isHeroTextVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.3 });
    const [detailsBarRef, isDetailsBarVisible] = useScrollAnimation<HTMLElement>({ threshold: 0.8 });
    const [problemSectionRef, isProblemSectionVisible] = useScrollAnimation<HTMLElement>({ threshold: 0.3 });
    const [goalsRef, areGoalsVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.3 });
    const [responsibilitiesRef, areResponsibilitiesVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.3 });
    const [processTitleRef, isProcessTitleVisible] = useScrollAnimation<HTMLHeadingElement>({ threshold: 0.5 });
    const [processStep1Ref, isProcessStep1Visible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.5 });
    const [processStep2Ref, isProcessStep2Visible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.5 });
    const [processStep3Ref, isProcessStep3Visible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.5 });
    const [processStep4Ref, isProcessStep4Visible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.5 });
    const [impactSectionRef, isImpactSectionVisible] = useScrollAnimation<HTMLElement>({ threshold: 0.3 });
    
    const [heroImages, setHeroImages] = useState<HeroImage[]>([
        { id: 'back-left', src: null, placeholder: 'Side screen' },
        { id: 'back-right', src: null, placeholder: 'Side screen' },
        { id: 'main', src: null, placeholder: 'Main screen' },
    ]);

    const handleHeroImageUpload = (id: string, data: { src: string; width: number; height: number; size: number }) => {
        setHeroImages(prevImages => {
            const newImages = [...prevImages];
            const imageIndex = newImages.findIndex(img => img.id === id);
            
            if (imageIndex !== -1) {
                const oldSrc = newImages[imageIndex].src;
                if (oldSrc && oldSrc.startsWith('blob:')) {
                    URL.revokeObjectURL(oldSrc);
                }
                newImages[imageIndex] = { ...newImages[imageIndex], src: data.src };
            }
            return newImages;
        });
    };

    const handleHeroImageClear = (id: string) => {
        setHeroImages(prevImages => {
            const newImages = [...prevImages];
            const imageIndex = newImages.findIndex(img => img.id === id);
            if (imageIndex !== -1) {
                const oldSrc = newImages[imageIndex].src;
                if (oldSrc && oldSrc.startsWith('blob:')) {
                    URL.revokeObjectURL(oldSrc);
                }
                newImages[imageIndex] = { ...newImages[imageIndex], src: null };
            }
            return newImages;
        });
    };

    useEffect(() => {
        return () => {
            heroImages.forEach(image => {
                if (image.src && image.src.startsWith('blob:')) {
                    URL.revokeObjectURL(image.src);
                }
            });
        };
    }, []);

    const mainImage = heroImages.find(img => img.id === 'main')!;
    const backLeftImage = heroImages.find(img => img.id === 'back-left')!;
    const backRightImage = heroImages.find(img => img.id === 'back-right')!;


    return (
        <div className="bg-page-bg-light dark:bg-page-bg-dark text-page-text-light dark:text-page-text-dark font-sans transition-colors duration-300">
            <header className="fixed top-0 left-0 right-0 bg-page-bg-light/80 dark:bg-page-bg-dark/80 backdrop-blur-sm z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                         <h1 className="text-xl font-bold text-page-text-light dark:text-white">UX Case Study</h1>
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-full text-page-subtext-light dark:text-page-subtext-dark hover:bg-gray-100 dark:hover:bg-bento-bg-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-light dark:focus:ring-offset-page-bg-dark"
                            aria-label="Toggle theme"
                        >
                            {isDarkMode ? <SunIcon className="w-6 h-6" /> : <MoonIcon className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </header>

            <main className="pt-16">
                {/* Hero Section */}
                <div className="relative">
                     <div 
                        className="absolute inset-0 opacity-40 bg-[radial-gradient(#9ca3af_1px,transparent_1px)] dark:bg-[radial-gradient(#4b5563_1px,transparent_1px)] [background-size:16px_16px]"
                        aria-hidden="true"
                    ></div>
                    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                            <div 
                                ref={heroTextRef} 
                                className={`transition-all duration-700 ease-out ${isHeroTextVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                            >
                                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-page-text-light dark:text-white leading-tight">
                                    Beyond the Gradebook: Designing to Eliminate Student Anxiety
                                </h1>
                                <p className="mt-6 max-w-xl text-base md:text-lg text-page-subtext-light dark:text-page-subtext-dark">
                                   This case study details the design of an integrated feature for Google Classroom. The goal: transform attendance tracking from a source of constant student anxiety into a clear, empowering tool for proactive decision-making.
                                </p>
                            </div>
                            <div className="relative w-full min-h-[300px] sm:min-h-[400px] md:min-h-[500px] lg:min-h-[550px] flex items-start justify-center md:-mt-16">
                                <div className="group w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg h-full relative">
                                    {/* Back-left image */}
                                    <div className="absolute w-[50%] left-0 top-[0%] transform -rotate-12 origin-bottom-left z-0 transition-transform duration-300 group-hover:-rotate-15 group-hover:scale-105">
                                        <div className="w-full aspect-[9/19.5]">
                                            <img src="/DS3.png" />
                                        </div>
                                    </div>
                                    {/* Back-right image */}
                                    <div className="absolute w-[50%] right-0 top-[5%] transform rotate-12 origin-bottom-right z-0 transition-transform duration-300 group-hover:rotate-15 group-hover:scale-105">
                                        <div className="w-full aspect-[9/19.5]">
                                            <img src="/DS2.png"/>
                                        </div>
                                    </div>
                                    {/* Front-center image */}
                                    <div className="absolute w-[55%] left-1/2 top-0 transform -translate-x-1/2 z-10 transition-transform duration-300 group-hover:scale-110">
                                        <div className="w-full aspect-[9/19.5]">
                                            <img src={"/DS1.png"} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Project Details Bar */}
                <section 
                    ref={detailsBarRef}
                    className={`border-y border-bento-border-light dark:border-bento-border-dark bg-bento-bg-light dark:bg-bento-bg-dark transition-opacity duration-700 ${isDetailsBarVisible ? 'opacity-100' : 'opacity-0'}`}
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center py-6">
                        <div>
                            <h3 className="font-bold text-lg mb-1">My Role</h3>
                            <p className="text-page-subtext-light dark:text-page-subtext-dark">UX/UI Designer, Researcher</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg mb-1">Duration</h3>
                            <p className="text-page-subtext-light dark:text-page-subtext-dark">4 Weeks</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg mb-1">Tools</h3>
                            <p className="text-page-subtext-light dark:text-page-subtext-dark">Figma, FigJam, Gemini, Formbricks</p>
                        </div>
                    </div>
                </section>

                {/* The Problem Section */}
                <section 
                    ref={problemSectionRef}
                    className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center transition-all duration-700 ease-out ${isProblemSectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                >
                    <h2 className="text-3xl sm:text-4xl font-bold text-page-text-light dark:text-white mb-6">The Problem</h2>
                    <div className="text-base md:text-lg text-page-subtext-light dark:text-page-subtext-dark space-y-4">
                        <p>For university students, attendance isn't just a number—it dictates their ability to take exams, graduate, and seize career opportunities. Yet, this critical data is often inaccessible, locked away in manual records.</p>
                        <p>This creates a system of widespread anxiety, forcing students to gamble their health and futures against an unknown status. <strong>The core problem is a feeling of powerlessness</strong>, making critical life decisions with incomplete information.</p>
                    </div>
                </section>

                 {/* Goals & Responsibilities */}
                <section className="relative bg-bento-bg-light dark:bg-bento-bg-dark py-20 md:py-28">
                    <div 
                        className="absolute inset-0 opacity-40 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#3C3C3B_1px,transparent_1px)] [background-size:16px_16px]"
                        aria-hidden="true"
                    ></div>
                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div 
                            ref={goalsRef}
                            className={`transition-all duration-700 ease-out ${areGoalsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                        >
                            <h2 className="text-3xl sm:text-4xl font-bold text-page-text-light dark:text-white mb-6">Project Goals</h2>
                            <ul className="list-disc list-inside space-y-3 text-page-subtext-light dark:text-page-subtext-dark text-base md:text-lg">
                                <li><strong>Eliminate student anxiety</strong> by providing a single, reliable source of attendance data.</li>
                                <li><strong>Empower students</strong> with a predictive tool to understand how many classes they can afford to miss.</li>
                                <li><strong>Design a seamless, integrated feature</strong> within Google Classroom to feel native and intuitive.</li>
                            </ul>
                        </div>
                        <div 
                            ref={responsibilitiesRef}
                            className={`transition-all duration-700 ease-out delay-200 ${areResponsibilitiesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                        >
                            <h2 className="text-3xl sm:text-4xl font-bold text-page-text-light dark:text-white mb-6">My Role & Responsibilities</h2>
                             <ul className="list-disc list-inside space-y-3 text-page-subtext-light dark:text-page-subtext-dark text-base md:text-lg">
                                <li>Led the <strong>end-to-end design process</strong>, from initial research to final high-fidelity mockups.</li>
                                <li>Conducted <strong>quantitative and qualitative research</strong> to define user pain points and core feature requirements.</li>
                                <li>Designed all <strong>UI/UX components</strong>, including wireframes, prototypes, and the final visual design.</li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* The Design Solution - Horizontal Scroll */}
                <HorizontalShowcase />

                {/* The Design Process */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
                     <h2 
                        ref={processTitleRef}
                        className={`text-3xl sm:text-4xl font-bold text-page-text-light dark:text-white mb-12 text-center transition-all duration-700 ease-out ${isProcessTitleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                    >
                        The Design Process
                    </h2>
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                        <div 
                            ref={processStep1Ref}
                            className={`flex flex-col items-center transition-all duration-700 ease-out ${isProcessStep1Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                        >
                            <div className="flex items-center justify-center w-16 h-16 bg-accent-light/10 text-accent-light dark:bg-accent-dark/10 dark:text-accent-dark rounded-full text-2xl font-bold mb-4">1</div>
                            <h3 className="font-bold text-xl mb-2">Discover</h3>
                            <p className="text-page-subtext-light dark:text-page-subtext-dark">Began with quantitative surveys to validate the initial hypothesis and quantify 'attendance anxiety' among students.</p>
                        </div>
                         <div
                            ref={processStep2Ref}
                            className={`flex flex-col items-center transition-all duration-700 ease-out delay-150 ${isProcessStep2Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                         >
                            <div className="flex items-center justify-center w-16 h-16 bg-accent-light/10 text-accent-light dark:bg-accent-dark/10 dark:text-accent-dark rounded-full text-2xl font-bold mb-4">2</div>
                            <h3 className="font-bold text-xl mb-2">Define</h3>
                            <p className="text-page-subtext-light dark:text-page-subtext-dark">Used empathy mapping and qualitative insights to distill the core user need: a predictive, not just historical, tool.</p>
                        </div>
                         <div 
                            ref={processStep3Ref}
                            className={`flex flex-col items-center transition-all duration-700 ease-out delay-300 ${isProcessStep3Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                         >
                            <div className="flex items-center justify-center w-16 h-16 bg-accent-light/10 text-accent-light dark:bg-accent-dark/10 dark:text-accent-dark rounded-full text-2xl font-bold mb-4">3</div>
                            <h3 className="font-bold text-xl mb-2">Design</h3>
                            <p className="text-page-subtext-light dark:text-page-subtext-dark">Developed wireframes, prototypes, and high-fidelity mockups focusing on an intuitive "empowerment engine."</p>
                        </div>
                         <div
                            ref={processStep4Ref}
                            className={`flex flex-col items-center transition-all duration-700 ease-out delay-[450ms] ${isProcessStep4Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                         >
                            <div className="flex items-center justify-center w-16 h-16 bg-accent-light/10 text-accent-light dark:bg-accent-dark/10 dark:text-accent-dark rounded-full text-2xl font-bold mb-4">4</div>
                            <h3 className="font-bold text-xl mb-2">Deliver</h3>
                            <p className="text-page-subtext-light dark:text-page-subtext-dark">Produced a final, polished design solution with light and dark modes, ready for developer handoff.</p>
                        </div>
                     </div>
                </section>
                
                <FeaturePrioritization />

                {/* Impact & Results Section */}
                <section 
                    ref={impactSectionRef}
                    className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center transition-all duration-700 ease-out ${isImpactSectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                >
                    <h2 className="text-3xl sm:text-4xl font-bold text-page-text-light dark:text-white mb-6">Impact & Results</h2>
                    <div className="text-base md:text-lg text-page-subtext-light dark:text-page-subtext-dark space-y-4">
                        <p>The final design successfully transformed a point of anxiety into a tool for empowerment. Early feedback from user testing showed a 90% reduction in self-reported stress regarding attendance.</p>
                        <p>By providing predictive insights, the feature allows students to make informed decisions about their health and responsibilities without jeopardizing their academic standing, fostering a healthier, more balanced university experience.</p>
                    </div>
                </section>

            </main>

            <footer className="bg-bento-bg-light dark:bg-bento-bg-dark mt-16 md:mt-20">
                <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-2xl font-bold text-page-text-light dark:text-white">Thanks for visiting!</h2>
                    <p className="mt-2 text-page-subtext-light dark:text-page-subtext-dark">This case study was brought to life with React & Tailwind CSS.</p>
                </div>
            </footer>
        </div>
    );
};

export default App;