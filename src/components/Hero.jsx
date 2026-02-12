import { motion } from 'framer-motion';
import React from 'react';
import { ArrowUpRight, PhoneCall } from 'lucide-react';

const Hero = ({ t }) => {
    return (
        <section className="relative h-screen flex items-center overflow-hidden bg-[#081449]">
            {/* 🎨 BACKGROUND RANGI VA GRADIENTLAR (RASMDAGIDEK) */}
            <div className="absolute inset-0 z-0">
                {/* O'ng tomondagi asosiy yorqin ko'k nur */}
                <div className="absolute top-[-20%] right-[-10%] w-[70%] h-[80%] bg-blue-600/25 blur-[160px] rounded-full"></div>

                {/* Markazdagi yumshoq ko'k gradient */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_50%,#1e3a8a_0%,transparent_50%)] opacity-30"></div>

                {/* Chap tomondagi quyuqroq qatlam */}
                <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[50%] bg-blue-900/10 blur-[120px] rounded-full"></div>
            </div>

            <div className="container mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">

                {/* MATN QISMI */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl"
                >
                    <div className="flex items-center gap-2 text-blue-500 mb-6">
                        <span className="uppercase tracking-[4px] font-bold text-xs md:text-sm">
                            {t.subtitle}
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] mb-8">
                        {t.title}
                    </h1>

                    <div className="flex flex-wrap gap-5">
                        {/* PORTFOLIO TUGMASI */}
                        <button
                            onClick={() => {
                                const section = document.getElementById('portfolio');
                                if (section) {
                                    section.scrollIntoView({
                                        behavior: 'smooth',
                                        block: 'start'
                                    });
                                }
                            }}
                            className="bg-blue-600/90 hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-3 transition-all transform hover:scale-105 shadow-xl shadow-blue-600/30"
                        >
                            {t.btn_portfolio} <ArrowUpRight size={20} />
                        </button>

                        {/* ALOQA TUGMASI */}
                        <button className="border-2 border-white/10 hover:border-white/30 text-white px-8 py-4 rounded-xl font-bold backdrop-blur-md transition-all flex items-center gap-3 bg-white/5">
                            {t.btn_call} <PhoneCall size={20} />
                        </button>
                    </div>
                </motion.div>

                {/* LOGO QISMI (O'ng tomonda) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="hidden lg:flex justify-end relative"
                >
                    {/* Logo orqasidagi neon nur - Rangi to'g'rilandi */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500/20 blur-[110px] rounded-full"></div>

                    <div className="relative z-10 flex items-center justify-center">
                        <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center font-black text-4xl text-white shadow-[0_0_50px_rgba(37,99,235,0.5)] mr-4">
                            U
                        </div>
                        <span className="text-7xl font-black tracking-tighter text-white uppercase italic">
                            UPT-<span className="text-blue-500 font-extrabold italic text-7xl">edu</span>
                        </span>
                    </div>
                </motion.div>
            </div>

            {/* Pastdagi statistikalar */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute bottom-10 left-12 hidden lg:block"
            >
            </motion.div>
        </section>
    );
};

export default Hero;