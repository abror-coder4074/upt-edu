import { motion } from 'framer-motion';
import React from 'react';

const About = ({ t }) => { // t propini qabul qilamiz
    return (
        <section id="about" className="py-24 px-6 md:px-12 lg:px-24 bg-[#081449] text-white overflow-hidden">
            <div className="max-w-6xl mx-auto">

                {/* SARLAVHA QISMI */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="border-l-4 border-blue-600 pl-6 mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white">
                        {t.title}
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-start">

                    {/* CHAP TOMON: ASOSIY MATN */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="text-xl text-gray-300 leading-relaxed space-y-6"
                    >
                        <p>
                            <span className="text-white font-black">UPT</span> — {t.text}
                        </p>
                        <p className="text-lg text-gray-400">
                            {t.mission}
                        </p>
                    </motion.div>

                    {/* O'NG TOMON: IQTIBOS (CARD) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="bg-blue-900/10 border border-white/10 p-10 rounded-[35px] backdrop-blur-md relative"
                    >
                        {/* Orqa fondagi yorug'lik effekti */}
                        <div className="absolute inset-0 bg-blue-600/5 blur-3xl rounded-full -z-10"></div>

                        <p className="text-gray-300 italic mb-8 text-lg md:text-xl leading-relaxed">
                            "{t.quote}"
                        </p>

                        <div className="flex items-center gap-4">
                            <div className="h-1 w-12 bg-blue-600 rounded-full" />
                            <span className="text-sm font-bold uppercase tracking-[3px] text-blue-500">
                                {t.team}
                            </span>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;