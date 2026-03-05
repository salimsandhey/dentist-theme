import React, { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Play, X, ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
    {
        id: 1,
        videoId: 'BHKqmAh-U68',
        name: 'Patient Review 1',
        tag: 'Dental Implant Treatment',
        thumb: `https://img.youtube.com/vi/BHKqmAh-U68/maxresdefault.jpg`,
    },
    {
        id: 2,
        videoId: 'O7Mhx2_wLZs',
        name: 'Patient Review 2',
        tag: 'Orthodontics & Braces',
        thumb: `https://img.youtube.com/vi/O7Mhx2_wLZs/maxresdefault.jpg`,
    },
    {
        id: 3,
        videoId: 'VpR8JtMCEKY',
        name: 'Patient Review 3',
        tag: 'Smile Makeover',
        thumb: `https://img.youtube.com/vi/VpR8JtMCEKY/maxresdefault.jpg`,
    },
    {
        id: 4,
        videoId: 'YDmejZ7-YKk',
        name: 'Patient Review 4',
        tag: 'Root Canal Treatment',
        thumb: `https://img.youtube.com/vi/YDmejZ7-YKk/maxresdefault.jpg`,
    },
    {
        id: 5,
        videoId: 'S1E03Gtm5c4',
        name: 'Patient Review 5',
        tag: 'Full Mouth Reconstruction',
        thumb: `https://img.youtube.com/vi/S1E03Gtm5c4/maxresdefault.jpg`,
    },
];

function VideoModal({ videoId, onClose }) {
    return (
        <div
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10"
                onClick={(e) => e.stopPropagation()}
            >
                <iframe
                    src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&controls=1&modestbranding=1`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title="Patient Testimonial"
                />
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 w-9 h-9 bg-black/70 hover:bg-black rounded-full flex items-center justify-center text-white transition-colors z-10"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}

function VideoCard({ t, onClick }) {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            className="testimonial-card group relative rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-500 cursor-pointer flex-shrink-0 w-full"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={() => onClick(t)}
        >
            {/* Thumbnail */}
            <div className="relative aspect-video overflow-hidden bg-gray-200">
                <img
                    src={t.thumb}
                    alt={t.name}
                    className={`w-full h-full object-cover transition-transform duration-700 ${hovered ? 'scale-105' : 'scale-100'}`}
                    onError={(e) => { e.target.src = `https://img.youtube.com/vi/${t.videoId}/hqdefault.jpg`; }}
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                {/* Play button */}
                <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${hovered ? 'scale-110' : 'scale-100'}`}>
                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-[0_0_30px_rgba(1,145,209,0.6)] border-4 border-white/30">
                        <Play className="w-7 h-7 text-white fill-white translate-x-0.5" />
                    </div>
                </div>
            </div>

            {/* Card Footer */}
            <div className="bg-white px-5 py-4 flex items-center justify-between">
                <div>
                    <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">{t.tag}</p>
                    <p className="text-base font-bold text-[#111]">{t.name}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                    <Play className="w-3.5 h-3.5 text-primary group-hover:text-white fill-primary group-hover:fill-white transition-colors duration-300 translate-x-[1px]" />
                </div>
            </div>
        </div>
    );
}

export default function Testimonials() {
    const container = useRef();
    const trackRef = useRef();
    const [activeVideo, setActiveVideo] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    const [visibleCount, setVisibleCount] = useState(3);
    const maxIndex = testimonials.length - 1;

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setVisibleCount(1); // 1 card on mobile
            } else if (window.innerWidth < 1024) {
                setVisibleCount(2); // 2 cards on tablet
            } else {
                setVisibleCount(3); // 3 cards on desktop
            }
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const scrollTo = (index) => {
        const clamped = Math.max(0, Math.min(index, maxIndex));
        setCurrentIndex(clamped);
        const cardWidth = trackRef.current?.children[0]?.offsetWidth + 24; // 24 = gap
        gsap.to(trackRef.current, {
            x: -(clamped * cardWidth),
            duration: 0.6,
            ease: 'power3.out'
        });
    };

    const handlePrev = () => scrollTo(currentIndex - 1);
    const handleNext = () => scrollTo(currentIndex + 1);

    useGSAP(() => {
        gsap.fromTo('.testimonial-header',
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: container.current, start: 'top 80%' } }
        );
        gsap.fromTo('.testimonial-card',
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: trackRef.current, start: 'top 85%' } }
        );
    }, { scope: container });

    return (
        <section id="testimonials" ref={container} className="bg-[#fafafa] py-24 lg:py-32 overflow-hidden font-sans">
            <div className="container mx-auto px-6 max-w-7xl">

                {/* Header */}
                <div className="testimonial-header flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
                    <div>
                        <p className="text-primary font-bold uppercase tracking-widest text-sm mb-3">Real People, Real Results</p>
                        <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-[#111]">
                            PATIENT <span className="text-primary">TESTIMONIALS</span>
                        </h2>
                    </div>
                    {/* Nav arrows on desktop */}
                    <div className="flex items-center gap-3">
                        <button
                            onClick={handlePrev}
                            disabled={currentIndex === 0}
                            className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-400 hover:border-primary hover:text-primary transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={handleNext}
                            disabled={currentIndex === maxIndex}
                            className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-400 hover:border-primary hover:text-primary transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                        <span className="text-sm font-bold text-gray-400 ml-2 tabular-nums">
                            {currentIndex + 1} / {testimonials.length}
                        </span>
                    </div>
                </div>

                {/* Slider Track */}
                <div className="relative overflow-hidden -mx-2 px-2 pb-4">
                    <div
                        ref={trackRef}
                        className="flex gap-6 will-change-transform"
                        style={{ width: `${testimonials.length * (100 / visibleCount)}%` }}
                    >
                        {testimonials.map((t) => (
                            <div
                                key={t.id}
                                style={{ width: `${100 / testimonials.length}%` }}
                            >
                                <VideoCard t={t} onClick={() => setActiveVideo(t)} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Dot Progress */}
                <div className="flex items-center justify-center gap-2 mt-8">
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => scrollTo(i)}
                            className={`rounded-full transition-all duration-300 ${i === currentIndex ? 'w-8 h-3 bg-primary' : 'w-3 h-3 bg-gray-300 hover:bg-primary/50'
                                }`}
                        />
                    ))}
                </div>

            </div>

            {/* Video Modal */}
            {activeVideo && (
                <VideoModal videoId={activeVideo.videoId} onClose={() => setActiveVideo(null)} />
            )}
        </section>
    );
}
