import React, { useState, useRef } from 'react';

// --- Visual Components ---

const PieChart = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const data = [
        { label: "Mental notes", value: 30, color: "#ef4444" },     // Red
        { label: "Don't track", value: 35, color: "#06b6d4" },      // Cyan
        { label: "Physical book", value: 22.5, color: "#15803d" },  // Green
        { label: "Third-party app", value: 12.5, color: "#64748b" } // Slate
    ];

    // Chart Dimensions
    const size = 300;
    const center = size / 2;
    const outerRadius = 100;
    const innerRadius = 75; // Donut style
    const gap = 4; // Gap in degrees between slices

    let currentAngle = -90; // Start from top (12 o'clock)

    const slices = data.map((item, index) => {
        const valueAngle = (item.value / 100) * 360;
        // The visual angle of the slice is the value angle minus the gap
        const sliceAngle = Math.max(0, valueAngle - gap);

        const startAngle = currentAngle;
        const endAngle = startAngle + sliceAngle;

        // Advance currentAngle by the full valueAngle
        currentAngle += valueAngle;

        // Helper: Polar to Cartesian
        const getCoords = (angleInDegrees: number, r: number) => {
            const angleInRadians = (angleInDegrees * Math.PI) / 180.0;
            return {
                x: center + r * Math.cos(angleInRadians),
                y: center + r * Math.sin(angleInRadians)
            };
        };

        const startOuter = getCoords(startAngle, outerRadius);
        const endOuter = getCoords(endAngle, outerRadius);
        const startInner = getCoords(startAngle, innerRadius);
        const endInner = getCoords(endAngle, innerRadius);

        const largeArcFlag = sliceAngle > 180 ? 1 : 0;

        const pathData = [
            `M ${startOuter.x} ${startOuter.y}`,
            `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${endOuter.x} ${endOuter.y}`,
            `L ${endInner.x} ${endInner.y}`,
            `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${startInner.x} ${startInner.y}`,
            `Z`
        ].join(' ');

        // Calculate explode transform
        const midAngle = startAngle + sliceAngle / 2;
        const explodeDistance = 8;
        const tx = Math.cos(Math.PI * midAngle / 180) * explodeDistance;
        const ty = Math.sin(Math.PI * midAngle / 180) * explodeDistance;

        return {
            ...item,
            path: pathData,
            transform: `translate(${tx}, ${ty})`
        };
    });

    return (
        <div className="bg-[#18181b] p-6 rounded-xl border border-white/10 h-[500px] flex flex-col md:flex-row items-center justify-center gap-12 relative overflow-hidden group/container transition-colors duration-500">
            {/* Checks/Grid Pattern Background */}
            <div className="absolute inset-0 pointer-events-none opacity-20"
                style={{
                    backgroundImage: `
                        linear-gradient(to right, #52525b 1px, transparent 1px),
                        linear-gradient(to bottom, #52525b 1px, transparent 1px)
                    `,
                    backgroundSize: '24px 24px',
                    maskImage: 'radial-gradient(circle at center, black 40%, transparent 100%)'
                }}
            />

            {/* Background Tech Rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                <div className="w-[320px] h-[320px] border border-white/5 rounded-full absolute animate-[spin_60s_linear_infinite]" />
                <div className="w-[260px] h-[260px] border border-white/5 border-dashed rounded-full absolute animate-[spin_40s_linear_infinite_reverse]" />
            </div>

            <h4 className="absolute top-6 left-0 w-full text-center text-sm font-medium text-zinc-400 uppercase tracking-wider z-10">
                Student Attendance Tracking Methods
            </h4>

            {/* Interactive Donut Chart */}
            <div className="relative w-[300px] h-[300px] flex-shrink-0 mt-8 md:mt-0 z-10">
                <svg width="100%" height="100%" viewBox={`0 0 ${size} ${size}`} className="overflow-visible drop-shadow-2xl">
                    {/* Background Track */}
                    <circle cx={center} cy={center} r={innerRadius + (outerRadius - innerRadius) / 2} fill="none" stroke="#27272a" strokeWidth={outerRadius - innerRadius} className="opacity-50" />

                    {slices.map((slice, i) => (
                        <path
                            key={i}
                            d={slice.path}
                            fill={slice.color}
                            stroke="none"
                            className="transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] cursor-pointer hover:opacity-100"
                            style={{
                                transform: activeIndex === i ? slice.transform : 'translate(0,0)',
                                opacity: activeIndex === null || activeIndex === i ? 1 : 0.3,
                                filter: activeIndex === i ? `drop-shadow(0 0 8px ${slice.color})` : 'none'
                            }}
                            onMouseEnter={() => setActiveIndex(i)}
                            onMouseLeave={() => setActiveIndex(null)}
                        />
                    ))}

                    {/* Inner Deco Ring */}
                    <circle cx={center} cy={center} r={innerRadius - 8} fill="none" stroke="#52525b" strokeWidth="1" strokeDasharray="2 4" className="opacity-30" />
                </svg>

                {/* Center Content */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center flex flex-col items-center justify-center">
                        <div className={`transition-all duration-300 ${activeIndex !== null ? 'opacity-100 translate-y-0' : 'opacity-100'}`}>
                            {activeIndex !== null ? (
                                <>
                                    <span className="text-5xl font-bold text-white tracking-tighter tabular-nums leading-none">
                                        {data[activeIndex].value}<span className="text-2xl text-zinc-500">%</span>
                                    </span>
                                    <span className="text-[10px] text-zinc-400 font-mono mt-2 uppercase tracking-widest bg-zinc-900/80 px-2 py-0.5 rounded border border-zinc-800">
                                        {data[activeIndex].label.split(' ')[0]}
                                    </span>
                                </>
                            ) : (
                                <span className="text-zinc-600 font-mono text-xs uppercase tracking-widest animate-pulse">Select<br />Data</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Legend - Sleek List */}
            <div className="flex flex-col gap-2 min-w-[200px] z-10">
                {data.map((item, i) => (
                    <div
                        key={i}
                        className={`flex items-center justify-between group cursor-pointer p-3 rounded-lg border transition-all duration-300 ${activeIndex === i ? 'bg-zinc-800/80 border-zinc-600 translate-x-2 shadow-lg' : 'bg-transparent border-transparent hover:bg-zinc-800/30 hover:border-zinc-800/50'}`}
                        onMouseEnter={() => setActiveIndex(i)}
                        onMouseLeave={() => setActiveIndex(null)}
                    >
                        <div className="flex items-center gap-3">
                            <div
                                className={`w-1.5 h-1.5 rounded-full shadow-[0_0_8px_currentColor] transition-all duration-300 ${activeIndex === i ? 'scale-150' : 'opacity-70'}`}
                                style={{ backgroundColor: item.color, color: item.color }}
                            ></div>
                            <span className={`text-sm transition-colors ${activeIndex === i ? 'text-white font-medium' : 'text-zinc-400'}`}>
                                {item.label}
                            </span>
                        </div>
                        <span className={`font-mono text-xs transition-opacity ${activeIndex === i ? 'text-white opacity-100' : 'text-zinc-600'}`}>
                            {item.value}%
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )
}

const ScatterPlot = () => {
    // Points based on Image 1
    const points = [
        { name: "Current % Display", x: 2, y: 5, type: 'mvp' },
        { name: "Buffer Calculator", x: 3, y: 5, type: 'mvp' },
        { name: "Smart Alerts", x: 3, y: 4, type: 'mvp' },
        { name: "Peer Comparison", x: 2, y: 2, type: 'nice' },
        { name: "Visual Calendar", x: 4, y: 4, type: 'phase2' },
        { name: "In app Assignment", x: 4, y: 3, type: 'phase2' },
    ];

    const getColor = (t: string) => {
        if (t === 'mvp') return 'bg-[#34a853] shadow-[0_0_10px_rgba(52,168,83,0.4)]'; // Google Green
        if (t === 'nice') return 'bg-[#ea4335] shadow-[0_0_10px_rgba(234,67,53,0.4)]'; // Google Red
        return 'bg-[#fbbc04] shadow-[0_0_10px_rgba(251,188,4,0.4)]'; // Google Yellow
    }

    // Interaction State
    const [mousePos, setMousePos] = useState({ x: -1, y: -1 });
    const graphRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!graphRef.current) return;
        const rect = graphRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = 100 - ((e.clientY - rect.top) / rect.height) * 100; // Invert Y
        setMousePos({ x, y });
    };

    const handleMouseLeave = () => {
        setMousePos({ x: -1, y: -1 });
    };

    return (
        // Removed overflow-hidden to allow tooltips to extend beyond container if needed
        <div className="bg-[#18181b] p-6 rounded-xl border border-white/10 text-white w-full h-[500px] flex flex-col relative">
            <div className="text-center mb-4 relative z-10">
                <h4 className="text-lg font-bold text-white tracking-tight">Decision Matrix: Feature Impact vs Effort</h4>
                <div className="flex justify-center gap-6 mt-3 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                    <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-[#34a853]"></div> MVP</div>
                    <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-[#ea4335]"></div> Nice-to-have</div>
                    <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-[#fbbc04]"></div> Phase 2</div>
                </div>
            </div>

            <div
                className="relative flex-1 border-l border-b border-zinc-700 ml-12 mb-8 mt-6 cursor-crosshair"
                ref={graphRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
            >
                {/* Y Axis Title - Vertical Left (Rotated) - Centered on Axis with Mask */}
                <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 -rotate-90 text-xs font-mono text-zinc-500 uppercase tracking-widest whitespace-nowrap bg-[#18181b] px-4 z-10">
                    User Value (1-5)
                </div>

                {/* Grid Lines */}
                {[1, 2, 3, 4, 5].map(i => (
                    <React.Fragment key={i}>
                        {/* Horizontal Lines */}
                        <div className="absolute left-0 w-full border-t border-zinc-800 border-dashed" style={{ bottom: `${(i - 1) * 25}%` }}></div>
                        {/* Vertical Lines */}
                        <div className="absolute bottom-0 h-full border-r border-zinc-800 border-dashed" style={{ left: `${(i - 1) * 25}%` }}></div>

                        {/* Y Axis Labels */}
                        <div className="absolute -left-8 text-xs font-mono text-zinc-500" style={{ bottom: `${(i - 1) * 25}%`, transform: 'translateY(50%)' }}>{i}</div>
                        {/* X Axis Labels */}
                        <div className="absolute -bottom-8 text-xs font-mono text-zinc-500" style={{ left: `${(i - 1) * 25}%`, transform: 'translateX(-50%)' }}>{i}</div>
                    </React.Fragment>
                ))}

                {/* Crosshair Cursor */}
                {mousePos.x >= 0 && (
                    <>
                        <div className="absolute bg-blue-500/30 w-px h-full pointer-events-none transition-opacity" style={{ left: `${mousePos.x}%` }}></div>
                        <div className="absolute bg-blue-500/30 h-px w-full pointer-events-none transition-opacity" style={{ bottom: `${mousePos.y}%` }}></div>
                        <div className="absolute text-[9px] font-mono text-blue-400 pointer-events-none px-1 bg-black/80 rounded" style={{ left: `${mousePos.x}%`, bottom: '0', transform: 'translateX(-50%) translateY(100%)' }}>
                            {Math.round((mousePos.x / 25 + 1) * 10) / 10}
                        </div>
                        <div className="absolute text-[9px] font-mono text-blue-400 pointer-events-none px-1 bg-black/80 rounded" style={{ bottom: `${mousePos.y}%`, left: '0', transform: 'translateY(50%) translateX(-100%)' }}>
                            {Math.round((mousePos.y / 25 + 1) * 10) / 10}
                        </div>
                    </>
                )}

                {/* Threshold Lines (Center) */}
                <div className="absolute left-0 w-full border-t border-zinc-600/50 border-dashed" style={{ bottom: '50%' }}></div>
                <div className="absolute bottom-0 h-full border-r border-zinc-600/50 border-dashed" style={{ left: '50%' }}></div>

                {/* Points */}
                {points.map((p, i) => (
                    <div
                        key={i}
                        // Reduced hit area to w-5 h-5 (20px) to prevent accidental hover from outside
                        className="absolute w-5 h-5 z-20 hover:z-50 cursor-pointer group flex items-center justify-center"
                        style={{
                            left: `${(p.x - 1) * 25}%`,
                            bottom: `${(p.y - 1) * 25}%`,
                            transform: 'translate(-50%, 50%)'
                        }}
                    >
                        {/* Visual Dot */}
                        <div className={`w-4 h-4 rounded-full ${getColor(p.type)} transition-all duration-300 group-hover:scale-125 flex items-center justify-center shadow-lg relative z-10`}>
                            <div className="w-1.5 h-1.5 bg-white rounded-full opacity-60"></div>
                        </div>

                        {/* Tooltip - Positioned BELOW the point with UPWARD arrow */}
                        <div className="absolute top-full mt-3 left-1/2 -translate-x-1/2 whitespace-nowrap z-50 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-200 transform -translate-y-2 group-hover:translate-y-0">
                            <div className="bg-zinc-800 border border-zinc-700 text-white text-xs px-3 py-2 rounded-lg shadow-xl flex flex-col gap-0.5 items-center relative">
                                {/* Triangle arrow - Pointing UP */}
                                <div className="w-2 h-2 bg-zinc-800 border-l border-t border-zinc-700 absolute -top-1.5 left-1/2 -translate-x-1/2 rotate-45"></div>

                                <span className="font-medium relative z-10">{p.name}</span>
                                <span className="text-[9px] text-zinc-400 font-mono relative z-10">Val: {p.y} | Eff: {p.x}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* X Axis Title */}
            <div className="text-center text-xs font-medium text-zinc-500 uppercase tracking-widest mt-2">Dev Effort (1-5)</div>
        </div>
    )
}

const ResearchVisuals = () => {
    const [activeTab, setActiveTab] = useState<'methods' | 'matrix'>('methods');

    return (
        <div className="w-full mt-8">
            <div className="flex gap-2 mb-4 bg-zinc-900/50 p-1 rounded-lg w-fit border border-line">
                <button
                    onClick={() => setActiveTab('methods')}
                    className={`px-4 py-2 rounded-md text-xs font-medium transition-all duration-300 ${activeTab === 'methods' ? 'bg-zinc-800 text-white shadow-lg border border-zinc-700' : 'text-zinc-500 hover:text-zinc-300 border border-transparent'}`}
                >
                    Tracking Methods
                </button>
                <button
                    onClick={() => setActiveTab('matrix')}
                    className={`px-4 py-2 rounded-md text-xs font-medium transition-all duration-300 ${activeTab === 'matrix' ? 'bg-zinc-800 text-white shadow-lg border border-zinc-700' : 'text-zinc-500 hover:text-zinc-300 border border-transparent'}`}
                >
                    Decision Matrix
                </button>
            </div>

            <div className="animate-fade-in relative group">
                <div className="relative">
                    {activeTab === 'methods' ? <PieChart /> : <ScatterPlot />}
                </div>
            </div>
        </div>
    )
}


// --- Main Component ---

const TimelineItem = ({ label, title, desc, tags, children }: { label: string; title: string; desc: React.ReactNode; tags: string[], children?: React.ReactNode }) => (
    <div className="group relative grid grid-cols-1 md:grid-cols-12 border-x border-b border-line bg-background/60 backdrop-blur-sm hover:bg-surfaceHighlight/30 transition-colors">

        {/* Left Column (Metadata) */}
        <div className="md:col-span-4 p-8 md:p-12 md:border-r border-line flex flex-col justify-start">
            <div className="flex items-center gap-3 mb-2">
                {/* Standardized Active State Color */}
                <div className="w-2 h-2 rounded-full bg-accent shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                <span className="font-mono text-xs uppercase tracking-widest text-accent">{label}</span>
            </div>
        </div>

        {/* Right Column (Content) */}
        <div className="md:col-span-8 p-8 md:p-12">
            <h3 className="text-xl md:text-2xl font-display font-medium text-white mb-6">{title}</h3>

            {/* Description allows for React Nodes now */}
            <div className="text-secondary leading-relaxed mb-8 max-w-2xl">
                {desc}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-3 mb-6">
                {tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 rounded-full border border-line bg-surface text-xs text-zinc-400">
                        {tag}
                    </span>
                ))}
            </div>

            {/* Visual Attachment Slot */}
            {children}
        </div>
    </div>
);

export const SectionResearch = () => {
    return (
        <section id="research" className="bg-transparent border-b border-line scroll-mt-24">
            <div className="max-w-7xl mx-auto relative z-10 w-full">

                {/* Section Header */}
                <div className="p-8 md:p-20 border-t border-x border-b border-line bg-background/50 backdrop-blur-sm">
                    <div className="max-w-3xl">
                        <h2 className="text-4xl md:text-5xl font-display font-medium mb-6">Research & Context</h2>
                        <p className="text-lg text-zinc-400">
                            Uncovering the hidden anxiety triggers within daily academic routines that lead to critical decision fatigue.
                        </p>
                    </div>
                </div>

                {/* Timeline Layout */}
                <div className="flex flex-col">
                    <TimelineItem
                        label="Understand Problem"
                        title="Decoding Decision Fatigue"
                        desc="Investigating the underlying cognitive load students face when attempting to balance urgent health needs against rigid academic metrics."
                        tags={['Cognitive Science', 'Workflow Analysis', 'Student Interviews']}
                    />

                    <TimelineItem
                        label="Pattern and Insights"
                        title='The "Behavioral" Angle (Focus on User Actions)'
                        desc={
                            <ul className="space-y-4">
                                <li className="flex gap-3">
                                    <span className="text-accent font-bold">01.</span>
                                    <span><strong className="text-white">The Calculation Burden:</strong> Students waste cognitive resources on manual "mental math" instead of academic focus.</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="text-accent font-bold">02.</span>
                                    <span><strong className="text-white">The Health Compromise:</strong> A recurring pattern of prioritizing attendance over recovery due to lack of safety clarity.</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="text-accent font-bold">03.</span>
                                    <span><strong className="text-white">The "Blind Spot" Defense:</strong> A significant segment of users ignore tracking entirely to avoid the stress of complex calculation.</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="text-accent font-bold">04.</span>
                                    <span><strong className="text-white">Reactive Management:</strong> Students only address attendance when it reaches a crisis point, lacking proactive warning systems.</span>
                                </li>
                            </ul>
                        }
                        tags={['Pattern Recognition', 'Pain Point Mapping', 'Insight Synthesis']}
                    >
                        {/* Attached Interactive Visuals */}
                        <ResearchVisuals />
                    </TimelineItem>

                    <TimelineItem
                        label="Design Decision"
                        title="The Design Synthesis"
                        desc={
                            <ul className="space-y-4">
                                <li className="flex gap-3">
                                    <span className="text-accent font-bold">01.</span>
                                    <span><strong className="text-white">Action-Oriented Data:</strong> Transforming abstract percentages into tangible "Days Remaining" counters to match the user's natural mental model</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="text-accent font-bold">02.</span>
                                    <span><strong className="text-white">Ecosystem Consistency:</strong> Architecting a native integration within Google Classroom to eliminate the friction of third-party adoption and learning curves</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="text-accent font-bold">03.</span>
                                    <span><strong className="text-white">The Predictive Pivot:</strong> Transitioning the core utility from raw percentage calculation to actionable "Safe-to-Miss" insights.</span>
                                </li>
                            </ul>
                        }
                        tags={['Material Design 3', 'System Integration', 'Predictive UX']}
                    />
                </div>
            </div>
        </section>
    );
};