import React from 'react';
import { SectionTitle, Badge } from './UI';
import { ArrowRight, Briefcase, Linkedin, Mail } from 'lucide-react';

export const SectionConclusion = () => {
    const emailSubject = encodeURIComponent("Project Inquiry");
    const emailBody = encodeURIComponent("Hi Yuvraj,\n\nI came across your portfolio and I'm interested in your services. Can we schedule a meeting?\n\nRegards,\n[Name]");
    const mailtoLink = `mailto:Yuvrajkumar0221@gmail.com?subject=${emailSubject}&body=${emailBody}`;

    return (
        <section id="conclusion" className="bg-transparent border-t border-line relative scroll-mt-24">
            <div className="max-w-7xl mx-auto border-x border-line py-20 px-4 relative z-10 w-full">
                <SectionTitle number="05" title="Conclusion & Future" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
                    <div className="bg-background/50 backdrop-blur-sm p-6 rounded-xl border border-line">
                        <p className="text-xl text-secondary leading-relaxed mb-8">
                            This project began with a simple observation of student anxiety and evolved into a robust decision support system. By integrating directly into the Google Classroom ecosystem, the solution didn't just digitize a manual task, it fundamentally changed the user’s relationship with academic compliance.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <Badge>AI Optimization</Badge>
                            <Badge>Predictive Analytics</Badge>
                            <Badge>System Success</Badge>
                        </div>
                    </div>

                    <div className="bg-surface border border-line rounded-xl p-8 shadow-2xl">
                        <h4 className="text-lg font-medium mb-6">Upcoming Roadmap</h4>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-12 text-sm text-zinc-500 font-mono pt-1">01</div>
                                <div>
                                    <h5 className="text-primary font-medium">Stakeholder Alignment</h5>
                                    <p className="text-sm text-zinc-500 mt-1">Parent & Faculty Portals, Smart Absence Planner</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-12 text-sm text-zinc-500 font-mono pt-1">02</div>
                                <div>
                                    <h5 className="text-primary font-medium">Scaling Intelligence</h5>
                                    <p className="text-sm text-zinc-500 mt-1">Correlation Insights, Cross-Platform Scaling</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-12 text-sm text-zinc-500 font-mono pt-1">03</div>
                                <div>
                                    <h5 className="text-primary font-medium">The AI Horizon</h5>
                                    <p className="text-sm text-zinc-500 mt-1">Algorithmic Optimization using AI</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Final CTA / Contact */}
                <div className="relative rounded-2xl overflow-hidden bg-surfaceHighlight border border-line p-12 md:p-24 text-center">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800/50 via-transparent to-transparent pointer-events-none"></div>

                    <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 relative z-10">Thanks for reading.</h2>
                    <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto relative z-10">
                        I'm currently open to new opportunities in Product Design.
                    </p>

                    <a
                        href="https://yuvi-me.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-10 inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-medium hover:bg-zinc-200 transition-colors"
                    >
                        Get in Touch <ArrowRight size={18} />
                    </a>

                    <div className="mt-16 flex justify-center gap-8 relative z-10">
                        <a
                            href="https://www.linkedin.com/in/yuvrajgupta0221"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-zinc-500 hover:text-white transition-colors"
                            aria-label="LinkedIn"
                        >
                            <Linkedin />
                        </a>
                        <a
                            href="https://www.upwork.com/freelancers/~01f2a01dd44b738e84?mp_source=share"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-zinc-500 hover:text-white transition-colors"
                            aria-label="Upwork"
                        >
                            <Briefcase />
                        </a>
                        <a
                            href={mailtoLink}
                            className="text-zinc-500 hover:text-white transition-colors"
                            aria-label="Email"
                        >
                            <Mail />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};