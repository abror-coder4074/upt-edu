import { motion } from 'framer-motion';
import React from 'react';
import { Code2, Smartphone, Globe2, BarChart3 } from 'lucide-react';

const Services = ({ t }) => { // t propini qabul qilamiz
    // Xizmatlar ro'yxatini komponent ichiga oldik, t dan foydalanish uchun
    const services = [
        {
            title: t.web_title,
            desc: t.web_desc,
            icon: <Globe2 size={40} className="text-blue-500" />
        },
        {
            title: t.mobile_title,
            desc: t.mobile_desc,
            icon: <Smartphone size={40} className="text-purple-500" />,
            active: true // Rasmda ko'rsatilganidek bitta kartani ajratib ko'rsatish uchun
        },
        {
            title: t.software_title,
            desc: t.software_desc,
            icon: <Code2 size={40} className="text-green-500" />
        },
        {
            title: t.marketing_title,
            desc: t.marketing_desc,
            icon: <BarChart3 size={40} className="text-orange-500" />
        }
    ];

    return (
        <section id="services" className="py-24 px-6 md:px-12 lg:px-24 bg-[#081449] relative overflow-hidden">
            <div className="max-w-7xl mx-auto">

                {/* Section Header */}
                <div className="flex flex-col items-center mb-20 text-center">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-blue-500 font-bold uppercase tracking-[5px] text-sm mb-4"
                    >
                        {t.subtitle}
                    </motion.span>
                    <h2 className="text-4xl md:text-5xl font-black text-white italic">
                        {t.title}
                    </h2>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                            className={`group relative p-8 rounded-3xl border transition-all duration-300 backdrop-blur-sm
                ${service.active
                                    ? 'bg-blue-600/10 border-blue-500 shadow-[0_0_30px_rgba(37,99,235,0.2)]'
                                    : 'bg-white/5 border-white/10 hover:border-blue-500/50'}`}
                        >
                            {/* Card Glow Effect */}
                            <div className="absolute inset-0 bg-blue-600 opacity-0 group-hover:opacity-10 blur-[50px] transition-opacity rounded-3xl" />

                            <div className="mb-6 bg-gray-900/50 w-16 h-16 flex items-center justify-center rounded-2xl border border-white/5 group-hover:scale-110 transition-transform">
                                {service.icon}
                            </div>

                            <h3 className={`text-xl font-bold mb-4 transition-colors ${service.active ? 'text-blue-400' : 'text-white group-hover:text-blue-400'}`}>
                                {service.title}
                            </h3>

                            <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-200">
                                {service.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;