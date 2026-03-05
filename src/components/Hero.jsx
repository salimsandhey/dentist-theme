import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { Calendar, Phone } from 'lucide-react';

export default function Hero() {
    const container = useRef();

    useGSAP(() => {
        // Watermark pan
        gsap.to('.watermark', {
            x: '-20%',
            duration: 30,
            repeat: -1,
            yoyo: true,
            ease: 'linear'
        });

        // Pulsating Aura
        gsap.to('.aura', {
            scale: 1.2,
            opacity: 0.2, // reduced opacity slightly to match new primary color
            duration: 4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });

        const tl = gsap.timeline();

        // Stagger drop in for text
        tl.from('.drop-in', {
            y: -100,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'bounce.out'
        })
            .from('.circle-badge', {
                scale: 0,
                rotation: -180,
                duration: 1,
                ease: 'back.out(1.5)'
            }, '-=0.5')
            .from('.btn-sweep-container', {
                opacity: 0,
                y: 20,
                duration: 0.5,
                stagger: 0.1
            }, '-=0.5');

        // Sweep effect over main button
        gsap.to('.btn-sweep-glare', {
            left: '150%',
            duration: 2,
            repeat: -1,
            repeatDelay: 3,
            ease: 'power2.inOut'
        });

    }, { scope: container });

    return (
        <div id="home" ref={container} className="relative min-h-[90vh] bg-black flex items-center justify-center overflow-hidden py-20 selection:bg-primary selection:text-white">
            {/* Background Video */}
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover z-0"
            >
                <source src="/hero-bg.mp4" type="video/mp4" />
            </video>

            {/* Video Overlay (Black tint to ensure white text is readable) */}
            <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px] z-0"></div>

            {/* Background Watermark */}
            <h1 className="watermark absolute top-1/2 left-0 -translate-y-1/2 text-[5rem] md:text-[10rem] lg:text-[20rem] font-black text-white/[0.04] whitespace-nowrap pointer-events-none select-none z-0">
                JAPJEE DENTAL
            </h1>

            {/* Pulsating Aura */}
            <div className="aura absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] md:w-[40rem] md:h-[40rem] bg-gradient-to-r from-primary/30 to-primary-light/40 rounded-full blur-[100px] pointer-events-none z-0"></div>

            <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center mt-10">

                <div className="drop-in inline-block mb-6 px-6 py-2 rounded-full border border-white/20 bg-white/10 text-primary font-bold text-sm tracking-widest uppercase shadow-sm">
                    Advanced Dental Care with Trusted Experts
                </div>

                <h1 className="drop-in text-5xl md:text-6xl lg:text-8xl font-black text-white leading-none mb-4 tracking-tighter">
                    JAPJEE <br className="md:hidden" /> FAMILY
                </h1>
                <h2 className="drop-in text-3xl md:text-4xl lg:text-6xl font-extrabold text-gray-300 tracking-tight mb-2">
                    DENTAL CLINIC
                </h2>
                <h3 className="drop-in text-xl md:text-2xl lg:text-3xl font-bold text-primary mb-8 tracking-wide">
                    MOHALI
                </h3>

                <p className="drop-in text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed mb-12">
                    Mohali's leading dental clinic known for advanced dental implants and treatments. High-quality care, modern technology, painless procedures.
                </p>

                <div className="flex flex-col md:flex-row gap-4 lg:gap-6 items-center justify-center relative w-full max-w-lg">

                    <button className="btn-sweep-container w-full md:w-auto relative px-8 lg:px-10 py-4 lg:py-5 bg-primary text-white rounded-full font-bold text-base lg:text-lg shadow-[0_10px_40px_-10px_var(--color-primary)] hover:scale-105 hover:shadow-[0_15px_50px_-10px_var(--color-primary)] transition-all overflow-hidden flex items-center justify-center gap-3">
                        <Calendar className="w-5 h-5" />
                        <span>Book Appointment</span>
                        <div className="btn-sweep-glare absolute top-0 -left-[100%] w-1/3 h-full bg-white/30 skew-x-[45deg]"></div>
                    </button>

                    <button className="btn-sweep-container w-full md:w-auto px-8 lg:px-10 py-4 lg:py-5 bg-transparent text-white border-2 border-white rounded-full font-bold text-base lg:text-lg hover:bg-white hover:text-[#111] transition-all flex items-center justify-center gap-3">
                        <Phone className="w-5 h-5" />
                        <span>Call Now</span>
                    </button>

                    {/* Absolute circular badge for highlighting - Desktop only */}
                    <div className="circle-badge hidden lg:flex absolute -right-36 lg:-right-48 top-0 md:-top-16 w-32 h-32 bg-white text-[#111] rounded-full items-center justify-center text-center font-bold p-4 shadow-2xl shadow-black/30 border-4 border-white z-20 hover:scale-110 transition-transform">
                        <span className="text-sm">22+ Years<br />Experience</span>
                    </div>
                    <div className="circle-badge hidden lg:flex absolute -left-36 lg:-left-48 bottom-0 md:-bottom-8 w-28 h-28 bg-primary text-white rounded-full items-center justify-center text-center font-bold p-4 shadow-2xl shadow-primary/50 border-4 border-white z-20 hover:scale-110 transition-transform">
                        <span className="text-sm">Advanced<br />Tech</span>
                    </div>

                </div>

            </div>
        </div>
    );
}
