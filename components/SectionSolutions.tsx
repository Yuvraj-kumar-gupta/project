import React, { useState, useEffect } from 'react';
import { GridContainer, GridCell } from './UI';
import {
    ScanLine, BarChart3,
    CheckCircle2, Cloud, Smartphone,
    Sparkles, Minus, X, Check, ChevronRight,
    Menu, MoreVertical, Plus, MoreHorizontal, PlusCircle,
    Zap
} from 'lucide-react';

// --- Reusable Phone Components ---

const PhoneFrame = ({ children, className = '', isActive = true }: { children?: React.ReactNode, className?: string, isActive?: boolean }) => (
    // Fixed dimensions 412x900px
    <div className={`relative w-[412px] h-[900px] bg-black rounded-[3.5rem] border-[12px] border-zinc-900 overflow-hidden shadow-2xl flex flex-col shrink-0 transition-all duration-700 ${className} ${isActive ? 'opacity-100 grayscale-0' : 'opacity-20 grayscale scale-95'}`}>
        {/* Camera cutout removed for cleaner look */}
        {children}
    </div>
);

// Wrapper for Hover Effect (Used in Design Tab)
const PhoneWrapper = ({ children }: { children?: React.ReactNode }) => (
    // Wrapper occupies compact space in the flow (approx 0.65x scale of 412x900)
    // Added group-hover/cards logic for focus effect
    <div className="group relative w-[300px] h-[660px] flex-shrink-0 flex items-center justify-center z-0 hover:z-50 cursor-pointer transition-opacity duration-500 group-hover/cards:opacity-40 hover:!opacity-100">
        {/* Inner scales from compact (0.65) to enlarged (0.72) on hover - Reduced zoom */}
        <div className="absolute transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] 
                    scale-[0.65] group-hover:scale-[0.72] origin-center shadow-2xl">
            {children}
        </div>
    </div>
);

// Wrapper for Flow View (Static Scale, Controlled State)
const FlowPhoneWrapper = ({ children, isActive }: { children?: React.ReactNode, isActive: boolean }) => (
    <div className="relative w-[180px] md:w-[260px] h-[400px] md:h-[600px] flex-shrink-0 flex items-center justify-center z-0 transition-all duration-500">
        <div className="absolute transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] scale-[0.4] md:scale-[0.60] origin-center shadow-2xl">
            <PhoneFrame isActive={isActive}>
                {children}
            </PhoneFrame>
        </div>
    </div>
);

// --- Screen 1: Dashboard (Left Screen) ---
const ScreenDashboard = ({ isWireframe }: { isWireframe: boolean }) => {
    if (isWireframe) return (
        <div className="w-full h-full bg-zinc-900 flex flex-col p-6">
            <div className="w-10 h-10 bg-zinc-800 rounded mb-8"></div>
            <div className="w-40 h-8 bg-zinc-800 rounded mb-10"></div>
            <div className="flex justify-between mb-10">
                {[1, 2, 3, 4, 5, 6, 7].map(i => <div key={i} className="w-10 h-16 bg-zinc-800 rounded-full"></div>)}
            </div>
            <div className="w-full h-48 bg-zinc-800 rounded-2xl mb-6"></div>
            <div className="w-full h-48 bg-zinc-800 rounded-2xl mb-6"></div>
        </div>
    );

    return (
        <div className="w-full h-full bg-black relative">
            <iframe
                src="https://jumpshare.com/embed/3bmyDXcAWDJIbY87MCzO"
                frameBorder="0"
                allowFullScreen
                className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
                title="Dashboard Demo"
            />
        </div>
    );
};

// --- Screen 2: Stats/Calendar (Centre Screen) ---
const ScreenStats = ({ isWireframe }: { isWireframe: boolean }) => {
    if (isWireframe) return (
        <div className="w-full h-full bg-[#101418] flex flex-col p-6">
            <div className="flex justify-between mb-10">
                <div className="w-10 h-10 bg-zinc-800 rounded"></div>
                <div className="w-32 h-10 bg-zinc-800 rounded"></div>
                <div className="w-10 h-10 bg-zinc-800 rounded"></div>
            </div>
            <div className="w-full h-64 bg-zinc-800 rounded-lg mb-6 grid grid-cols-5 gap-2 p-3">
                <div className="col-span-1 bg-zinc-700 rounded h-24 mt-6"></div>
                <div className="col-span-1 bg-zinc-700 rounded h-40 mt-10"></div>
                <div className="col-span-1 bg-zinc-700 rounded h-20"></div>
            </div>
            <div className="w-full h-40 bg-zinc-800 rounded-2xl mb-6"></div>
            <div className="w-full h-10 bg-zinc-800 rounded mb-3"></div>
            <div className="w-full h-10 bg-zinc-800 rounded mb-3"></div>
        </div>
    );

    return (
        <div className="w-full h-full bg-[#101418] relative">
            <iframe
                src="https://jumpshare.com/embed/QxV04EA1b4Qiq5srbMAL"
                frameBorder="0"
                allowFullScreen
                className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
                title="Stats Demo"
            />
        </div>
    );
};

// --- Screen 3: Courses (Right Screen) ---
const ScreenCourses = ({ isWireframe }: { isWireframe: boolean }) => {
    if (isWireframe) return (
        <div className="w-full h-full bg-zinc-900 flex flex-col p-6">
            <div className="flex justify-between mb-10 mt-6">
                <div className="w-10 h-10 bg-zinc-800 rounded"></div>
                <div className="w-32 h-10 bg-zinc-800 rounded"></div>
                <div className="w-10 h-10 bg-zinc-800 rounded"></div>
            </div>
            <div className="flex gap-4 mb-8 overflow-hidden">
                <div className="w-16 h-10 bg-zinc-800 rounded-full"></div>
                <div className="w-16 h-10 bg-zinc-800 rounded-full"></div>
            </div>
            <div className="w-full h-14 bg-zinc-800 rounded-lg mb-8"></div>
            <div className="w-full h-24 bg-zinc-800 rounded-lg mb-4"></div>
            <div className="w-full h-24 bg-zinc-800 rounded-lg mb-4"></div>
            <div className="w-full h-24 bg-zinc-800 rounded-lg mb-4"></div>
        </div>
    );

    return (
        <div className="w-full h-full bg-black relative">
            <iframe
                src="https://jumpshare.com/embed/oxog2ZxFX39zDi8J9dav"
                frameBorder="0"
                allowFullScreen
                className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
                title="Courses Demo"
            />
        </div>
    );
};


// --- Mini Visual Components for Feature Cards ---

const VisualCheckIn = () => {
    const [status, setStatus] = useState<'present' | 'warning' | 'absent'>('present');

    const config = {
        present: {
            time: "09:00 AM",
            percent: 75,
            percentColor: 'text-green-500',
            chipText: 'Skip 2 - All good today! 🥳',
            chipClass: 'bg-green-600 hover:bg-green-500 shadow-green-900/20'
        },
        warning: {
            time: "02:00 PM",
            percent: 72,
            percentColor: 'text-yellow-500',
            chipText: "Alert: Don't miss this one!",
            chipClass: 'bg-yellow-600 hover:bg-yellow-500 shadow-yellow-900/20'
        },
        absent: {
            time: "11:00 AM",
            percent: 55,
            percentColor: 'text-[#ef4444]',
            chipText: "Head's up: Attend 3 more!",
            chipClass: 'bg-[#b91c1c] hover:bg-[#dc2626] shadow-red-900/20'
        }
    };

    const current = config[status];

    return (
        <div className="w-full bg-[#18181b] rounded-xl border border-white/5 p-5 flex flex-col gap-4 select-none hover:border-white/10 transition-colors overflow-hidden">
            {/* Header */}
            <div className="flex items-center gap-3">
                <span className="text-2xl font-normal text-white tracking-tight transition-all duration-300 w-[110px]">{current.time}</span>
                <div className="flex items-center gap-1.5 text-[#818cf8]">
                    <Sparkles size={14} className="fill-[#818cf8]" />
                    <span className="text-xs font-medium">New added</span>
                </div>
            </div>

            {/* Card */}
            <div className="bg-[#09090b] border border-white/10 rounded-2xl p-4 flex flex-col gap-5 relative">
                <div className="flex justify-between items-start gap-4">
                    <div className="min-w-0 flex-1">
                        <h4 className="text-white text-base md:text-lg font-medium truncate">Solids of Mechanics</h4>
                        <p className="text-zinc-500 text-xs md:text-sm mt-1 truncate">CV100 • Dr. Smith Jones</p>
                    </div>
                    <div className={`${current.percentColor} text-3xl md:text-4xl font-normal tracking-tight flex-shrink-0 transition-colors duration-300 tabular-nums`}>{current.percent}%</div>
                </div>

                {/* Controls - Flex Nowrap to prevent wrapping as requested */}
                <div className="flex flex-row items-center justify-between gap-2 pt-1 w-full">
                    <button className={`${current.chipClass} text-white text-[10px] font-normal tracking-[0.0065em] px-3 py-2 rounded-lg transition-all duration-300 flex items-center gap-1.5 shadow-lg whitespace-nowrap overflow-hidden text-ellipsis`}>
                        {current.chipText}
                    </button>

                    <div className="flex items-center gap-1.5 md:gap-2 flex-shrink-0">
                        {/* Minus Button (Warning) */}
                        <button
                            onClick={(e) => { e.preventDefault(); setStatus('warning'); }}
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${status === 'warning'
                                    ? 'bg-yellow-600 text-white shadow-lg border-transparent scale-105'
                                    : 'border border-zinc-700 text-zinc-500 hover:text-zinc-300 hover:border-zinc-600'
                                }`}
                        >
                            <Minus size={16} strokeWidth={status === 'warning' ? 2 : 1.5} />
                        </button>

                        {/* Close Button (Absent) */}
                        <button
                            onClick={(e) => { e.preventDefault(); setStatus('absent'); }}
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${status === 'absent'
                                    ? 'bg-[#b91c1c] text-white shadow-lg border-transparent scale-105'
                                    : 'border border-zinc-700 text-zinc-500 hover:text-zinc-300 hover:border-zinc-600'
                                }`}
                        >
                            <X size={16} strokeWidth={status === 'absent' ? 2 : 1.5} />
                        </button>

                        {/* Check Button (Present) */}
                        <button
                            onClick={(e) => { e.preventDefault(); setStatus('present'); }}
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${status === 'present'
                                    ? 'bg-green-600 text-white shadow-lg border-transparent scale-105'
                                    : 'border border-zinc-700 text-zinc-500 hover:text-zinc-300 hover:border-zinc-600'
                                }`}
                        >
                            <Check size={16} strokeWidth={status === 'present' ? 3 : 1.5} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const VisualReports = () => {
    const rows = [
        { day: 'Mon', v1: '80%', v2: '60%', v3: '40%', total: 4 },
        { day: 'Tue', v1: '40%', v2: '90%', v3: '30%', total: 5 },
        { day: 'Wed', v1: '70%', v2: '60%', v3: '50%', total: 3 },
        { day: 'Thu', v1: '40%', v2: '90%', v3: '30%', total: 6 },
        { day: 'Fri', v1: '90%', v2: '60%', v3: '50%', total: 4 },
    ];

    return (
        <div className="w-full bg-[#18181b] rounded-xl border border-white/5 p-5 flex flex-col gap-4 hover:border-white/10 transition-colors select-none">
            <div className="flex justify-between items-start">
                <h4 className="text-white text-2xl font-normal tracking-tight">Weekly Record</h4>
                <div className="flex items-center gap-1 text-zinc-500 text-xs hover:text-white transition-colors cursor-pointer pt-1.5">
                    History <ChevronRight size={12} />
                </div>
            </div>

            <div className="flex justify-between items-end mt-1">
                <div>
                    <div className="text-zinc-400 text-[11px] mb-0.5">Attendance</div>
                    <div className="text-3xl text-white font-normal leading-none tracking-tight">92%</div>
                </div>
                <div className="text-right">
                    <div className="text-zinc-400 text-[11px] mb-0.5">Upcoming Holiday</div>
                    <div className="text-3xl text-white font-normal leading-none tracking-tight">Ganpati</div>
                </div>
            </div>

            <div className="h-px bg-white/5 w-full my-1"></div>

            <div>
                <div className="text-zinc-200 text-xs font-medium mb-4">10 - 15 Aug</div>
                <div className="flex flex-col gap-3.5">
                    {rows.map((row, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <span className="text-zinc-400 text-xs w-8">{row.day}</span>
                            <div className="flex-1 grid grid-cols-3 gap-2">
                                <div className="h-1.5 rounded-full bg-yellow-600/90" style={{ width: row.v1 }}></div>
                                <div className="h-1.5 rounded-full bg-green-600/90" style={{ width: row.v2 }}></div>
                                <div className="h-1.5 rounded-full bg-red-900/90" style={{ width: row.v3 }}></div>
                            </div>
                            <span className="text-zinc-500 text-[10px] w-12 text-right">Total : {row.total}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const VisualEasyAdd = () => (
    <div className="w-full bg-[#18181b] rounded-xl border border-white/5 p-5 flex flex-col gap-4 select-none hover:border-white/10 transition-colors overflow-hidden relative">
        {/* Header Simulation */}
        <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-3">
                <Menu size={18} className="text-zinc-400" />
                <span className="text-xl text-white font-normal tracking-tight">July</span>
            </div>
            <MoreVertical size={18} className="text-zinc-400" />
        </div>

        {/* Date Tabs */}
        <div className="flex justify-between border-b border-white/5 pb-0">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                <div key={day} className="flex flex-col items-center gap-2 pb-2 relative cursor-pointer group/tab">
                    <span className={`text-xs ${i === 0 ? 'text-white font-medium' : 'text-zinc-500 group-hover/tab:text-zinc-300'}`}>{day}</span>
                    {i === 0 && (
                        <div className="absolute bottom-0 w-full h-0.5 bg-[#3b82f6] rounded-t-full shadow-[0_-2px_8px_rgba(59,130,246,0.5)]"></div>
                    )}
                </div>
            ))}
        </div>

        {/* Add Button */}
        <div className="mt-2">
            <button className="w-full py-2.5 bg-[#1e3a8a]/50 hover:bg-[#1e3a8a]/80 border border-[#1e3a8a] text-blue-200 rounded-full flex items-center justify-center gap-2 text-sm font-medium transition-all group/btn">
                <Plus size={16} className="group-hover/btn:scale-110 transition-transform" />
                Add Subject
            </button>
        </div>

        {/* Course Cards */}
        <div className="flex flex-col gap-3">
            {[
                {
                    name: 'Biology 202',
                    code: 'BIO-202 • 11:30 AM',
                    score: '75',
                    color: 'bg-yellow-600',
                    video: 'https://jumpshare.com/embed/rj7F9QLkNHlDsf5hk0eL'
                },
                {
                    name: 'History of Art',
                    code: 'ART-303 • 1:00 PM',
                    score: '65',
                    color: 'bg-red-700',
                    video: 'https://jumpshare.com/embed/q7TTt27ruRkxcTssT3Ut'
                },
                {
                    name: 'Computer Science Basics',
                    code: 'CS-101 • 3:15 PM',
                    score: '90',
                    color: 'bg-green-600',
                    video: 'https://jumpshare.com/embed/KT2fY00hTwHl0VPO4bB6'
                }
            ].map((course, i) => (
                <div key={i} className="group/card relative overflow-hidden rounded-xl border border-white/10 p-3 flex items-center gap-3 transition-colors cursor-default h-20">

                    {/* Video Background */}
                    <div className="absolute inset-0 z-0">
                        <iframe
                            src={course.video}
                            frameBorder="0"
                            allowFullScreen
                            className="absolute top-0 left-0 w-full h-full object-cover opacity-50 group-hover/card:opacity-80 transition-opacity duration-500 grayscale group-hover/card:grayscale-0 pointer-events-none"
                        />
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>
                    </div>

                    <div className={`relative z-10 w-10 h-10 rounded-full ${course.color} flex items-center justify-center text-white font-medium text-sm shadow-lg shrink-0`}>
                        {course.score}
                    </div>
                    <div className="relative z-10 flex-1 min-w-0">
                        <div className="text-white text-sm font-medium truncate drop-shadow-md">{course.name}</div>
                        <div className="text-white/90 text-[10px] truncate mt-0.5 drop-shadow-md">{course.code}</div>
                    </div>
                    <MoreHorizontal size={16} className="relative z-10 text-white drop-shadow-md" />
                </div>
            ))}
        </div>
    </div>
);


// --- Feature Card Component ---
const FeatureCard = ({ number, title, icon: Icon, active, children }: { number: string; title: string; icon: any; active: boolean; children?: React.ReactNode }) => (
    <div className={`h-full p-8 flex flex-col gap-6 transition-all duration-300 group ${active ? 'bg-surfaceHighlight' : 'bg-background hover:bg-surfaceHighlight/30'}`}>
        <div className="flex justify-between items-start">
            <div className={`p-3 rounded-lg border ${active ? 'bg-white text-black border-white' : 'bg-surface border-line text-zinc-400 group-hover:text-white group-hover:border-zinc-600 transition-colors'}`}>
                <Icon size={24} />
            </div>
            <span className="font-mono text-xs text-zinc-500 opacity-50">{number}</span>
        </div>

        <div>
            <h3 className="text-xl font-display font-medium mb-4 text-primary">{title}</h3>
            {/* Visual Content Container */}
            <div className="mt-2">
                {children}
            </div>
        </div>
    </div>
);

// --- Wire & Flow Components ---

const WireArrow = ({ id, topLabel, bottomLabel, isActive, direction = 'right', delay = 0 }: { id: string, topLabel?: string, bottomLabel?: string, isActive: boolean, direction?: 'left' | 'right', delay?: number }) => {
    const markerId = `arrowhead-${id}`;
    // SVG Path Direction: Right = M0->100, Left = M100->0
    // Standard Marker logic with orient="auto" works for both because vector direction flips.
    const d = direction === 'right' ? "M 0,12 L 100,12" : "M 100,12 L 0,12";

    return (
        <div className="relative w-8 md:w-16 h-full flex flex-col items-center justify-center z-10">
            {/* The SVG Line - Responsive viewBox to stretch gracefully */}
            <svg className="w-full h-12 absolute top-1/2 -translate-y-1/2 overflow-visible pointer-events-none" viewBox="0 0 100 24" preserveAspectRatio="none">
                <defs>
                    <marker id={markerId} markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill={isActive ? "#3b82f6" : "#27272a"} className="transition-colors duration-500" />
                    </marker>
                </defs>
                <path
                    d={d}
                    fill="none"
                    stroke={isActive ? "#3b82f6" : "#27272a"}
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke" // Keep line thin
                    strokeDasharray="100"
                    pathLength="100" // Normalize length for dashoffset
                    strokeDashoffset={isActive ? "0" : "100"}
                    markerEnd={`url(#${markerId})`}
                    className="transition-all duration-1000 ease-in-out"
                    style={{ transitionDelay: `${delay}ms` }}
                />
            </svg>

            {/* Labels Container - Centered on line */}
            {isActive && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-max flex flex-col items-center justify-center gap-4 pointer-events-none z-20">
                    {/* Top Label */}
                    {topLabel && (
                        <div
                            className={`px-2 py-1 rounded bg-surfaceHighlight border border-line text-[9px] font-mono text-zinc-300 transition-all duration-500 shadow-xl animate-fade-in-up`}
                        >
                            {topLabel}
                        </div>
                    )}

                    {/* Spacer to clear the line */}
                    <div className="h-1" />

                    {/* Bottom Label */}
                    {bottomLabel && (
                        <div
                            className={`px-2 py-1 rounded bg-surfaceHighlight border border-line text-[9px] font-mono text-zinc-500 transition-all duration-500 shadow-xl animate-fade-in-down`}
                        >
                            {bottomLabel}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

const FlowScreen = ({ src }: { src: string }) => (
    <div className="w-full h-full bg-black relative">
        <iframe
            src={src}
            frameBorder="0"
            allowFullScreen
            className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
        />
    </div>
);

const AnimatedFlow = () => {
    // Flow Topics Configuration
    const [flowIndex, setFlowIndex] = useState(0);
    const [step, setStep] = useState(0);
    const [isFading, setIsFading] = useState(false);

    const flows = [
        {
            title: "Daily Check-In",
            desc: "Track attendance quickly",
            maxSteps: 2,
            screens: [
                <FlowScreen src="https://jumpshare.com/embed/jig946zCDv4aAais54EQ" />,
                <FlowScreen src="https://jumpshare.com/embed/LFJa7wEYi85Fx40z7Cre" />,
                <FlowScreen src="https://jumpshare.com/embed/5f3I8vhl0StidhuJqNNW" />
            ]
        },
        {
            title: "Insights & History",
            desc: "Analyze trends & edit logs",
            maxSteps: 4, // 0->1->2->3->4 (5 states)
            // Dynamic Screen Switching based on step state
            screens: [
                // Slot 0 (Left): Shows Screen 1 initially, switches to Screen 5 at step 4
                step >= 4
                    ? <FlowScreen src="https://jumpshare.com/embed/u889SzVSIKUu8fxv5Anf" />
                    : <FlowScreen src="https://jumpshare.com/embed/oxog2ZxFX39zDi8J9dav" />,

                // Slot 1 (Center): Shows Screen 2 initially, switches to Screen 4 at step 3
                step >= 3
                    ? <FlowScreen src="https://jumpshare.com/embed/80D6921rRonidDwICz7Q" />
                    : <FlowScreen src="https://jumpshare.com/embed/T13uikObGyZzfVrNynCc" />,

                // Slot 2 (Right): Always Screen 3
                <FlowScreen src="https://jumpshare.com/embed/VbWATrpXYPH13R2E2VqR" />
            ]
        },
        {
            title: "Add & Manage",
            desc: "Dynamic subject creation",
            maxSteps: 2,
            screens: [
                <FlowScreen src="https://jumpshare.com/embed/3bmyDXcAWDJIbY87MCzO" />,
                <FlowScreen src="https://jumpshare.com/embed/2xnWfGXx3UY05geSlNwn" />,
                <FlowScreen src="https://jumpshare.com/embed/pqrRua9XyCfsi3GmbTaJ" />
            ]
        }
    ];


    // Helper to determine active states based on flow and step
    const getFlowState = (fIndex: number, s: number) => {
        // Default inactive state
        const state = {
            d1: false, d2: false, d3: false,
            a1: { active: false, dir: 'right', top: '', bot: '' },
            a2: { active: false, dir: 'right', top: '', bot: '' }
        };

        if (fIndex === 0) { // Daily Check-in (Linear: D1 -> D2 -> D3)
            if (s >= 0) state.d1 = true;
            if (s >= 1) {
                state.d2 = true;
                state.a1 = { active: true, dir: 'right', top: 'Click +', bot: 'Select Subject' };
            }
            if (s >= 2) {
                state.d3 = true;
                state.a2 = { active: true, dir: 'right', top: 'Select Time', bot: 'Hit OK' };
            }
        }
        else if (fIndex === 1) { // Insights (Cycle: D1 -> D2 -> D3 -> D2 -> D1)
            // S0: D1 (Dashboard)
            // S1: D1->D2 (Stats) [Right]
            // S2: D2->D3 (Courses) [Right]
            // S3: D3->D2 (Stats) [Left]
            // S4: D2->D1 (Dashboard) [Left]

            if (s === 0) state.d1 = true;
            if (s === 1) {
                state.d1 = true; state.d2 = true;
                state.a1 = { active: true, dir: 'right', top: 'Click View All', bot: 'Expand History' };
            }
            if (s === 2) {
                state.d2 = true; state.d3 = true;
                state.a2 = { active: true, dir: 'right', top: 'Tap Month', bot: 'Select Range' };
            }
            if (s === 3) {
                state.d3 = true; state.d2 = true;
                state.a2 = { active: true, dir: 'left', top: 'Want to Edit', bot: 'Click Edit' };
            }
            if (s === 4) {
                state.d2 = true; state.d1 = true;
                state.a1 = { active: true, dir: 'left', top: 'Edit Status', bot: 'Click OK' };
            }
        }
        else if (fIndex === 2) { // Add & Manage (Linear: D1 -> D2 -> D3)
            if (s >= 0) state.d1 = true;
            if (s >= 1) {
                state.d2 = true;
                state.a1 = { active: true, dir: 'right', top: 'Click + Sub', bot: 'Select Subject' };
            }
            if (s >= 2) {
                state.d3 = true;
                state.a2 = { active: true, dir: 'right', top: 'Fill Details', bot: 'Set Criteria' };
            }
        }

        return state;
    };

    const currentFlow = flows[flowIndex];
    const flowState = getFlowState(flowIndex, step);

    useEffect(() => {
        let timer: ReturnType<typeof setTimeout>;
        const max = currentFlow.maxSteps;

        // Sequence Logic
        if (isFading) {
            timer = setTimeout(() => {
                setFlowIndex((prev) => (prev + 1) % flows.length);
                setStep(0);
                setIsFading(false);
            }, 600);
        } else {
            if (step < max) {
                timer = setTimeout(() => {
                    setStep(prev => prev + 1);
                }, 2000);
            } else {
                timer = setTimeout(() => {
                    setIsFading(true);
                }, 3500);
            }
        }
        return () => clearTimeout(timer);
    }, [step, isFading, currentFlow.maxSteps]);

    return (
        <div className={`w-full flex flex-col items-center py-16 transition-opacity duration-500 ease-in-out ${isFading ? 'opacity-0' : 'opacity-100'}`}>
            {/* Animated Flow Header */}
            <div className="mb-16 md:mb-20 flex items-center gap-4 bg-zinc-900/80 backdrop-blur px-6 py-3 rounded-full border border-line shadow-2xl">
                <div className="flex gap-2">
                    {[0, 1, 2].map(i => (
                        <div key={i} className={`w-2 h-2 rounded-full transition-all duration-500 ${i === flowIndex ? 'bg-accent scale-125' : 'bg-zinc-700'}`} />
                    ))}
                </div>
                <div className="h-4 w-px bg-zinc-700"></div>
                <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-3">
                    <span className="text-sm font-medium text-white animate-fade-in">{currentFlow.title}</span>
                    <span className="text-xs text-zinc-500 font-mono hidden md:inline-block">• {currentFlow.desc}</span>
                </div>
            </div>

            {/* Flow Visualization Container */}
            <div className="flex items-center justify-center gap-4 md:gap-12">

                {/* Device 1 */}
                <div className="flex flex-col items-center gap-4">
                    <FlowPhoneWrapper isActive={flowState.d1}>
                        {currentFlow.screens[0]}
                    </FlowPhoneWrapper>
                </div>

                {/* Wire 1 */}
                <WireArrow
                    id="arrow-1"
                    topLabel={flowState.a1.top}
                    bottomLabel={flowState.a1.bot}
                    isActive={flowState.a1.active}
                    direction={flowState.a1.dir as 'right' | 'left'}
                    delay={100}
                />

                {/* Device 2 */}
                <div className="flex flex-col items-center gap-4">
                    <FlowPhoneWrapper isActive={flowState.d2}>
                        {currentFlow.screens[1]}
                    </FlowPhoneWrapper>
                </div>

                {/* Wire 2 */}
                <WireArrow
                    id="arrow-2"
                    topLabel={flowState.a2.top}
                    bottomLabel={flowState.a2.bot}
                    isActive={flowState.a2.active}
                    direction={flowState.a2.dir as 'right' | 'left'}
                    delay={200}
                />

                {/* Device 3 */}
                <div className="flex flex-col items-center gap-4">
                    <FlowPhoneWrapper isActive={flowState.d3}>
                        {currentFlow.screens[2]}
                    </FlowPhoneWrapper>
                </div>

            </div>
        </div>
    );
};

// --- Main Section Component ---
export const SectionSolutions = () => {
    // viewMode 'design' = Scrollable High Fi
    // viewMode 'flow' = Animated Wireflow
    const [viewMode, setViewMode] = useState<'design' | 'flow'>('design');
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <section id="solutions" className="border-b border-line bg-transparent scroll-mt-24">
            <div className="max-w-7xl mx-auto">
                {/* Header Area */}
                <div className="py-20 px-6 md:px-0 flex flex-col md:flex-row md:items-end justify-between gap-10 border-x border-line bg-background/50 backdrop-blur-sm">
                    <div className="md:pl-10 max-w-2xl">
                        <h2 className="text-4xl md:text-6xl font-display font-medium tracking-tight mb-6">
                            My Approach
                        </h2>
                        <p className="text-lg text-zinc-400 leading-relaxed max-w-lg">
                            Prioritization Strategy: "Value vs Effort matrix" prioritized "Buffer Calculation" over "History Logs" because impact was high and effort was low.
                        </p>
                    </div>

                    <div className="md:pr-10">
                        <div className="inline-flex items-center p-1 bg-surface border border-line rounded-lg">
                            <button
                                onClick={() => setViewMode('design')}
                                className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${viewMode === 'design' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-white'}`}
                            >
                                Designs
                            </button>
                            <button
                                onClick={() => setViewMode('flow')}
                                className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${viewMode === 'flow' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-white'}`}
                            >
                                Flow
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Showcase Area - Switches based on ViewMode */}
                <div
                    className="border-x border-t border-line bg-zinc-900/20 overflow-hidden relative transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ height: '850px' }}
                >
                    {viewMode === 'design' ? (
                        // Original Design Scroll View
                        <>
                            <div
                                className="group/cards flex gap-4 md:gap-10 px-8 md:px-0 md:justify-center overflow-x-auto snap-x no-scrollbar items-center h-full"
                                onMouseEnter={() => setIsExpanded(true)}
                                onMouseLeave={() => setIsExpanded(false)}
                            >
                                <PhoneWrapper>
                                    <PhoneFrame>
                                        <ScreenDashboard isWireframe={false} />
                                    </PhoneFrame>
                                </PhoneWrapper>
                                <PhoneWrapper>
                                    <PhoneFrame>
                                        <ScreenStats isWireframe={false} />
                                    </PhoneFrame>
                                </PhoneWrapper>
                                <PhoneWrapper>
                                    <PhoneFrame>
                                        <ScreenCourses isWireframe={false} />
                                    </PhoneFrame>
                                </PhoneWrapper>
                            </div>

                            <div className={`absolute bottom-4 left-0 w-full text-center pointer-events-none transition-opacity duration-500 ${isExpanded ? 'opacity-0' : 'opacity-100'}`}>
                                <p className="text-zinc-600 text-xs font-mono uppercase tracking-widest bg-zinc-900/50 inline-block px-4 py-1 rounded-full backdrop-blur-sm">
                                    Hi-fidelity • Solutions
                                </p>
                            </div>
                        </>
                    ) : (
                        // New Animated Flow View
                        <div className="w-full h-full flex items-center justify-center relative">
                            <div className="absolute inset-0 pointer-events-none opacity-20"
                                style={{
                                    backgroundImage: 'radial-gradient(#333 1px, transparent 1px)',
                                    backgroundSize: '20px 20px'
                                }}
                            />
                            <AnimatedFlow />
                        </div>
                    )}
                </div>

                {/* Grid Layout Cards */}
                <GridContainer className="border-t border-b border-line bg-transparent">
                    <GridCell colSpan={4} className="border-b md:border-b-0">
                        <FeatureCard
                            number="01"
                            title="Smart Check-in"
                            icon={ScanLine}
                            active={false}
                        >
                            <VisualCheckIn />
                        </FeatureCard>
                    </GridCell>
                    <GridCell colSpan={4} className="border-b md:border-b-0 border-l border-line">
                        <FeatureCard
                            number="02"
                            title="Insightful Reports"
                            icon={BarChart3}
                            active={false}
                        >
                            <VisualReports />
                        </FeatureCard>
                    </GridCell>
                    <GridCell colSpan={4} className="border-l border-line">
                        <FeatureCard
                            number="03"
                            title="Easy Add and Manage"
                            icon={PlusCircle}
                            active={false}
                        >
                            <VisualEasyAdd />
                        </FeatureCard>
                    </GridCell>
                </GridContainer>

                {/* Bottom Callout */}
                <div className="border-x border-line p-12 bg-surfaceHighlight/10 text-center backdrop-blur-sm">
                    <p className="text-zinc-500 text-sm">
                        <span className="text-white font-medium">Design System:</span> Material Design 3 (M3) with <code className="px-2 py-1 bg-surface border border-line rounded text-xs mx-1">Dynamic Color</code> adaptation.
                    </p>
                </div>
            </div>
        </section>
    );
};