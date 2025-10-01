import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useScrollAnimation } from './useScrollAnimation';
import { 
    CheckIcon, ArrowTopRightOnSquareIcon, ArrowsPointingOutIcon, XCircleIcon, EyeIcon, ArrowPathIcon, PlusIcon, MinusIcon, 
    ArrowUpIcon, ArrowDownIcon, ArrowLeftIcon, ArrowRightIcon, UserCircleIcon, AcademicCapIcon, ChatBubbleLeftRightIcon,
    CheckCircleIcon, ExclamationTriangleIcon, CloudIcon, CubeTransparentIcon, SquaresPlusIcon
} from './Icons';

// --- DataCard Patterns ---
const OrangePattern = () => (
    <svg width="100%" height="100%" className="absolute inset-0 h-full w-full opacity-20 dark:opacity-10">
      <defs>
        <pattern id="orangeGrid" width="32" height="32" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="2" className="fill-accent-light dark:fill-accent-dark" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#orangeGrid)" />
    </svg>
);
const BluePattern = () => (
    <svg width="100%" height="100%" className="absolute inset-0 h-full w-full opacity-20 dark:opacity-10">
      <defs>
        <pattern id="blueGrid" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="20" cy="20" r="8" className="stroke-accent-light dark:stroke-accent-dark" strokeWidth="2" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#blueGrid)" />
    </svg>
);
const GreenPattern = () => (
    <svg width="100%" height="100%" className="absolute inset-0 h-full w-full opacity-20 dark:opacity-10">
      <defs>
        <pattern id="greenGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <rect x="2" y="2" width="6" height="6" className="fill-accent-light dark:fill-accent-dark" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#greenGrid)" />
    </svg>
);
const patterns = { orange: <OrangePattern />, blue: <BluePattern />, green: <GreenPattern /> };

// Fix: Moved DataCardData interface and created DataCardProps to properly type the DataCard component.
interface DataCardData {
  id: string;
  title: string;
  pattern: 'orange' | 'blue' | 'green';
  src: string | null;
  position: { x: number; y: number };
  zoom: number;
  isAdjusting: boolean;
  placeholder: string;
}

interface DataCardProps {
    card: DataCardData;
    onImageUpload: (id: string, file: File) => void;
    onImageClear: (id: string) => void;
    onPreview: (src: string) => void;
    onPositionSet: (id: string, newPos: { x: number, y: number }) => void;
    onToggleAdjust: (id: string) => void;
    onZoomChange: (id: string, newZoom: number) => void;
    onArrowMove: (id: string, direction: 'up' | 'down' | 'left' | 'right') => void;
}

// --- DataCard Component ---
const DataCard: React.FC<DataCardProps> = ({ card, onImageUpload, onImageClear, onPreview, onPositionSet, onToggleAdjust, onZoomChange, onArrowMove }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const dragStartRef = useRef<{ startX: number; startY: number; imageStartX: number; imageStartY: number } | null>(null);


    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            onImageUpload(card.id, file);
        }
    };
    
    const openFileDialog = () => fileInputRef.current?.click();

    const handleMouseDown = (e: React.MouseEvent) => {
        if (!card.isAdjusting) return;
        e.preventDefault();
        setIsDragging(true);
        dragStartRef.current = {
            startX: e.clientX,
            startY: e.clientY,
            imageStartX: card.position.x,
            imageStartY: card.position.y,
        };
    };

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!isDragging || !dragStartRef.current || !imageRef.current) return;
            
            const rect = imageRef.current.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) return;

            const dx = e.clientX - dragStartRef.current.startX;
            const dy = e.clientY - dragStartRef.current.startY;

            const dxPercent = (dx / rect.width / card.zoom) * 100;
            const dyPercent = (dy / rect.height / card.zoom) * 100;

            const newX = dragStartRef.current.imageStartX - dxPercent;
            const newY = dragStartRef.current.imageStartY - dyPercent;

            onPositionSet(card.id, { x: newX, y: newY });
        };

        const handleMouseUp = () => {
            setIsDragging(false);
            dragStartRef.current = null;
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, card.id, card.zoom, onPositionSet]);

    return (
        <div className="relative group w-full bg-page-bg-light dark:bg-page-bg-dark rounded-xl shadow-lg dark:shadow-2xl dark:shadow-black/20 overflow-hidden transition-all duration-300 transform hover:-translate-y-1">
            <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
            
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-inner-card-bg-light dark:bg-inner-card-bg-dark">
                {card.src ? (
                    <>
                        <img
                            ref={imageRef}
                            src={card.src}
                            alt={card.title}
                            className={`w-full h-full object-cover transition-transform duration-200 select-none ${card.isAdjusting ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : ''}`}
                            style={{ 
                                objectPosition: `${card.position.x}% ${card.position.y}%`,
                                transform: `scale(${card.zoom})`,
                            }}
                            onMouseDown={handleMouseDown}
                        />
                        {/*<div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-2">
                             <div className="flex items-center gap-2">
                                <button onClick={() => onToggleAdjust(card.id)} title={card.isAdjusting ? "Done" : "Adjust Position"} className="p-2 text-white bg-gray-900/70 hover:bg-black/70 rounded-full transition-colors backdrop-blur-sm">
                                    {card.isAdjusting ? <CheckIcon className="w-5 h-5" /> : <ArrowsPointingOutIcon className="w-5 h-5" />}
                                </button>
                                <button onClick={openFileDialog} title="Replace Image" className="p-2 text-white bg-gray-900/70 hover:bg-black/70 rounded-full transition-colors backdrop-blur-sm">
                                    <ArrowPathIcon className="w-5 h-5" />
                                </button>
                                <button onClick={() => onImageClear(card.id)} title="Remove Image" className="p-2 text-white bg-gray-900/70 hover:bg-black/70 rounded-full transition-colors backdrop-blur-sm">
                                    <XCircleIcon className="w-5 h-5" />
                                </button>
                             </div>
                        </div>*/}
                         {card.isAdjusting && (
                            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/70 text-white rounded-full backdrop-blur-sm flex items-center gap-3 text-xs w-auto">
                                <button onClick={() => onArrowMove(card.id, 'left')} aria-label="Move left" className="p-1 -m-1 rounded-full"><ArrowLeftIcon className="w-4 h-4" /></button>
                                <button onClick={() => onArrowMove(card.id, 'right')} aria-label="Move right" className="p-1 -m-1 rounded-full"><ArrowRightIcon className="w-4 h-4" /></button>
                                <button onClick={() => onArrowMove(card.id, 'up')} aria-label="Move up" className="p-1 -m-1 rounded-full"><ArrowUpIcon className="w-4 h-4" /></button>
                                <button onClick={() => onArrowMove(card.id, 'down')} aria-label="Move down" className="p-1 -m-1 rounded-full"><ArrowDownIcon className="w-4 h-4" /></button>
                                
                                <div className="w-px h-3 bg-white/30"></div>
                                
                                <button onClick={() => onZoomChange(card.id, card.zoom - 0.1)} aria-label="Zoom out" className="p-1 -m-1 rounded-full"><MinusIcon className="w-4 h-4" /></button>
                                <span className="w-8 text-center" aria-live="polite">{(card.zoom * 100).toFixed(0)}%</span>
                                <button onClick={() => onZoomChange(card.id, card.zoom + 0.1)} aria-label="Zoom in" className="p-1 -m-1 rounded-full"><PlusIcon className="w-4 h-4" /></button>
                            </div>
                        )}
                    </>
                ) : (
                    // <button onClick={openFileDialog} className="w-full h-full flex flex-col items-center justify-center text-center p-4 hover:bg-gray-200/50 dark:hover:bg-gray-700/50 transition-colors">
                    //     {patterns[card.pattern]}
                    //     <div className="relative z-10 flex flex-col items-center">
                    //         <div className="p-3 bg-page-bg-light dark:bg-bento-bg-dark rounded-full mb-2 shadow">
                    //             <PlusIcon className="w-6 h-6 text-page-subtext-light dark:text-page-subtext-dark" />
                    //         </div>
                    //         <p className="text-sm font-semibold text-page-text-light dark:text-page-text-dark">{card.placeholder}</p>
                    //         <p className="text-xs text-page-subtext-light dark:text-page-subtext-dark">Click to upload</p>
                    //     </div>
                    //     <img src="/ra.png" className="object-cover" />
                    // </button>
                    {}
                )}
            </div>
            <div className="p-4 border-t border-bento-border-light dark:border-bento-border-dark">
                <div className="flex justify-between items-center">
                    <div>
                        <h4 className="font-bold text-lg text-page-text-light dark:text-white">{card.title}</h4>
                        <p className="text-xs text-page-subtext-light dark:text-page-subtext-dark">User Research Visual</p>
                    </div>
                    {card.src && (
                        <button 
                            onClick={() => onPreview(card.src!)}
                            className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-accent-light dark:text-accent-dark bg-accent-light/10 dark:bg-accent-dark/10 rounded-md hover:bg-accent-light/20 dark:hover:bg-accent-dark/20 transition-all duration-300"
                        >
                            <EyeIcon className="w-4 h-4" />
                            Preview
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};


// --- Main Section Component ---
const features = [
  { name: 'Buffer Calculator', demand: 70.0, priority: 'Core MVP' },
  { name: 'Current Attendance Percentage', demand: 57.5, priority: 'Core MVP' },
  { name: 'Visual Calendar', demand: 52.5, priority: 'Phase 2' },
  { name: 'Smart Alerts', demand: 50.0, priority: 'Core MVP' },
  { name: 'Peer Comparison', demand: 30.0, priority: 'Nice-to-have' },
];

const mvpFeatures = features.filter(f => f.priority === 'Core MVP');

const FeaturePrioritization: React.FC = () => {
    const [sectionRef, isSectionVisible] = useScrollAnimation<HTMLElement>({ threshold: 0.1 });
    
    const [dataCards, setDataCards] = useState<DataCardData[]>([
        { id: 'data-1', title: 'Data 1', pattern: 'orange', src: "/ra.png", position: { x: 50, y: 0 }, zoom: 1, isAdjusting: false, placeholder: 'Empathy Map', },
        { id: 'data-2', title: 'Data 2', pattern: 'blue', src: "/uf.png", position: { x: 50, y: 0 }, zoom: 1, isAdjusting: false, placeholder: 'User Persona', },
        { id: 'data-3', title: 'Data 3', pattern: 'green', src: "/Google Integrating features.png", position: { x: 50, y: 0 }, zoom: 1, isAdjusting: false, placeholder: 'Survey Results' },
    ]);
    
    const [previewImage, setPreviewImage] = useState<string | null>(null);
    const [isModalVisible, setIsModalVisible] = useState(false);

    const openModal = (src: string) => {
      setPreviewImage(src);
      setIsModalVisible(true);
    };

    const closeModal = () => {
      setIsModalVisible(false);
      setTimeout(() => setPreviewImage(null), 300); // Allow fade-out animation
    };

    const updateCard = (id: string, updates: Partial<DataCardData>) => {
        setDataCards(prev => prev.map(card => card.id === id ? { ...card, ...updates } : card));
    };

    const handleImageUpload = (id: string, file: File) => {
        const card = dataCards.find(c => c.id === id);
        if (card && card.src) {
            URL.revokeObjectURL(card.src);
        }
        const newSrc = URL.createObjectURL(file);
        updateCard(id, { src: newSrc, position: { x: 50, y: 50 }, zoom: 1, isAdjusting: false });
    };

    const handleImageClear = (id: string) => {
        const card = dataCards.find(c => c.id === id);
        if (card && card.src) {
            URL.revokeObjectURL(card.src);
        }
        updateCard(id, { src: null, isAdjusting: false, zoom: 1 });
    };
    
    const handlePositionSet = useCallback((id: string, newPos: { x: number, y: number }) => {
        setDataCards(prevCards => 
            prevCards.map(c => {
                if (c.id === id) {
                    return {
                        ...c,
                        position: {
                            x: Math.max(0, Math.min(100, newPos.x)),
                            y: Math.max(0, Math.min(100, newPos.y)),
                        }
                    };
                }
                return c;
            })
        );
    }, []);

    const handleArrowMove = (id: string, direction: 'up' | 'down' | 'left' | 'right') => {
        const MOVE_STEP = 2.5;
        setDataCards(prevCards => 
            prevCards.map(c => {
                if (c.id === id) {
                    let { x, y } = c.position;
                    switch (direction) {
                        case 'up': y -= MOVE_STEP; break;
                        case 'down': y += MOVE_STEP; break;
                        case 'left': x -= MOVE_STEP; break;
                        case 'right': x += MOVE_STEP; break;
                    }
                    return {
                        ...c,
                        position: {
                            x: Math.max(0, Math.min(100, x)),
                            y: Math.max(0, Math.min(100, y)),
                        }
                    };
                }
                return c;
            })
        );
    };

    const handleZoomChange = (id: string, newZoom: number) => {
        const ZOOM_MIN = 1;
        const ZOOM_MAX = 3;
        setDataCards(prevCards => 
            prevCards.map(c => c.id === id ? { ...c, zoom: Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, newZoom)) } : c)
        );
    };

    const handleToggleAdjust = (id: string) => {
        const card = dataCards.find(c => c.id === id);
        if (card) {
            updateCard(id, { isAdjusting: !card.isAdjusting });
        }
    };

    useEffect(() => {
        return () => {
            dataCards.forEach(card => {
                if (card.src) URL.revokeObjectURL(card.src);
            });
        };
    }, []);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') closeModal();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
        <section 
            ref={sectionRef}
            className={`relative bg-bento-bg-light dark:bg-bento-bg-dark py-20 md:py-28 transition-all duration-700 ease-out ${isSectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
            <div 
                className="absolute inset-0 opacity-40 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#3C3C3B_1px,transparent_1px)] [background-size:16px_16px]"
                aria-hidden="true"
            ></div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* --- Understanding the User Section --- */}
                <div className="text-center">
                    <h3 className="text-3xl font-bold text-page-text-light dark:text-white">
                        Understanding the User
                    </h3>
                    <p className="mt-4 max-w-3xl mx-auto text-page-subtext-light dark:text-page-subtext-dark">
                        The design process began with deep empathy for the student experience. Through surveys and interviews, we developed a clear picture of our target user and their core challenges.
                    </p>
                </div>

                <div className="mt-12 grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
                    {/* Persona Card */}
                    <div className="lg:col-span-2 bg-page-bg-light dark:bg-page-bg-dark rounded-2xl p-6 sm:p-8 shadow-lg dark:shadow-2xl dark:shadow-black/20">
                         <div className="flex items-center space-x-4">
                            <UserCircleIcon className="w-16 h-16 text-page-subtext-light dark:text-page-subtext-dark opacity-50"/>
                            <div>
                                <h4 className="text-2xl font-bold text-page-text-light dark:text-white">Atul Nara</h4>
                                <div className="flex items-center space-x-2 text-sm text-page-subtext-light dark:text-page-subtext-dark">
                                    <AcademicCapIcon className="w-4 h-4" />
                                    <span>20, Computer Science Major</span>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 p-4 bg-inner-card-bg-light dark:bg-inner-card-bg-dark rounded-lg relative">
                            <ChatBubbleLeftRightIcon className="w-5 h-5 absolute -top-2 -left-2 text-page-subtext-light dark:text-page-subtext-dark opacity-30" />
                            <p className="text-page-subtext-light dark:text-page-subtext-dark italic">
                                "I'm constantly worried I'll miss one too many classes, but I have no idea where I actually stand. It feels like I'm gambling with my future."
                            </p>
                        </div>
                        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <h5 className="flex items-center font-bold text-lg text-page-text-light dark:text-white mb-3">
                                    <CheckCircleIcon className="w-6 h-6 text-green-500 mr-2"/>
                                    Goals
                                </h5>
                                <ul className="space-y-2 text-sm text-page-subtext-light dark:text-page-subtext-dark list-disc list-inside">
                                    <li>Clarity on current attendance status.</li>
                                    <li>Ability to plan for unavoidable absences.</li>
                                    <li>A single, trustworthy source of information.</li>
                                    <li>Reduce background anxiety about academics.</li>
                                </ul>
                            </div>
                            <div>
                                <h5 className="flex items-center font-bold text-lg text-page-text-light dark:text-white mb-3">
                                    <ExclamationTriangleIcon className="w-6 h-6 text-yellow-500 mr-2"/>
                                    Frustrations
                                </h5>
                                <ul className="space-y-2 text-sm text-page-subtext-light dark:text-page-subtext-dark list-disc list-inside">
                                    <li>Data is inaccessible and out of date.</li>
                                    <li>Fear of unknown consequences.</li>
                                    <li>Manually tracking attendance is tedious.</li>
                                    <li>Feeling powerless and uninformed.</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Key Research Insights */}
                    <div className="lg:col-span-3 pt-4">
                        <h3 className="text-2xl font-bold text-page-text-light dark:text-white mb-6">Key Research Insights</h3>
                        <div className="space-y-8">
                            <div className="flex items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-accent-light/10 dark:bg-accent-dark/10 rounded-lg flex items-center justify-center mr-4">
                                    <CloudIcon className="w-7 h-7 text-accent-light dark:text-accent-dark"/>
                                </div>
                                <div>
                                    <h5 className="font-bold text-lg text-page-text-light dark:text-white">The Anxiety Epidemic</h5>
                                    <p className="text-page-subtext-light dark:text-page-subtext-dark mt-1">
                                        Over 80% of students surveyed reported significant anxiety due to unclear attendance policies and inaccessible data.
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-accent-light/10 dark:bg-accent-dark/10 rounded-lg flex items-center justify-center mr-4">
                                    <CubeTransparentIcon className="w-7 h-7 text-accent-light dark:text-accent-dark"/>
                                </div>
                                <div>
                                    <h5 className="font-bold text-lg text-page-text-light dark:text-white">Demand for Predictive Tools</h5>
                                    <p className="text-page-subtext-light dark:text-page-subtext-dark mt-1">
                                        Students don't just want historical data; they need to know how future absences will impact their academic standing.
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-accent-light/10 dark:bg-accent-dark/10 rounded-lg flex items-center justify-center mr-4">
                                    <SquaresPlusIcon className="w-7 h-7 text-accent-light dark:text-accent-dark"/>
                                </div>
                                <div>
                                    <h5 className="font-bold text-lg text-page-text-light dark:text-white">Integration is Non-Negotiable</h5>
                                    <p className="text-page-subtext-light dark:text-page-subtext-dark mt-1">
                                        A standalone app would be ignored. The solution must live within their existing digital ecosystem (i.e., Google Classroom).
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {dataCards.map(card => (
                        <DataCard 
                            key={card.id}
                            card={card}
                            onImageUpload={handleImageUpload}
                            onImageClear={handleImageClear}
                            onPreview={openModal}
                            onPositionSet={handlePositionSet}
                            onToggleAdjust={handleToggleAdjust}
                            onZoomChange={handleZoomChange}
                            onArrowMove={handleArrowMove}
                        />
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mt-20 items-start">
                    {/* Column 1: Bar Chart */}
                    <div className="lg:col-span-3">
                        <h3 className="font-bold text-xl text-page-text-light dark:text-white mb-6">Survey Insights: Feature Demand</h3>
                        <div className="space-y-5">
                            {features.map((feature, index) => (
                                <div key={feature.name}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <span className="text-sm font-medium text-page-text-light dark:text-page-text-dark">{feature.name}</span>
                                        <span className="text-sm font-medium text-page-subtext-light dark:text-page-subtext-dark">{feature.demand.toFixed(1)}%</span>
                                    </div>
                                    <div className="w-full bg-inner-card-bg-light dark:bg-inner-card-bg-dark rounded-full h-3 overflow-hidden">
                                        <div 
                                            className="bg-accent-light dark:bg-accent-dark h-3 rounded-full transition-all duration-1000 ease-out"
                                            style={{ width: isSectionVisible ? `${feature.demand}%` : '0%', transitionDelay: `${index * 100}ms` }}
                                            aria-valuenow={feature.demand}
                                            aria-valuemin={0}
                                            aria-valuemax={100}
                                            role="progressbar"
                                            aria-label={`${feature.name} user demand`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: MVP Goals */}
                    <div className="lg:col-span-2">
                        <div className="relative bg-page-bg-light dark:bg-page-bg-dark p-6 sm:p-8 rounded-2xl h-full flex flex-col shadow-lg dark:shadow-2xl dark:shadow-black/20">
                             <div aria-hidden="true" className="absolute top-0 left-0 -translate-x-1/4 -translate-y-1/4 w-48 h-48 bg-accent-light/5 dark:bg-accent-dark/5 rounded-full blur-3xl -z-10"></div>
                             
                             <h3 className="font-extrabold text-2xl text-page-text-light dark:text-white mb-6">Core MVP Focus</h3>
                             <ul className="space-y-5 flex-grow">
                                {mvpFeatures.map((feature) => (
                                    <li key={feature.name} className="flex items-center">
                                        <div className="flex-shrink-0 w-6 h-6 bg-green-500/10 dark:bg-green-400/10 rounded-full flex items-center justify-center mr-4">
                                            <CheckIcon className="w-4 h-4 text-green-600 dark:text-green-400" />
                                        </div>
                                        <span className="text-page-subtext-light dark:text-page-subtext-dark">{feature.name}</span>
                                    </li>
                                ))}
                            </ul>
                            <a 
                                href="https://app.formbricks.com/s/cmdd65bzi1o2gub01ahh0zi13"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center justify-center gap-2 mt-8 px-5 py-3 text-sm font-semibold text-accent-light dark:text-accent-dark bg-accent-light/10 dark:bg-accent-dark/10 rounded-lg hover:bg-accent-light/20 dark:hover:bg-accent-dark/20 transition-all duration-300"
                            >
                                View Full Survey
                                <ArrowTopRightOnSquareIcon className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {previewImage && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="image-preview-title"
                    className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-[999] flex items-center justify-center p-4 transition-opacity duration-300 ease-in-out ${isModalVisible ? 'opacity-100' : 'opacity-0'}`}
                    onClick={closeModal}
                >
                    <div className={`relative transition-transform duration-300 ease-in-out ${isModalVisible ? 'scale-100' : 'scale-95'}`} onClick={(e) => e.stopPropagation()}>
                        <h2 id="image-preview-title" className="sr-only">Image Preview</h2>
                        <img
                            src={previewImage}
                            alt="Enlarged view of uploaded content"
                            className="max-w-[90vw] max-h-[90vh] object-contain rounded-lg shadow-2xl"
                        />
                        <button
                            onClick={closeModal}
                            className="absolute -top-2 -right-2 sm:top-2 sm:right-2 p-1 bg-gray-800/70 rounded-full text-white hover:bg-black/70 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
                            aria-label="Close image preview"
                        >
                            <XCircleIcon className="w-8 h-8" />
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
};

export default FeaturePrioritization;
