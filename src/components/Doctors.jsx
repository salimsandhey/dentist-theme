import React, { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const doctors = [
    {
        id: 1,
        name: "Dr. Sunny Singh Ahluwalia",
        role: "Oral & Maxillofacial Surgeon",
        img: "/doctors/Dr Sunny Singh Ahluwalia.png",
        desc: "22 Years Experience. Specialist in advanced implants, full-mouth reconstruction. Consultant at Fortis Hospital, Mohali & Columbia Asia Hospital.",
        qual: "BDS, MDS, PGACD (USA), PGAAID (USA)"
    },
    {
        id: 2,
        name: "Dr. Puneet Ahluwalia",
        role: "Consultant Orthodontist",
        img: "/doctors/Dr Puneet Ahluwalia.png",
        desc: "BDS, associated with City Dental Clinic, Indus Hospital, Apollo Clinics, and Mission Hospital.",
        qual: "BDS, Consultant Orthodontist"
    },
    {
        id: 3,
        name: "Dr. Chhavi",
        role: "Clinical Head - Ambala",
        img: "/doctors/Dr Chhavi.png",
        desc: "Leading operations and patient care at our Ambala Clinics.",
        qual: "BDS"
    },
    {
        id: 4,
        name: "Dr. Kawaljot",
        role: "Clinic Head - Mohali",
        img: "/doctors/Dr Kawaljot.png",
        desc: "Clinic Head ensuring standard core operational excellence in Mohali.",
        qual: "BDS"
    },
    {
        id: 5,
        name: "Dr. Kritika",
        role: "Centre Head - Mohali",
        img: "/doctors/Dr Kritika.png",
        desc: "Centre Head for Japjee Family Dental Clinic Mohali.",
        qual: "BDS"
    }
];

export default function Doctors() {
    const [active, setActive] = useState(1);
    const container = useRef();

    useGSAP(() => {
        gsap.fromTo('.section-header',
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: container.current, start: 'top 80%' } }
        );
        gsap.fromTo('.roster-container',
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, delay: 0.2, ease: 'power3.out', scrollTrigger: { trigger: container.current, start: 'top 75%' } }
        );
    }, { scope: container });

    const activeDoc = doctors.find(d => d.id === active);

    return (
        <section id="team" ref={container} className="bg-white py-24 lg:py-32 overflow-hidden font-sans">
            <div className="container mx-auto px-6 max-w-7xl">

                {/* Section Header */}
                <div className="section-header flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
                    <div>
                        <p className="text-primary font-bold uppercase tracking-widest text-sm mb-3">Our Specialists</p>
                        <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-[#111]">
                            MEET THE <span className="text-primary">EXPERT TEAM</span>
                        </h2>
                    </div>
                    <p className="text-gray-500 font-medium max-w-sm text-right leading-relaxed hidden md:block">
                        Experienced professionals committed to delivering world-class dental care.
                    </p>
                </div>

                {/* Interactive Roster */}
                <div className="roster-container flex flex-col lg:flex-row gap-4 w-full" style={{ height: '560px' }}>

                    {doctors.map(doc => {
                        const isActive = active === doc.id;
                        return (
                            <div
                                key={doc.id}
                                onClick={() => setActive(doc.id)}
                                className={`relative rounded-3xl overflow-hidden cursor-pointer flex-shrink-0 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group
                  ${isActive
                                        ? 'flex-1 lg:flex-[5] w-full'
                                        : 'lg:flex-[1] w-full h-[56px] lg:h-full opacity-70 hover:opacity-100'
                                    }`}
                            >
                                {/* Photo */}
                                <img
                                    src={doc.img}
                                    alt={doc.name}
                                    className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                />

                                {/* Light gradient overlay - much lighter on inactive, richer on active */}
                                <div
                                    className={`absolute inset-0 transition-all duration-700
                    ${isActive
                                            ? 'bg-gradient-to-t from-white/95 via-white/30 to-transparent'
                                            : 'bg-gradient-to-t from-white/90 via-white/20 to-transparent'
                                        }`}
                                />

                                {/* Active Panel — info at bottom */}
                                {isActive && (
                                    <div className="absolute bottom-0 left-0 w-full p-8 text-[#111] animate-[fadeSlideUp_0.4s_ease_0.2s_both]">
                                        <span className="inline-block bg-primary text-white text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">
                                            {doc.role}
                                        </span>
                                        <h3 className="text-3xl md:text-4xl font-black text-[#111] mb-3 leading-tight">{doc.name}</h3>
                                        <div className="w-10 h-1 bg-primary rounded mb-4"></div>
                                        <p className="text-gray-600 font-medium max-w-lg mb-3 leading-relaxed">{doc.desc}</p>
                                        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{doc.qual}</p>
                                    </div>
                                )}

                                {/* Inactive vertical name label */}
                                {!isActive && (
                                    <div className="hidden lg:flex absolute bottom-8 left-1/2 items-center justify-center gap-2 -rotate-90 whitespace-nowrap origin-center -translate-x-1/2">
                                        <span className="text-sm font-bold text-[#111] tracking-wider group-hover:text-primary transition-colors">
                                            {doc.name}
                                        </span>
                                    </div>
                                )}
                                {!isActive && (
                                    <div className="lg:hidden absolute top-1/2 left-5 -translate-y-1/2 whitespace-nowrap">
                                        <span className="text-sm font-bold text-[#111] tracking-wider group-hover:text-primary transition-colors">
                                            {doc.name}
                                        </span>
                                    </div>
                                )}

                                {/* Thin active accent line on left edge */}
                                {isActive && (
                                    <div className="absolute top-8 left-0 w-1 h-16 bg-primary rounded-r-full"></div>
                                )}

                            </div>
                        );
                    })}
                </div>

                {/* Doctor Selector Dots */}
                <div className="flex items-center justify-center gap-3 mt-8">
                    {doctors.map(doc => (
                        <button
                            key={doc.id}
                            onClick={() => setActive(doc.id)}
                            className={`rounded-full transition-all duration-300 ${active === doc.id
                                ? 'w-8 h-3 bg-primary'
                                : 'w-3 h-3 bg-gray-200 hover:bg-primary/40'
                                }`}
                            aria-label={`View ${doc.name}`}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}
