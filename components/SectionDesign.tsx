import React, { useState, useRef, useEffect } from 'react';
import { Check, X, Database, Play, GitBranch, ArrowRight, MousePointerClick, FileText, Smartphone } from 'lucide-react';

// --- Types & Data ---

type NodeType = 'start' | 'process' | 'decision' | 'data' | 'input';

interface FlowNode {
    id: string;
    label: string;
    type: NodeType;
    next?: string[]; // IDs of possible next nodes
}

const flowData: Record<string, FlowNode> = {
    // Main Trunk
    'start': { id: 'start', label: 'Launch app', type: 'start', next: ['menu'] },
    'menu': { id: 'menu', label: 'Menu', type: 'process', next: ['attendance'] },
    'attendance': { id: 'attendance', label: 'Attendance', type: 'process', next: ['select_tab'] },
    'select_tab': { id: 'select_tab', label: 'Select Main tab', type: 'decision', next: ['home', 'insights', 'manage'] },

    // Branch 1: Home / My Classes
    'home': { id: 'home', label: 'My Classes / Home', type: 'process', next: ['load_timetable'] },
    'load_timetable': { id: 'load_timetable', label: "Load today's timetable", type: 'data', next: ['check_classes'] },
    'check_classes': { id: 'check_classes', label: "Check today's Classes", type: 'process', next: ['extra_class'] },
    'extra_class': { id: 'extra_class', label: 'Extra class?', type: 'decision', next: ['yes_extra', 'no_extra'] },

    // Extra Class Logic
    'yes_extra': { id: 'yes_extra', label: '+ Extra class subject', type: 'input', next: ['save_entry'] },
    'no_extra': { id: 'no_extra', label: 'Choose status: Attend / Miss / Off', type: 'input', next: ['save_entry'] },
    'save_entry': { id: 'save_entry', label: 'Save entry', type: 'input', next: ['update_log'] },
    'update_log': { id: 'update_log', label: 'Update attendance log', type: 'data', next: ['process_reflect'] },
    'process_reflect': { id: 'process_reflect', label: 'Process & Reflect in Insights', type: 'process', next: ['exit'] },

    // Branch 2: Insights
    'insights': { id: 'insights', label: 'Insights', type: 'process', next: ['fetch_history'] },
    'fetch_history': { id: 'fetch_history', label: 'Fetch full attendance history', type: 'data', next: ['display_records'] },
    'display_records': { id: 'display_records', label: 'Display: Weekly & Records', type: 'process', next: ['edit_records'] },
    'edit_records': { id: 'edit_records', label: 'Edit Records', type: 'process', next: ['exit'] },

    // Branch 3: Manage Courses
    'manage': { id: 'manage', label: 'Manage Courses', type: 'process', next: ['load_course_list'] },
    'load_course_list': { id: 'load_course_list', label: 'Load course list & settings', type: 'data', next: ['add_edit'] },
    'add_edit': { id: 'add_edit', label: 'Add new or Edit?', type: 'decision', next: ['add_course', 'edit_course'] },
    'add_course': { id: 'add_course', label: 'Course name, code, rule', type: 'process', next: ['save_changes'] },
    'edit_course': { id: 'edit_course', label: 'Modify course, timetable', type: 'process', next: ['save_changes'] },
    'save_changes': { id: 'save_changes', label: 'Save changes', type: 'input', next: ['store_profile'] },
    'store_profile': { id: 'store_profile', label: 'Store to profile', type: 'data', next: ['reflect_insight'] },
    'reflect_insight': { id: 'reflect_insight', label: 'Reflect in Insight section', type: 'process', next: ['exit'] },

    // Exit
    'exit': { id: 'exit', label: 'Exit / close app', type: 'start', next: [] }
};

// --- Styles Helper ---

const getNodeStyles = (type: NodeType, isActive: boolean) => {
    const base = "transition-all duration-300 flex items-center justify-center text-center text-sm font-medium p-4 relative cursor-pointer backdrop-blur-md";
    const activeEffect = isActive ? "scale-105 shadow-[0_0_30px_rgba(255,255,255,0.15)] ring-2 ring-white z-10" : "opacity-60 hover:opacity-100 hover:scale-105";

    switch (type) {
        case 'start':
            return `${base} ${activeEffect} rounded-full bg-zinc-800 border-2 border-zinc-600 text-zinc-300 min-w-[140px]`;
        case 'process':
            return `${base} ${activeEffect} rounded-lg bg-[#8b5cf6]/20 border-2 border-[#8b5cf6] text-[#e9d5ff] min-w-[160px]`;
        case 'data':
            return `${base} ${activeEffect} rounded-xl bg-[#eab308]/20 border-2 border-[#eab308] text-[#fef08a] min-w-[160px] flex-col gap-1`;
        case 'decision':
            // Diamond shape via clip-path or rotation would break text, using visual styling instead for reliability
            return `${base} ${activeEffect} transform rotate-0 bg-[#22c55e]/20 border-2 border-[#22c55e] text-[#bbf7d0] min-w-[160px] max-w-[160px] aspect-square rounded-[2rem]`;
        case 'input':
            return `${base} ${activeEffect} -skew-x-6 bg-[#3b82f6]/20 border-2 border-[#3b82f6] text-[#bfdbfe] min-w-[180px]`;
        default:
            return base;
    }
};

const NodeIcon = ({ type }: { type: NodeType }) => {
    switch (type) {
        case 'start': return <Play size={14} className="mr-2 fill-current" />;
        case 'data': return <Database size={16} className="mb-1 opacity-80" />;
        case 'decision': return <GitBranch size={20} className="mb-2 opacity-80" />;
        case 'input': return <MousePointerClick size={16} className="mr-2 opacity-80" />;
        default: return null;
    }
};

// --- Interactive Flow Component ---

const InteractiveFlow = () => {
    // Current Path stack (starts with just 'start')
    const [path, setPath] = useState<string[]>(['start']);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const handleNodeClick = (nodeId: string, levelIndex: number) => {
        // Special Loop Logic: Exit redirects to Select Tab
        if (nodeId === 'exit') {
            setPath(['start', 'menu', 'attendance', 'select_tab']);
            return;
        }

        // Logic:
        // 1. If I click a node in the 'Options' column, it gets added to path.
        // 2. If I click a node already in the path (previous steps), we cut the path back to there.

        // Check if node is already in the path
        const existingIndex = path.indexOf(nodeId);

        if (existingIndex !== -1) {
            // Clicked something already active. Truncate everything after it.
            setPath(path.slice(0, existingIndex + 1));
        } else {
            // It's a new node. Is it a child of the current leaf?
            const leafId = path[path.length - 1];
            const leaf = flowData[leafId];
            if (leaf && leaf.next?.includes(nodeId)) {
                setPath([...path, nodeId]);
            } else {
                // It might be a sibling of a node in the path (switching branches)
                // Find parent in the path whose children includes this nodeId
                // We search from end of path backwards
                for (let i = path.length - 2; i >= 0; i--) {
                    const parentId = path[i];
                    const parent = flowData[parentId];
                    if (parent.next?.includes(nodeId)) {
                        // Found it. Truncate path to parent, then add this node
                        const newP = path.slice(0, i + 1);
                        newP.push(nodeId);
                        setPath(newP);
                        return;
                    }
                }
            }
        }
    };

    // Auto-center effect
    useEffect(() => {
        if (scrollContainerRef.current) {
            const container = scrollContainerRef.current;
            // Find the last element (the newly added node)
            const nodes = container.querySelectorAll('[data-flow-node]');
            const lastNode = nodes[nodes.length - 1] as HTMLElement;

            if (lastNode) {
                // Calculate center position
                const containerWidth = container.offsetWidth;
                const nodeLeft = lastNode.offsetLeft;
                const nodeWidth = lastNode.offsetWidth;

                const targetScroll = nodeLeft - (containerWidth / 2) + (nodeWidth / 2);

                container.scrollTo({
                    left: targetScroll,
                    behavior: 'smooth'
                });
            }
        }
    }, [path]);

    return (
        <div className="w-full relative group">
            {/* Legend / Controls Overlay */}
            <div className="absolute top-4 left-4 z-20 flex gap-2 pointer-events-none">
                <div className="bg-zinc-900/90 backdrop-blur border border-white/10 px-3 py-1.5 rounded-full text-[10px] text-zinc-400 font-mono flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-zinc-600"></div> Start
                </div>
                <div className="bg-zinc-900/90 backdrop-blur border border-white/10 px-3 py-1.5 rounded-full text-[10px] text-zinc-400 font-mono flex items-center gap-2">
                    <div className="w-2 h-2 rounded bg-purple-500"></div> Process
                </div>
                <div className="bg-zinc-900/90 backdrop-blur border border-white/10 px-3 py-1.5 rounded-full text-[10px] text-zinc-400 font-mono flex items-center gap-2">
                    <div className="w-2 h-2 rounded-sm rotate-45 bg-green-500"></div> Decision
                </div>
            </div>

            {/* Main Scroll Container */}
            <div
                ref={scrollContainerRef}
                className="flex items-center gap-12 overflow-x-auto p-12 md:p-20 min-h-[400px] bg-[#121212] rounded-xl border border-white/5 cursor-grab active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
                style={{ scrollSnapType: 'x mandatory', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {/* Render Path Nodes */}
                {path.map((nodeId, index) => {
                    const node = flowData[nodeId];
                    const isLast = index === path.length - 1;

                    return (
                        <div key={nodeId} className="flex items-center shrink-0 gap-12">
                            {/* The Node */}
                            <div
                                data-flow-node
                                onClick={() => handleNodeClick(nodeId, index)}
                                className={getNodeStyles(node.type, true)}
                                style={{ scrollSnapAlign: 'center' }}
                            >
                                <NodeIcon type={node.type} />
                                <span className={node.type === 'input' ? 'skew-x-6 inline-block' : ''}>
                                    {node.label}
                                </span>

                                {/* Connector Line to next (if not last) */}
                                {!isLast && (
                                    <div className="absolute -right-12 top-1/2 w-12 h-0.5 bg-zinc-700 pointer-events-none"></div>
                                )}
                            </div>
                        </div>
                    );
                })}

                {/* Render Next Options (if available for the last node) */}
                {(() => {
                    const lastNodeId = path[path.length - 1];
                    const lastNode = flowData[lastNodeId];

                    if (lastNode && lastNode.next && lastNode.next.length > 0) {
                        return (
                            <div className="flex flex-col gap-4 shrink-0 animate-fade-in pl-8 border-l border-dashed border-zinc-700/50">
                                {lastNode.next.map(nextId => {
                                    const nextNode = flowData[nextId];
                                    return (
                                        <div
                                            key={nextId}
                                            onClick={() => handleNodeClick(nextId, path.length)}
                                            className={`${getNodeStyles(nextNode.type, false)} opacity-50 hover:opacity-100 scale-95 hover:scale-100`}
                                        >
                                            <NodeIcon type={nextNode.type} />
                                            <span className={nextNode.type === 'input' ? 'skew-x-6 inline-block' : ''}>
                                                {nextNode.label}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        )
                    }

                    // If End of Flow
                    if (lastNode && (!lastNode.next || lastNode.next.length === 0)) {
                        return (
                            <div className="shrink-0 flex items-center gap-2 text-zinc-600 font-mono text-xs uppercase tracking-widest animate-pulse">
                                <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full"></div>
                                End of Flow
                            </div>
                        )
                    }
                })()}

                {/* Spacer for scroll centering */}
                <div className="w-[50vw] shrink-0"></div>
            </div>

            <div className="absolute bottom-4 left-0 w-full text-center pointer-events-none">
                <p className="text-zinc-600 text-[10px] font-mono uppercase tracking-widest bg-black/50 inline-block px-3 py-1 rounded-full backdrop-blur-sm">
                    Interactive • Click nodes to expand
                </p>
            </div>
        </div>
    );
};


// --- Section Design Component ---

export const SectionDesign = () => {
    return (
        <section id="design" className="bg-transparent border-b border-line scroll-mt-24">
            <div className="max-w-7xl mx-auto border-x border-line py-20 px-8 md:px-20 w-full relative z-10">

                {/* Architecture Section */}
                <div className="flex flex-col gap-12 mb-20">
                    <div className="md:w-1/2">
                        <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight mb-6">Architecture</h2>
                        <p className="text-lg text-zinc-400 max-w-md">
                            Visualizing the application structure and user decision pathways.
                            The flow prioritizes minimizing steps to "Save Entry" while ensuring data integrity.
                        </p>
                    </div>

                    {/* Interactive Flow Container */}
                    <div className="w-full">
                        <InteractiveFlow />
                    </div>
                </div>

                <h3 className="text-2xl font-display font-medium mb-8">Design Audit</h3>

                {/* Comparison Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 bg-line gap-px border border-line">
                    {/* Before */}
                    <div className="bg-background p-10">
                        <div className="flex items-center gap-3 mb-6 text-red-400">
                            <div className="p-1.5 bg-red-500/10 rounded border border-red-500/20"><X size={16} /></div>
                            <h4 className="font-mono text-sm uppercase tracking-wide">Friction Points</h4>
                        </div>
                        <ul className="space-y-6">
                            <li className="flex gap-4 text-zinc-400">
                                <span className="font-mono text-red-500/50">01</span>
                                <p className="text-sm">Progress bars lack legends for color-coded segments, and static status labels are visually indistinguishable from interactive buttons.</p>
                            </li>
                            <li className="flex gap-4 text-zinc-400">
                                <span className="font-mono text-red-500/50">02</span>
                                <p className="text-sm">The "Head’s up: Attend 42 more!" alert uses red styling and high numbers, which can feel overwhelming and discouraging rather than motivating.</p>
                            </li>
                            <li className="flex gap-4 text-zinc-400">
                                <span className="font-mono text-red-500/50">03</span>
                                <p className="text-sm">Users must navigate through multiple cards and modals to mark a single "Absent" or "Off" status, which is frustrating for a daily repetitive task.</p>
                            </li>
                        </ul>
                    </div>

                    {/* After */}
                    <div className="bg-background p-10 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
                        <div className="flex items-center gap-3 mb-6 text-green-400">
                            <div className="p-1.5 bg-green-500/10 rounded border border-green-500/20"><Check size={16} /></div>
                            <h4 className="font-mono text-sm uppercase tracking-wide">Improvements</h4>
                        </div>
                        <ul className="space-y-6 relative z-10">
                            <li className="flex gap-4 text-zinc-400">
                                <span className="font-mono text-green-500/50">01</span>
                                <p className="text-sm">Add a clear legend for data visualizations and use distinct styling to separate informative labels from clickable elements.</p>
                            </li>
                            <li className="flex gap-4 text-zinc-400">
                                <span className="font-mono text-green-500/50">02</span>
                                <p className="text-sm">Reframe the data to focus on "Goal Progress" (e.g., "3 more classes to reach 75%") to encourage positive behavior and reduce academic anxiety.</p>
                            </li>
                            <li className="flex gap-4 text-zinc-400">
                                <span className="font-mono text-green-500/50">03</span>
                                <p className="text-sm">Implement "Quick Actions" or bulk-marking features on the home screen to allow users to update their entire daily schedule in seconds.</p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};