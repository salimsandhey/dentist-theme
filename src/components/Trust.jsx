import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Stethoscope, Users, Cpu, Smile, MapPin, Activity, HeartPulse, BookOpen, ShieldCheck, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const whyChooseUs = [
    { title: "Professional Services", desc: "Expert dental care tailored to your needs.", icon: Stethoscope },
    { title: "Experienced Staff", desc: "Highly qualified doctors and assistants.", icon: Users },
    { title: "Advanced Technology", desc: "State-of-the-art diagnostic and surgical tools.", icon: Cpu },
    { title: "Friendly Environment", desc: "A welcoming, stress-free clinic atmosphere.", icon: Smile },
    { title: "3 Cities Presence", desc: "Conveniently located across multiple cities.", icon: MapPin },
    { title: "OT Facility", desc: "Fully equipped Operation Theatre available.", icon: Activity },
    { title: "General Anesthesia", desc: "Providing safe and painless complex procedures.", icon: HeartPulse },
    { title: "Follow-Up Care", desc: "Comprehensive patient education and post-care.", icon: BookOpen }
];

const safetyProtocols = [
    { title: "10x Safety Protocol", desc: "Enhanced safety measures following WHO guidelines to ensure a fully sterile clinic environment." },
    { title: "Quality Assurance", desc: "Dedicated quality team ensuring the highest standards of dental care." },
    { title: "4 Step Sterilization", desc: "A strict sterilization process that ensures complete hygiene and safety." },
    { title: "Safety Equipment", desc: "Extensive PPE kits used by dentists and dental assistants." },
    { title: "Modern Equipment", desc: "Latest dental technology and continuously trained dentists." }
];

export default function Trust() {
    const container = useRef();

    useGSAP(() => {
        // We MUST use fromTo to prevent React Strict Mode bug which freezes stagger animations mid-way

        // Reveal Why Choose Us Grid
        gsap.fromTo('.feature-card',
            { y: 40, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.features-grid',
                    start: 'top 80%',
                }
            }
        );

        // Reveal Safety Section
        gsap.fromTo('.safety-header',
            { y: 30, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.safety-section',
                    start: 'top 80%',
                }
            }
        );

        gsap.fromTo('.safety-item',
            { x: -30, opacity: 0 },
            {
                x: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.15,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.safety-list',
                    start: 'top 80%',
                }
            }
        );

        // Animate the big badge image
        gsap.fromTo('.safety-badge-trigger',
            { scale: 0.8, opacity: 0 },
            {
                scale: 1,
                opacity: 1,
                duration: 1,
                ease: 'back.out(1.5)',
                scrollTrigger: {
                    trigger: '.safety-section',
                    start: 'top 60%',
                }
            }
        );

    }, { scope: container });

    return (
        <section ref={container} className="relative font-sans pt-20">

            {/* --- PART 1: WHY CHOOSE US (Clean Grid Design) --- */}
            <div className="bg-[#fafafa] py-20">
                <div className="container mx-auto px-6 max-w-7xl">

                    <div className="text-center mb-16 max-w-2xl mx-auto">
                        <p className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-sm mb-4">
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                            The Japjee Advantage
                        </p>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-[#111]">
                            WHY <span className="text-primary">CHOOSE</span> US?
                        </h2>
                    </div>

                    <div className="features-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {whyChooseUs.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={index}
                                    className="feature-card bg-white p-8 rounded-2xl border border-gray-100 hover:border-primary/30 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group"
                                >
                                    <div className="w-14 h-14 bg-gray-50 group-hover:bg-primary/10 rounded-xl flex items-center justify-center mb-6 transition-colors duration-300">
                                        <Icon className="w-7 h-7 text-gray-400 group-hover:text-primary transition-colors duration-300" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                                    <p className="text-gray-500 font-medium leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                </div>
            </div>

            {/* --- PART 2: PATIENT SAFETY (Dark Premium Section) --- */}
            <div className="safety-section bg-[#070707] text-white py-24 lg:py-32 relative overflow-hidden">
                {/* Abstract Background accents */}
                <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none"></div>

                <div className="container mx-auto px-6 max-w-7xl relative z-10">

                    <div className="flex flex-col lg:flex-row gap-16 items-center">

                        {/* Left side text / list */}
                        <div className="lg:w-1/2">
                            <div className="safety-header mb-12">
                                <p className="text-primary font-bold uppercase tracking-widest text-sm mb-4">World Class Standards</p>
                                <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white leading-tight">
                                    UNCOMPROMISING <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">PATIENT SAFETY</span>
                                </h2>
                            </div>

                            <div className="safety-list space-y-6">
                                {safetyProtocols.map((protocol, index) => (
                                    <div key={index} className="safety-item flex items-start gap-4">
                                        <div className="w-6 h-6 shrink-0 mt-1">
                                            <CheckCircle className="w-full h-full text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-gray-100 mb-1">{protocol.title}</h4>
                                            <p className="text-gray-400 font-medium leading-relaxed">{protocol.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right side Images / Graphics */}
                        <div className="lg:w-1/2 relative w-full aspect-square md:aspect-[4/3] lg:aspect-square flex items-center justify-center">

                            <div className="relative w-full h-full rounded-full border border-white/5 flex items-center justify-center p-8">
                                {/* Decorative spinning rings */}
                                <div className="absolute w-full h-full border border-white/5 rounded-full animate-spin-slow"></div>
                                <div className="absolute w-[80%] h-[80%] border-t border-primary/30 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '6s' }}></div>

                                {/* Main Graphic / Badge */}
                                <div className="safety-badge-trigger relative z-10 w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-[#111] to-[#050505] rounded-full border border-white/10 shadow-[0_0_80px_rgba(1,145,209,0.15)] flex flex-col items-center justify-center text-center p-8 border-t-primary/50">
                                    <ShieldCheck className="w-16 h-16 text-primary mb-4" />
                                    <div className="text-5xl font-black text-white leading-none tracking-tighter mb-2">10x</div>
                                    <div className="text-sm font-bold text-primary uppercase tracking-[0.2em]">Safety Protocol</div>
                                    <div className="absolute -bottom-4 bg-primary text-[#050505] font-black text-xs uppercase tracking-widest px-4 py-1.5 rounded-full z-20">
                                        WHO Guidelines
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>

        </section>
    );
}
