import { useState } from 'react';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Portfolio = ({ t }) => { // t propini qabul qilamiz
    // Filtr kategoriyalari tarjimalardan olinadi
    const categories = [
        { id: 'all', label: t.filter_all },
        { id: 'branding', label: t.filter_branding },
        { id: 'web', label: t.filter_web },
        { id: 'mobile', label: t.filter_mobile }
    ];

    const [filter, setFilter] = useState('all');

    // Loyihalar ro'yxati
    const projectsData = [
        { id: 1, title: "O'zbekiston", category: 'web', catLabel: t.filter_web, desc: t.projects.uzbekistan, img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426" },
        { id: 2, title: "Toshkent Atiri", category: 'mobile', catLabel: t.filter_mobile, desc: t.projects.toshkent_atiri, img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2340" },
        { id: 3, title: "Anatomica", category: 'web', catLabel: t.filter_web, desc: t.projects.anatomica, img: "https://images.unsplash.com/photo-1576091160550-2173bdb999ef?q=80&w=2340" },
        { id: 4, title: "Ricomel", category: 'branding', catLabel: t.filter_branding, desc: t.projects.ricomel, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=2198" },
        { id: 5, title: "Express 24", category: 'mobile', catLabel: t.filter_mobile, desc: t.projects.express24, img: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=2306" },
    ];

    const filteredProjects = filter === 'all'
        ? projectsData
        : projectsData.filter(p => p.category === filter);

    return (
        <section id='portfolio' className="py-24 px-6 md:px-12 lg:px-24 bg-[#081449] text-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-black mb-12 tracking-tight"
                >
                    {t.title}
                </motion.h2>

                {/* Filter Buttons */}
                <div className="flex flex-wrap gap-3 mb-16">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setFilter(cat.id)}
                            className={`px-8 py-2.5 rounded-full text-sm font-bold transition-all duration-300 border-2 ${filter === cat.id
                                    ? "bg-white text-[#081449] border-white"
                                    : "bg-transparent text-gray-400 border-gray-700 hover:border-blue-500 hover:text-white"
                                }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Project Grid */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode='popLayout'>
                        {filteredProjects.map((project) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4 }}
                                className="group relative h-[400px] rounded-[35px] overflow-hidden cursor-pointer shadow-2xl border border-white/5"
                            >
                                {/* Image */}
                                <img
                                    src={project.img}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 shadow-inner"
                                    alt={project.title}
                                />

                                {/* Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#081449] via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

                                {/* Content */}
                                <div className="absolute bottom-0 left-0 p-10 w-full">
                                    <span className="text-blue-500 font-bold text-xs uppercase tracking-[3px]">
                                        {project.catLabel}
                                    </span>
                                    <h3 className="text-3xl font-black text-white mt-2 mb-1">
                                        {project.title}
                                    </h3>
                                    <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 leading-relaxed">
                                        {project.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default Portfolio;