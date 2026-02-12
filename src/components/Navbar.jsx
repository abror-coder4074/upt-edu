import React, { useState, useEffect } from 'react';
import { Globe, Phone, Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ lang, setLang, t }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);
    const [isLangOpen, setIsLangOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Tarjima qilingan linklar - "Kurslar" bo'limi t.courses orqali ulandi
    const navLinks = [
        { name: t.about, href: '#about' },
        { name: t.services, href: '#services' },
        { name: t.courses?.title || "Kurslar", href: '#courses' }, // Kurslar linki qo'shildi
        { name: t.portfolio, href: '#portfolio' },
        { name: t.contact, href: '#aloqa' },
    ];

    const languages = [
        { code: 'uz', label: "O'zbekcha" },
        { code: 'ru', label: "Русский" },
        { code: 'en', label: "English" }
    ];

    return (
        <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 ${isScrolled ? 'bg-[#081449]/90 backdrop-blur-xl py-4 shadow-2xl' : 'bg-transparent py-8'
            }`}>
            <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">

                {/* LOGO */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-3 cursor-pointer"
                >
                    <div className="w-10 h-10 italic bg-blue-800 rounded-xl flex items-center justify-center font-black text-white shadow-lg shadow-blue-600/40">
                        U
                    </div>
                    <span className="text-2xl font-black tracking-tighter text-white uppercase italic">
                        UPT-<i className="text-blue-500 font-extraboldbold italic">edu</i>
                    </span>
                </motion.div>

                {/* DESKTOP MENU */}
                <div className="hidden lg:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="relative text-sm font-bold text-gray-300 hover:text-white transition-colors group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full" />
                        </a>
                    ))}
                </div>

                {/* RIGHT SIDE */}
                <div className="hidden lg:flex items-center gap-6">
                    <a href="tel:+998996279999" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 rounded-full bg-blue-600/10 flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                            <Phone size={14} />
                        </div>
                        <span className="font-bold text-white text-sm">+998 99 627 99 99</span>
                    </a>

                    {/* Tillar Dropdown */}
                    <div className="relative">
                        <button
                            onClick={() => setIsLangOpen(!isLangOpen)}
                            className="flex items-center gap-2 border border-white/10 px-4 py-2 rounded-xl text-xs font-bold hover:bg-white/10 transition-all uppercase text-white"
                        >
                            <Globe size={14} /> {lang} <ChevronDown size={12} className={`transition-transform ${isLangOpen ? 'rotate-180' : ''}`} />
                        </button>

                        <AnimatePresence>
                            {isLangOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    className="absolute top-full right-0 mt-2 w-32 bg-[#0b1121] border border-white/10 rounded-xl overflow-hidden shadow-2xl"
                                >
                                    {languages.map((l) => (
                                        <button
                                            key={l.code}
                                            onClick={() => {
                                                setLang(l.code);
                                                setIsLangOpen(false);
                                            }}
                                            className={`w-full text-left px-4 py-3 text-xs font-bold transition-colors hover:bg-blue-600 ${lang === l.code ? 'text-blue-500 bg-white/5' : 'text-white'}`}
                                        >
                                            {l.label}
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* MOBILE TOGGLE */}
                <button className="lg:hidden text-white" onClick={() => setMobileMenu(!mobileMenu)}>
                    {mobileMenu ? <X size={30} /> : <Menu size={30} />}
                </button>
            </div>

            {/* MOBILE MENU PANEL */}
            <AnimatePresence>
                {mobileMenu && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="absolute top-full left-0 w-full bg-[#020617] border-t border-white/5 p-6 lg:hidden overflow-hidden"
                    >
                        <div className="flex flex-col gap-6">
                            {navLinks.map((link) => (
                                <a key={link.name} href={link.href} className="text-xl font-bold text-white" onClick={() => setMobileMenu(false)}>
                                    {link.name}
                                </a>
                            ))}
                            <hr className="border-white/5" />
                            <div className="flex flex-col gap-4 text-white">
                                <div className="flex items-center justify-between">
                                    <span className="font-bold">+998 99 627 99 99</span>
                                    <div className="flex gap-2">
                                        {['uz', 'ru', 'en'].map(l => (
                                            <button
                                                key={l}
                                                onClick={() => { setLang(l); setMobileMenu(false); }}
                                                className={`px-3 py-1 rounded-md text-xs font-bold border ${lang === l ? 'bg-blue-600 border-blue-600' : 'border-white/10'}`}
                                            >
                                                {l.toUpperCase()}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;