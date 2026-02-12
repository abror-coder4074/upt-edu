import { motion } from 'framer-motion';
import { Send, Phone, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';
import React from 'react';

const Contact = ({ t }) => { // t propini qabul qilamiz
    const [status, setStatus] = useState('');

    // Telegramga yuborish funksiyasi
    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus(t.sending || 'Yuborilmoqda...');

        const botToken = "SIZNING_BOT_TOKENINGIZ";
        const chatId = "SIZNING_CHAT_IDINGIZ";

        const formData = new FormData(e.target);
        const text = `🚀 *Yangi Ariza!*%0A%0A👤 Ism: ${formData.get('name')}%0A📞 Tel: ${formData.get('phone')}%0A📝 Xabar: ${formData.get('message')}`;

        try {
            await fetch(`https://api.telegram.org/bot${botToken}/sendMessage?chat_id=${chatId}&text=${text}&parse_mode=markdown`);
            setStatus(t.success || 'Muvaffaqiyatli yuborildi! ✅');
            e.target.reset();
            setTimeout(() => setStatus(''), 3000);
        } catch (error) {
            setStatus(t.error || 'Xatolik yuz berdi ❌');
        }
    };

    return (
        <section id="aloqa" className="py-32 px-6 relative bg-[#081449] text-white overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] -z-10 rounded-full" />

            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Chap tomon: Text & Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-10"
                    >
                        <div>
                            <h2 className="text-5xl md:text-6xl font-black mb-6 leading-[1.1]">
                                {t.title.split('haqiqatga')[0]}
                                <span className="text-blue-500">haqiqatga</span>
                                {t.title.split('haqiqatga')[1]}
                            </h2>
                            <p className="text-gray-400 text-xl max-w-md">
                                {t.desc}
                            </p>
                        </div>

                        <div className="grid gap-6">
                            {[
                                { icon: <Phone />, label: t.phone_title, val: "+998 99 627 99 99" },
                                { icon: <Mail />, label: t.email_title, val: "info@upt.uz" },
                                { icon: <MapPin />, label: t.address_title, val: t.city }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-5 p-6 rounded-[24px] bg-white/5 border border-white/10 hover:border-blue-500/50 transition-all group">
                                    <div className="w-14 h-14 rounded-2xl bg-blue-600/20 flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-lg">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-1">{item.label}</p>
                                        <p className="text-xl font-bold">{item.val}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* O'ng tomon: Forma */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-[40px] blur opacity-20 transition duration-1000"></div>
                        <form
                            onSubmit={handleSubmit}
                            className="relative bg-[#0b1121] border border-white/10 p-8 md:p-12 rounded-[35px] shadow-2xl space-y-6"
                        >
                            <div className="space-y-5">
                                <input
                                    name="name"
                                    type="text"
                                    required
                                    placeholder={t.name_label}
                                    className="w-full bg-white/5 border border-white/10 rounded-[20px] px-6 py-5 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-gray-600 text-white"
                                />
                                <input
                                    name="phone"
                                    type="text"
                                    required
                                    placeholder={t.phone_label}
                                    className="w-full bg-white/5 border border-white/10 rounded-[20px] px-6 py-5 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-gray-600 text-white"
                                />
                                <textarea
                                    name="message"
                                    rows="4"
                                    required
                                    placeholder={t.msg_label}
                                    className="w-full bg-white/5 border border-white/10 rounded-[20px] px-6 py-5 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-gray-600 resize-none text-white"
                                ></textarea>
                            </div>

                            <button className="w-full group bg-blue-600 hover:bg-blue-500 text-white font-black py-6 rounded-[20px] flex items-center justify-center gap-3 transition-all active:scale-95 shadow-xl shadow-blue-600/20 uppercase tracking-widest">
                                {t.send}
                                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>

                            {status && <p className="text-center text-sm font-bold text-blue-400 animate-pulse mt-4">{status}</p>}
                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Contact;