import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Twitter, Linkedin, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const quickLinks = ['Home', 'About Us', 'Services', 'Treatments', 'Our Team', 'Testimonials'];
const services = ['Dental Implants', 'Braces & Aligners', 'Root Canal', 'Smile Makeover', 'Dental Surgery', 'Kids Dentistry', 'Teeth Whitening'];

export default function Footer() {
    const container = useRef();

    useGSAP(() => {
        gsap.fromTo('.f1-col',
            { y: 40, opacity: 0 },
            {
                y: 0, opacity: 1, stagger: 0.12, duration: 0.9, ease: 'power3.out',
                scrollTrigger: { trigger: '.f1-grid', start: 'top 85%' }
            }
        );
    }, { scope: container });

    return (
        <footer ref={container} className="bg-[#070707] text-white font-sans">

            {/* CTA Banner */}
            <div className="border-b border-white/10">
                <div className="container mx-auto px-6 max-w-7xl py-16 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div>
                        <p className="text-primary font-bold uppercase tracking-widest text-sm mb-2">Start Your Journey</p>
                        <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white leading-tight">
                            Ready for Your<br /><span className="text-primary">Best Smile?</span>
                        </h2>
                    </div>
                    <a
                        href="tel:+917696204440"
                        className="group flex items-center gap-3 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-[0_0_30px_rgba(1,145,209,0.3)] hover:shadow-[0_0_40px_rgba(1,145,209,0.5)] hover:scale-105 whitespace-nowrap"
                    >
                        Book Appointment
                        <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </a>
                </div>
            </div>

            {/* Main Grid */}
            <div className="f1-grid container mx-auto px-6 max-w-7xl py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                {/* Brand */}
                <div className="f1-col">
                    <div className="mb-6">
                        <img
                            src="/logo/ChatGPT Image Mar 5, 2026, 01_05_55 PM.png"
                            alt="Japjee Family Dental Clinic"
                            className="h-14 w-auto object-contain brightness-0 invert"
                        />
                    </div>
                    <p className="text-gray-400 font-medium leading-relaxed text-sm">
                        Advanced dental care across Mohali, Chandigarh & Ambala. Your smile is our priority.
                    </p>
                    <div className="flex items-center gap-4 mt-8">
                        {[Facebook, Instagram, Youtube, Twitter, Linkedin].map((Icon, i) => (
                            <a key={i} href="#" className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-primary hover:bg-primary/10 transition-all duration-200">
                                <Icon className="w-4 h-4" />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Quick Links */}
                <div className="f1-col">
                    <h4 className="text-white font-black uppercase tracking-widest text-sm mb-6">Quick Links</h4>
                    <ul className="space-y-3">
                        {quickLinks.map((link, i) => (
                            <li key={i}>
                                <a href="#" className="text-gray-400 hover:text-primary font-medium text-sm transition-colors flex items-center gap-2 group">
                                    <span className="w-0 group-hover:w-3 h-px bg-primary transition-all duration-300 inline-block"></span>
                                    {link}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Services */}
                <div className="f1-col">
                    <h4 className="text-white font-black uppercase tracking-widest text-sm mb-6">Our Services</h4>
                    <ul className="space-y-3">
                        {services.map((svc, i) => (
                            <li key={i}>
                                <a href="#" className="text-gray-400 hover:text-primary font-medium text-sm transition-colors flex items-center gap-2 group">
                                    <span className="w-0 group-hover:w-3 h-px bg-primary transition-all duration-300 inline-block"></span>
                                    {svc}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact */}
                <div className="f1-col">
                    <h4 className="text-white font-black uppercase tracking-widest text-sm mb-6">Contact Us</h4>
                    <ul className="space-y-5">
                        <li>
                            <a href="tel:+917696204440" className="flex items-start gap-3 group">
                                <Phone className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                                <span className="text-gray-400 group-hover:text-white text-sm font-medium transition-colors">+91 7696204440</span>
                            </a>
                        </li>
                        <li>
                            <a href="mailto:japjeedental@gmail.com" className="flex items-start gap-3 group">
                                <Mail className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                                <span className="text-gray-400 group-hover:text-white text-sm font-medium transition-colors">japjeedental@gmail.com</span>
                            </a>
                        </li>
                        <li className="flex items-start gap-3">
                            <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                            <span className="text-gray-400 text-sm font-medium">Mohali, Punjab, India<br />Ambala | Chandigarh</span>
                        </li>
                    </ul>
                </div>

            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/5">
                <div className="container mx-auto px-6 max-w-7xl py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-500 text-sm">
                    <p>© {new Date().getFullYear()} Japjee Family Dental Clinic. All rights reserved.</p>
                    <p className="text-gray-600">
                        Designed by <a href="https://webdynolabs.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors font-medium">webdynolabs.com</a>
                    </p>
                </div>
            </div>

        </footer>
    );
}
