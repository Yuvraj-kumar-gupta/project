import React from 'react';
import { Badge } from './UI';
import { Command } from 'lucide-react';

const StatCard = ({ label, value, trend }: { label: string; value: string; trend: string }) => (
  <div className="h-full p-8 flex flex-col justify-between bg-background hover:bg-surfaceHighlight/30 transition-all duration-300 group relative hover:scale-[1.03] hover:shadow-2xl hover:z-10">
    <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 rounded-full bg-green-500 transition-all duration-300 group-hover:bg-green-400 group-hover:shadow-[0_0_15px_rgba(74,222,128,0.8)]"></div>
        <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest group-hover:text-zinc-400 transition-colors">{label}</span>
    </div>
    <div>
        <div className="text-3xl md:text-4xl font-display font-medium mb-1 group-hover:text-white transition-colors">{value}</div>
        <div className="text-sm text-zinc-500 group-hover:text-zinc-400 transition-colors">{trend}</div>
    </div>
  </div>
);

export const SectionIntro = () => {
  return (
    <section id="intro" className="min-h-screen flex flex-col pt-20 md:pt-0 border-b border-line relative overflow-hidden">
      <div className="flex-1 flex flex-col items-center justify-center max-w-7xl mx-auto border-x border-line px-4 w-full mb-12 md:mb-0 text-center relative z-10">
         
         <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-line mb-8 animate-fade-in-up">
            <Badge>EdTech Case Study</Badge>
            <span className="text-xs text-zinc-400">M3 Design System</span>
         </div>

         <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-medium tracking-tighter text-white mb-8 leading-[1.1] max-w-5xl">
            Google Classroom:<br />Predictive Attendance Dashboard
         </h1>

         <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Empowering students with real-time attendance insights and predictive "buffer" calculations directly within their existing learning workflow.
         </p>

         {/* Prompt Bar Aesthetic for Role/Timeline */}
         <div className="w-full max-w-3xl mx-auto relative group mb-12 md:mb-24">
            <div className="absolute -inset-1 bg-gradient-to-r from-zinc-700 to-zinc-800 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            
            <div className="relative bg-surface border border-line rounded-xl p-2 flex flex-col md:flex-row items-center gap-2 shadow-2xl overflow-hidden">
                {/* Beam Effect */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 animate-scan-right blur-sm"></div>
                </div>

                <div className="flex-1 w-full flex items-center gap-4 px-4 py-3 md:py-2 relative z-10">
                    <Command className="text-zinc-500" size={20} />
                    <div className="h-4 w-px bg-line"></div>
                    <div className="text-left">
                        <div className="text-xs text-zinc-500 uppercase tracking-wider">Role</div>
                        <div className="text-sm font-medium text-white">Product Designer</div>
                    </div>
                </div>
                 <div className="hidden md:block h-8 w-px bg-line relative z-10"></div>
                <div className="flex-1 w-full flex items-center gap-4 px-4 py-3 md:py-2 border-t md:border-t-0 border-line relative z-10">
                    <div className="text-left">
                        <div className="text-xs text-zinc-500 uppercase tracking-wider">Timeline</div>
                        <div className="text-sm font-medium text-white">10 Weeks</div>
                    </div>
                </div>
                 <div className="hidden md:block h-8 w-px bg-line relative z-10"></div>
                 <a 
                    href="https://www.figma.com/proto/VUvuJ9YRf9PWB0e08wjpHf/Self-attendance-feature?node-id=58122-8014&t=rPyFsfwIa5Zwu2EY-1" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full md:w-auto px-6 py-3 bg-white text-black font-medium rounded-lg hover:bg-zinc-200 transition-colors text-center relative z-10"
                 >
                    View Prototype
                 </a>
            </div>
         </div>
      </div>

      {/* Grid Layout Cards (Matching Image 1 Bottom) */}
      <div className="w-full max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 bg-line gap-px border-t border-x border-line relative z-0">
             <div className="bg-background">
                 <StatCard label="Efficiency" value="48% Drop" trend="In Student Anxiety" />
             </div>
             <div className="bg-background">
                 <StatCard label="Value Rating" value="75%" trend="Extremely Valuable" />
             </div>
             <div className="bg-background">
                 <StatCard label="Business/Product" value="100%" trend="Ecosystem Fit (M3)" />
             </div>
        </div>
      </div>
    </section>
  );
};