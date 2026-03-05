import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Clock, ShieldPlus, Wrench, Cpu } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const implantFeatures = [
    { id: 1, title: 'Full Mouth Replacement', subtitle: 'in 72 Hours', desc: 'Complete restoration of your teeth in just three days, minimizing downtime and giving you an immediate beautiful smile.', icon: Clock },
    { id: 2, title: 'All-on-4 Implants', subtitle: 'Secure & Stable', desc: 'A revolutionary technique using just four strategically placed implants to support an entire arch of teeth.', icon: ShieldPlus },
    { id: 3, title: 'Full Mouth Recon.', subtitle: 'Complete Overhaul', desc: 'Comprehensive treatment addressing severe dental issues, restoring both function and aesthetics seamlessly.', icon: Wrench },
    { id: 4, title: 'State-of-the-art Tech', subtitle: 'Precision Surgery', desc: 'Utilizing 3D imaging and computer-guided surgery for exact placement and optimal long-term success.', icon: Cpu },
];

export default function AdvancedImplants() {
    const container = useRef();

    useGSAP(() => {
        // Fade in text statement at the bottom
        gsap.from('.natural-statement', {
            scale: 0.8,
            opacity: 0,
            duration: 1,
            ease: 'back.out(1.5)',
            scrollTrigger: {
                trigger: '.natural-statement',
                start: 'top 80%',
            }
        });

        // Stagger implant feature cards
        const cards = gsap.utils.toArray('.implant-card');
        cards.forEach((card, i) => {
            gsap.from(card, {
                x: 100,
                opacity: 0,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                }
            });
        });

    }, { scope: container });

    return (
        <section ref={container} className="relative bg-[#050505] text-white pt-32 pb-40 overflow-hidden font-sans min-h-[150vh] implant-container">

            {/* Background Tech Details */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-[#050505] to-[#050505] z-0 pointer-events-none"></div>

            <div className="container mx-auto px-6 max-w-7xl relative z-10">

                <div className="flex flex-col lg:flex-row gap-20">

                    {/* Left Column (Sticky on Desktop) */}
                    <div className="lg:w-1/2 relative">
                        <div className="implant-text-left sticky top-0 lg:h-screen flex flex-col justify-center max-w-lg py-20">
                            <div className="inline-flex items-center gap-2 text-primary font-bold tracking-widest text-sm uppercase mb-6 bg-primary/10 px-4 py-2 rounded-full w-fit">
                                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                                Specialized Care
                            </div>

                            <h2 className="text-5xl md:text-6xl font-black heading-text tracking-tighter leading-[1.1] mb-8">
                                ADVANCED <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">IMPLANT</span> <br />
                                SERVICES
                            </h2>

                            <div className="border-l-2 border-primary/30 pl-6 space-y-6">
                                <p className="text-xl text-gray-400 leading-relaxed font-light">
                                    Under the expert guidance of <strong className="text-white">Dr. Sunny Singh Ahluwalia</strong>, an Oral & Maxillofacial Surgeon.
                                </p>

                                <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-2xl w-fit">
                                    <div className="text-4xl font-black text-primary">22+</div>
                                    <div className="text-sm font-bold text-gray-400 uppercase tracking-widest leading-tight">
                                        Years of <br /> Experience
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column (Scrolling Cards) */}
                    <div className="lg:w-1/2 py-10 lg:py-32 space-y-8 relative">

                        {implantFeatures.map((feature, i) => {
                            const Icon = feature.icon;
                            return (
                                <div key={feature.id} className="implant-card relative group">
                                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-600 rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>

                                    <div className="relative bg-[#111] border border-white/5 p-8 md:p-10 rounded-3xl flex flex-col md:flex-row gap-8 items-start hover:border-primary/50 transition-colors duration-500 overflow-hidden">

                                        {/* Giant background number overlay */}
                                        <div className="absolute -right-4 -bottom-10 text-[10rem] font-black text-white/[0.02] select-none pointer-events-none">
                                            0{i + 1}
                                        </div>

                                        <div className="w-16 h-16 shrink-0 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                                            <Icon className="w-8 h-8" />
                                        </div>

                                        <div className="relative z-10">
                                            <h3 className="text-2xl font-bold mb-1 text-white">{feature.title}</h3>
                                            <p className="text-primary font-bold text-sm tracking-wider uppercase mb-4">{feature.subtitle}</p>
                                            <p className="text-gray-400 leading-relaxed font-medium">
                                                {feature.desc}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}

                    </div>

                </div>

                {/* Bottom Statement Section */}
                <div className="natural-statement mt-32 text-center max-w-4xl mx-auto">
                    <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent mb-16"></div>

                    <h2 className="text-3xl md:text-5xl font-light text-gray-300 leading-tight">
                        These implants are designed to <span className="font-bold text-white relative inline-block">
                            look, feel, and function
                            <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary opacity-50" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
                            </svg>
                        </span> <br className="hidden md:block" /> like natural teeth.
                    </h2>
                </div>

            </div>
        </section>
    );
}
