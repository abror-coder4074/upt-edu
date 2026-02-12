import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Monitor, Award, ArrowRight } from 'lucide-react';

const Courses = ({ t }) => {
    const [filter, setFilter] = useState('all');

    const courseList = [
        { id: 1, category: 'cert', ...t.list.ic3, icon: <Award className="text-yellow-500" />, duration: "3" },
        { id: 2, category: 'science', ...t.list.math, icon: <BookOpen className="text-green-500" />, duration: "9" },
        { id: 3, category: 'science', ...t.list.physics, icon: <BookOpen className="text-blue-500" />, duration: "9" },
        { id: 4, category: 'it', ...t.list.data_science, icon: <Monitor className="text-purple-500" />, duration: "6" },
        { id: 5, category: 'it', ...t.list.frontend, icon: <Monitor className="text-cyan-500" />, duration: "6" },
        { id: 6, category: 'it', ...t.list.backend, icon: <Monitor className="text-red-500" />, duration: "6" },
        { id: 7, category: 'science', ...t.list.biology, icon: <BookOpen className="text-emerald-500" />, duration: "9" },
        { id: 8, category: 'science', ...t.list.chemistry, icon: <BookOpen className="text-orange-500" />, duration: "9" },
    ];

    const filtered = filter === 'all' ? courseList : courseList.filter(c => c.category === filter);

    return (
        <section id="courses" className="py-24 px-6 bg-[#081449] text-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-blue-500 font-bold tracking-[5px] uppercase text-sm block mb-4">
                        {t.subtitle}
                    </motion.span>
                    <h2 className="text-4xl md:text-5xl font-black italic">{t.title}</h2>
                </div>

                {/* Filtrlar */}
                <div className="flex flex-wrap justify-center gap-4 mb-16">
                    {[
                        { id: 'all', label: t.category_all },
                        { id: 'it', label: t.category_it },
                        { id: 'science', label: t.category_science },
                        { id: 'cert', label: t.category_cert }
                    ].map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setFilter(cat.id)}
                            className={`px-8 py-3 rounded-2xl font-bold transition-all border-2 ${filter === cat.id ? 'bg-blue-600 border-blue-600 shadow-lg shadow-blue-600/30' : 'bg-white/5 border-white/10 hover:border-blue-500/50'
                                }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Kurslar Setkasi */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <AnimatePresence mode='popLayout'>
                        {filtered.map((course) => (
                            <motion.div
                                key={course.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="group p-8 rounded-[30px] bg-white/5 border border-white/10 hover:bg-blue-600/10 hover:border-blue-500 transition-all flex flex-col"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-gray-900/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-xl">
                                    {course.icon}
                                </div>
                                <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition-colors">{course.title}</h3>
                                <p className="text-gray-400 text-sm mb-6 flex-grow">{course.desc}</p>

                                <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                                    <div className="text-xs text-gray-500 uppercase font-black">
                                        {t.duration} <span className="text-white ml-1">{course.duration} {t.month}</span>
                                    </div>
                                    <motion.button whileHover={{ x: 5 }} className="text-blue-500">
                                        <ArrowRight size={20} />
                                    </motion.button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default Courses;