import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

// From info.txt Symptoms & Treatments 
const treatments = [
    "Dental Fillings", "Root Canal Treatment", "Wisdom Teeth Removal",
    "Braces & Aligners", "Dental Implants", "Dentures",
    "Bridges & Crowns", "Kids Dentistry", "Smile Makeover",
    "Teeth Whitening", "Mouth Ulcers Treatment", "Preventive Dentistry",
    "Advanced Gum Treatment", "Dental Veneers", "Periodontal Flap Surgery",
    "Gingival Grafts", "Bone Grafting", "Laser Dentistry"
];

// Split the treatments into 3 rows for the marquee
const row1 = treatments.slice(0, 6);
const row2 = treatments.slice(6, 12);
const row3 = treatments.slice(12, 18);

// Helper to double the items so the marquee can loop endlessly without breaking
const MarqueeRow = ({ items, reverse = false, speed = 20 }) => {
    const rowRef = useRef();

    useGSAP(() => {
        // Determine direction
        const xMovement = reverse ? '50%' : '-50%';

        // Infinite loop animation
        let tween = gsap.to(rowRef.current, {
            x: xMovement,
            ease: "none",
            duration: speed,
            repeat: -1,
        });

        // Pause on hover
        const parent = rowRef.current.parentElement;
        parent.addEventListener("mouseenter", () => tween.pause());
        parent.addEventListener("mouseleave", () => tween.play());

        return () => {
            parent.removeEventListener("mouseenter", () => tween.pause());
            parent.removeEventListener("mouseleave", () => tween.play());
        }
    }, { scope: rowRef });

    return (
        <div className="flex w-[200%] gap-4 md:gap-8 pb-4 md:pb-8 overflow-hidden">
            <div ref={rowRef} className="flex gap-4 md:gap-8 min-w-full">
                {/* Render the items twice side-by-side to create the seamless loop */}
                {[...items, ...items, ...items, ...items].map((item, index) => (
                    <div
                        key={index}
                        className="group px-8 py-4 md:px-10 md:py-6 bg-white border-2 border-gray-100 rounded-full hover:border-primary hover:bg-primary transition-colors duration-300 cursor-pointer shadow-sm w-max"
                    >
                        <span className="text-xl md:text-2xl font-bold text-[#111] group-hover:text-white transition-colors duration-300 whitespace-nowrap">
                            {item}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default function Treatments() {
    const container = useRef();

    useGSAP(() => {
        gsap.from('.section-title', {
            y: 50,
            opacity: 0,
            duration: 1,
            scrollTrigger: {
                trigger: container.current,
                start: 'top 80%',
            }
        });
    }, { scope: container });

    return (
        <section id="treatments" ref={container} className="py-32 bg-[#fafafa] overflow-hidden">
            <div className="container mx-auto px-6 max-w-7xl mb-16 text-center section-title">
                <p className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Complete Care</p>
                <h2 className="text-5xl md:text-6xl font-black text-[#111] tracking-tighter">
                    SYMPTOMS & <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">TREATMENTS</span>
                </h2>
                <p className="text-xl text-gray-500 mt-6 max-w-2xl mx-auto font-medium">
                    Comprehensive dental solutions tailored to your unique needs. We address a wide range of dental issues.
                </p>
            </div>

            {/* Marquee Rows Container */}
            <div className="w-full relative py-10 -rotate-2 scale-105">
                <MarqueeRow items={row1} speed={40} />
                <MarqueeRow items={row2} reverse={true} speed={45} />
                <MarqueeRow items={row3} speed={35} />
            </div>

        </section>
    );
}
