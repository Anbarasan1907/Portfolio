import React, { useState, useEffect, useContext } from 'react';
import { ThemeContext } from '../App';

function Nav() {
    const [activeSection, setActiveSection] = useState('home');
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { dark, setDark } = useContext(ThemeContext);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
            const sections = ['home', 'about', 'experience', 'education', 'projects', 'contact'];
            let currentSection = 'home';
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= window.innerHeight / 3) {
                        currentSection = section;
                    }
                }
            }
            setActiveSection(currentSection);
        };
        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { id: 'about', label: 'About' },
        { id: 'experience', label: 'Experience' },
        { id: 'education', label: 'Education' },
        { id: 'projects', label: 'Projects' },
        { id: 'contact', label: 'Contact' }
    ];

    const scrolledBg = dark
        ? 'bg-gray-900/90 backdrop-blur-xl border-b border-gray-700 shadow-[0_4px_30px_rgb(0,0,0,0.3)] py-3 md:py-4'
        : 'bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-[0_4px_30px_rgb(0,0,0,0.05)] py-3 md:py-4';

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${isScrolled ? scrolledBg : 'bg-transparent py-4 md:py-6'}`}>
            <div className="max-w-6xl mx-auto px-4 md:px-6 flex justify-between items-center">

                {/* Logo — no full stop */}
                <a href="#home" className={`text-2xl md:text-3xl font-black tracking-tighter transition-colors duration-300 relative group ${dark ? 'text-white hover:text-blue-400' : 'text-slate-900 hover:text-blue-600'}`}>
                    Anbarasan<span className="text-blue-500"> M</span>
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                </a>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-2">
                    {navLinks.map((link) => (
                        <a
                            key={link.id}
                            href={`#${link.id}`}
                            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                                activeSection === link.id
                                    ? 'text-white bg-blue-600 shadow-md transform -translate-y-0.5'
                                    : dark
                                        ? 'text-slate-300 hover:text-blue-400 hover:bg-gray-800'
                                        : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50'
                            }`}
                        >
                            {link.label}
                        </a>
                    ))}

                    {/* Dark/Light Toggle */}
                    <button
                        onClick={() => setDark(!dark)}
                        className={`ml-2 w-12 h-6 rounded-full relative transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 ${dark ? 'bg-blue-600' : 'bg-slate-300'}`}
                        aria-label="Toggle dark mode"
                    >
                        <span className={`absolute top-0.5 w-5 h-5 rounded-full transition-all duration-300 flex items-center justify-center text-xs ${dark ? 'left-6 bg-white' : 'left-0.5 bg-white'}`}>
                            {dark ? '🌙' : '☀️'}
                        </span>
                    </button>
                </nav>

                {/* Mobile right side: toggle + hamburger */}
                <div className="md:hidden flex items-center gap-2">
                    <button
                        onClick={() => setDark(!dark)}
                        className={`w-10 h-5 rounded-full relative transition-colors duration-300 ${dark ? 'bg-blue-600' : 'bg-slate-300'}`}
                        aria-label="Toggle dark mode"
                    >
                        <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all duration-300 flex items-center justify-center text-[9px] ${dark ? 'left-5' : 'left-0.5'}`}>
                            {dark ? '🌙' : '☀️'}
                        </span>
                    </button>
                    <button
                        className={`p-2 rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 ${dark ? 'text-slate-300 bg-gray-800 hover:bg-gray-700' : 'text-slate-600 bg-slate-50 hover:bg-slate-100'}`}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle Navigation"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            {isMobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown */}
            <div className={`md:hidden absolute top-full left-0 right-0 backdrop-blur-xl border-b overflow-hidden transition-all duration-500 ease-in-out ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'} ${dark ? 'bg-gray-900/95 border-gray-700 shadow-xl' : 'bg-white/95 border-slate-200 shadow-xl'}`}>
                <div className="py-2 px-4 flex flex-col gap-1">
                    {navLinks.map((link) => (
                        <a
                            key={link.id}
                            href={`#${link.id}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`px-4 py-3 rounded-xl text-base font-bold transition-all duration-300 ${
                                activeSection === link.id
                                    ? 'text-white bg-blue-600 shadow-sm'
                                    : dark
                                        ? 'text-slate-300 hover:text-blue-400 hover:bg-gray-800'
                                        : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50'
                            }`}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            </div>
        </header>
    );
}

export default Nav;
