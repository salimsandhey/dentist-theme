import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Target, Eye, ShieldCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
    const container = useRef();

    useGSAP(() => {
        // Pin the left heading section
        ScrollTrigger.create({
            trigger: '.left-pinned',
            start: 'top 20%',
            end: 'bottom bottom',
            endTrigger: container.current,
            pin: true,
            pinSpacing: false
        });

        // Reveal animation for each right-side block
        const blocks = gsap.utils.toArray('.content-block');
        blocks.forEach((block) => {
            gsap.fromTo(block,
                { autoAlpha: 0, y: 100, filter: 'blur(10px)' },
                {
                    autoAlpha: 1,
                    y: 0,
                    filter: 'blur(0px)',
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: block,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });

    }, { scope: container });

    return (
        <section id="about" ref={container} className="relative bg-[#0d0d0d] text-white py-24 min-h-[150vh]">
            <div className="container mx-auto px-6 max-w-7xl flex flex-col md:flex-row gap-16 relative">

                {/* Left Side: Pinned Heading */}
                <div className="md:w-1/3 hidden md:block">
                    <div className="left-pinned relative z-10 pt-10">
                        <h2 className="text-5xl md:text-6xl font-black heading-text leading-tight tracking-tighter mb-4">
                            ABOUT <br />
                            <span className="text-primary border-b-4 border-primary pb-2">JAPJEE</span>
                        </h2>
                        <p className="text-gray-400 font-medium text-lg mt-6">
                            Scroll down to explore our story, mission, and vision.
                        </p>
                        {/* Animated scroll down indicator */}
                        <div className="w-8 h-12 border-2 border-gray-600 rounded-full mt-8 relative flex justify-center">
                            <div className="w-1.5 h-3 bg-primary rounded-full absolute top-2 animate-bounce"></div>
                        </div>
                    </div>
                </div>

                {/* Mobile Heading (non-pinned) */}
                <div className="md:hidden text-center mb-10">
                    <h2 className="text-4xl font-black leading-tight tracking-tighter mb-2">
                        ABOUT <span className="text-primary border-b-2 border-primary pb-1">JAPJEE</span>
                    </h2>
                </div>

                {/* Right Side: Scrolling Content Blocks */}
                <div className="md:w-2/3 md:ml-auto space-y-32 py-10">

                    {/* Block 1: About */}
                    <div className="content-block relative">
                        <div className="absolute -left-16 top-0 hidden lg:flex w-8 h-8 rounded-full bg-primary/20 items-center justify-center border border-primary text-primary">
                            <ShieldCheck className="w-4 h-4" />
                        </div>
                        <div className="hidden lg:block absolute -left-12 top-10 bottom-[-100px] w-px bg-gradient-to-b from-primary/50 to-transparent"></div>

                        <h3 className="text-3xl font-bold mb-6 flex items-center gap-4">
                            <span className="text-primary text-xl font-mono">01</span> The Clinic
                        </h3>
                        <p className="text-xl md:text-2xl font-light text-gray-300 leading-relaxed">
                            Japjee Family Dental Clinic is one of the most advanced dental clinics in Mohali. We understand the importance of good oral health and focus on providing personalized dental treatments based on each patient's unique needs.
                        </p>
                        <p className="text-lg text-gray-500 mt-6 leading-relaxed">
                            Our team includes highly skilled and experienced dentists who provide preventive care, routine check-ups, and specialized treatments in a comfortable and hygienic environment.
                        </p>
                    </div>

                    {/* Block 2: Mission */}
                    <div className="content-block relative">
                        <div className="absolute -left-16 top-0 hidden lg:flex w-8 h-8 rounded-full bg-primary/20 items-center justify-center border border-primary text-primary">
                            <Target className="w-4 h-4" />
                        </div>
                        <div className="hidden lg:block absolute -left-12 top-10 bottom-[-100px] w-px bg-gradient-to-b from-primary/50 to-transparent"></div>

                        <h3 className="text-3xl font-bold mb-6 flex items-center gap-4">
                            <span className="text-primary text-xl font-mono">02</span> Our Mission
                        </h3>
                        <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm hover:bg-white/10 transition-colors">
                            <p className="text-xl md:text-2xl font-medium text-white leading-relaxed">
                                "To deliver evidence-based dental treatments and the highest quality dental services through a committed and positive approach, ensuring the best dental care experience for our patients."
                            </p>
                        </div>
                    </div>

                    {/* Block 3: Vision */}
                    <div className="content-block relative">
                        <div className="absolute -left-16 top-0 hidden lg:flex w-8 h-8 rounded-full bg-primary/20 items-center justify-center border border-primary text-primary">
                            <Eye className="w-4 h-4" />
                        </div>

                        <h3 className="text-3xl font-bold mb-6 flex items-center gap-4">
                            <span className="text-primary text-xl font-mono">03</span> Our Vision
                        </h3>
                        <div className="bg-primary/10 border border-primary/20 p-8 rounded-2xl backdrop-blur-sm relative overflow-hidden group">
                            <div className="absolute inset-0 bg-primary/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
                            <p className="text-xl md:text-2xl font-medium text-white leading-relaxed relative z-10">
                                To become the most trusted dental clinic in Mohali and Chandigarh by offering advanced dental care with modern technology, expert dentists, and patient-focused treatments.
                            </p>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}
