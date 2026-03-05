import React, { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { Phone, Menu, X, Clock, MapPin, ChevronDown, Calendar } from 'lucide-react';

export default function Header() {
    const headerRef = useRef();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Detect scroll for background change
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Entrance animation
    useGSAP(() => {
        const tl = gsap.timeline();
        tl.from('.topbar', { y: -40, opacity: 0, duration: 0.6, ease: 'power3.out' })
            .from('.logo-wrap', { x: -30, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.2')
            .from('.nav-item', { y: -15, opacity: 0, stagger: 0.08, duration: 0.5, ease: 'power3.out' }, '-=0.3')
            .from('.header-cta', { x: 30, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4');
    }, []);

    const navLinks = [
        { label: 'Home', href: '#home' },
        { label: 'About Us', href: '#about' },
        { label: 'Services', href: '#services' },
        { label: 'Treatments', href: '#treatments' },
        { label: 'Our Team', href: '#team' },
        { label: 'Testimonials', href: '#testimonials' },
    ];

    return (
        <div className="font-sans relative z-50">

            {/* ── Top Info Bar ── */}
            <div className="topbar hidden lg:flex w-full bg-[#0191d1] text-white py-2 px-6 justify-between items-center text-sm font-medium">
                <div className="flex gap-6 items-center">
                    <div className="flex items-center gap-1.5 opacity-90">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>Mohali · Ambala · Chandigarh</span>
                    </div>
                    <div className="w-px h-4 bg-white/30"></div>
                    <div className="flex items-center gap-1.5 opacity-90">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Mon – Sat &nbsp; 9:00 AM – 8:00 PM</span>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <a href="mailto:japjeedental@gmail.com" className="opacity-80 hover:opacity-100 transition-opacity text-white text-xs tracking-wide">
                        japjeedental@gmail.com
                    </a>
                    <div className="w-px h-4 bg-white/30"></div>
                    <a href="tel:+917696204440" className="flex items-center gap-1.5 bg-white text-primary font-bold px-3 py-1 rounded-full text-xs hover:bg-white/90 transition-colors">
                        <Phone className="w-3 h-3" />
                        +91 7696204440
                    </a>
                </div>
            </div>

            {/* ── Main Header ── */}
            <header
                ref={headerRef}
                className={`w-full sticky top-0 z-50 transition-all duration-500 ${scrolled
                    ? 'bg-white/95 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.08)] border-b border-black/5'
                    : 'bg-white border-b border-gray-100'
                    }`}
            >
                <div className="container mx-auto px-6 flex justify-between items-center h-[80px]">

                    {/* Logo */}
                    <div className="logo-wrap flex items-center cursor-pointer">
                        <img
                            src="/logo/ChatGPT Image Mar 5, 2026, 01_05_55 PM.png"
                            alt="Japjee Family Dental Clinic"
                            className="h-[70px] w-auto object-contain hover:scale-105 transition-transform duration-300"
                        />
                    </div>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="nav-item relative px-4 py-2 font-semibold text-[#444] hover:text-primary transition-colors text-sm group flex items-center gap-1 rounded-lg hover:bg-primary/5"
                            >
                                {link.label}
                                {link.hasDropdown && <ChevronDown className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100" />}
                                {/* Underline accent */}
                                <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-primary rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                            </a>
                        ))}
                    </nav>

                    {/* Right CTA */}
                    <div className="header-cta hidden lg:flex items-center gap-3">
                        <a href="tel:+917696204440" className="flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-primary transition-colors">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                <Phone className="w-3.5 h-3.5 text-primary" />
                            </div>
                            <span className="text-sm">+91 7696204440</span>
                        </a>
                        <a
                            href="tel:+917696204440"
                            className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-[#0173a7] transition-all duration-300 shadow-md shadow-primary/25 hover:shadow-primary/40 hover:scale-105"
                        >
                            <Calendar className="w-4 h-4" />
                            Book Appointment
                        </a>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="lg:hidden p-2 text-[#111] hover:bg-black/5 rounded-xl transition-colors"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>

                </div>

                {/* ── Mobile Navigation ── */}
                <div className={`lg:hidden overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${isMobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                    <div className="px-4 pb-4 pt-2 bg-white border-t border-gray-100 flex flex-col gap-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="flex items-center gap-3 p-3 rounded-xl hover:bg-primary/5 hover:text-primary font-semibold text-[#444] transition-colors"
                            >
                                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></span>
                                {link.label}
                            </a>
                        ))}
                        <div className="pt-3 border-t border-gray-100 mt-2 flex flex-col gap-2">
                            <a href="tel:+917696204440" className="flex items-center justify-center gap-2 border-2 border-primary text-primary py-3 rounded-xl font-bold text-sm hover:bg-primary/5 transition-colors">
                                <Phone className="w-4 h-4" />
                                +91 7696204440
                            </a>
                            <a href="tel:+917696204440" className="flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-xl font-bold text-sm hover:bg-[#0173a7] transition-colors">
                                <Calendar className="w-4 h-4" />
                                Book Appointment
                            </a>
                        </div>
                    </div>
                </div>

            </header>
        </div>
    );
}
