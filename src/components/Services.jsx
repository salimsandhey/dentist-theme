import React, { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const services = [
    { id: 1, title: 'Emergency Dental Services', desc: 'Immediate care for dental emergencies to provide quick relief from pain and discomfort.', img: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
    { id: 2, title: 'Root Canal Treatment (RCT)', desc: 'Painless root canal procedures using advanced technology to save natural teeth and restore functionality.', img: 'https://images.unsplash.com/photo-1598256989800-fea5f6c8d0bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
    { id: 3, title: 'Cosmetic Dentistry', desc: 'Enhance your smile with treatments like teeth whitening, veneers, and complete smile makeovers.', img: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
    { id: 4, title: 'Dental Implants', desc: 'High-quality dental implants to replace missing teeth and restore natural smile and function.', img: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
    { id: 5, title: 'Teeth Whitening', desc: 'Professional teeth whitening treatments using safe bleaching techniques for a brighter smile.', img: 'https://images.unsplash.com/photo-1598256989800-fea5f6c8d0bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
    { id: 6, title: 'Teeth Straightening', desc: 'Braces and aligners including metal, ceramic, and clear braces to correct misaligned teeth.', img: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
    { id: 7, title: 'Pediatric Dentistry', desc: 'Gentle and compassionate dental care designed especially for children.', img: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
];

export default function Services() {
    const container = useRef();
    const [activeItem, setActiveItem] = useState(null);

    useGSAP(() => {
        // Stagger entrance of the rows
        gsap.from('.service-row', {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: container.current,
                start: 'top 80%',
            }
        });
    }, { scope: container });

    return (
        <section id="services" ref={container} className="relative bg-white text-[#111] py-32 font-serif overflow-hidden min-h-screen">

            <div className="container mx-auto px-6 max-w-7xl mb-16 text-center">
                <p className="text-sm font-sans font-bold tracking-widest uppercase mb-4 text-gray-400">Comprehensive Care</p>
                <h2 className="text-5xl md:text-7xl font-light tracking-tight text-[#111]">
                    Our Specialised <span className="font-bold border-b-4 border-primary pb-2">Treatments.</span>
                </h2>
            </div>

            <div className="w-full border-t border-gray-200 mt-20 relative">

                {services.map((service, i) => (
                    <div
                        key={service.id}
                        className="service-row border-b border-gray-200 relative group overflow-hidden cursor-pointer h-24 md:h-32 transition-[height] duration-500 ease-in-out hover:h-64 md:hover:h-48 lg:hover:h-64"
                        onMouseEnter={() => setActiveItem(service.id)}
                        onMouseLeave={() => setActiveItem(null)}
                        onClick={() => setActiveItem(activeItem === service.id ? null : service.id)}
                    >
                        {/* Background Image Reveal */}
                        <div
                            className={`absolute inset-0 z-0 transition-opacity duration-700 ease-in-out ${activeItem === service.id ? 'opacity-100' : 'opacity-0'}`}
                        >
                            <div className="absolute inset-0 bg-[#111]/80 z-10 transition-colors"></div>
                            <img
                                src={service.img}
                                alt={service.title}
                                className={`w-full h-full object-cover transition-transform duration-1000 ease-out ${activeItem === service.id ? 'scale-105' : 'scale-100'}`}
                            />
                        </div>

                        {/* Content Row */}
                        <div className={`relative z-10 container mx-auto px-6 max-w-7xl h-full py-6 md:py-0 flex flex-col md:flex-row md:items-center justify-center md:justify-between transition-colors duration-500 ${activeItem === service.id ? 'text-white' : 'text-[#111]'}`}>

                            <div className="flex items-center gap-6 lg:gap-16 w-full md:w-1/2">
                                <span className={`text-xl md:text-2xl font-light tracking-widest transition-colors duration-500 ${activeItem === service.id ? 'text-primary' : 'text-gray-400'}`}>
                                    0{i + 1}
                                </span>
                                <h3 className={`text-2xl md:text-5xl font-bold font-sans tracking-tight transition-transform duration-500 ${activeItem === service.id ? 'translate-x-2 md:translate-x-4' : 'translate-x-0'}`}>
                                    {service.title}
                                </h3>
                            </div>

                            <div className={`md:w-1/3 overflow-hidden transition-all duration-500 max-h-0 md:max-h-full opacity-0 md:opacity-100 ${activeItem === service.id ? 'max-h-40 mt-4 md:mt-0 opacity-100' : ''}`}>
                                <p className={`text-sm md:text-lg transition-all duration-500 leading-relaxed font-sans ${activeItem === service.id ? 'translate-y-0 opacity-100' : 'translate-y-4 md:translate-y-8 opacity-0 hidden md:block'}`}>
                                    {service.desc}
                                </p>
                            </div>

                        </div>
                    </div>
                ))}

            </div>

        </section>
    );
}
