import { motion } from 'framer-motion';
import { Send, Phone, Mail, MapPin, Instagram, Telegram, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative pt-24 pb-12 px-6 md:px-12 lg:px-24 overflow-hidden">
      {/* Orqa fondagi yorug'lik effekti */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/20 blur-[120px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-20">
          
          {/* Chap tomon: Sarlavha va Kontaktlar */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <h2 className="text-5xl md:text-7xl font-black leading-tight">
              Keling, birga <br /> 
              <span className="text-blue-500">yaratamiz!</span>
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-600 transition-all">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Bizga qo'ng'iroq qiling</p>
                  <p className="text-xl font-bold">+998 71 200 70 07</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-600 transition-all">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Manzil</p>
                  <p className="text-xl font-bold">Toshkent sh., Yunusobod tuman</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* O'ng tomon: Glassmorphism Kontakt Forma */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl relative"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Ismingiz" className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:border-blue-500 outline-none transition-all" />
                <input type="text" placeholder="Telefon" className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:border-blue-500 outline-none transition-all" />
              </div>
              <textarea placeholder="Loyiha haqida qisqacha..." rows="4" className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:border-blue-500 outline-none transition-all resize-none"></textarea>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-xl flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-blue-600/30">
                Xabar yuborish <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>

        {/* Pastki chiziq va Socials */}
        <div className="border-t border-white/10 pt-12 flex flex-col md:row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center font-black">UPT</div>
             <span className="text-2xl font-black tracking-tighter italic">UPT Project</span>
          </div>

          <div className="flex gap-6">
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"><Telegram size={20}/></a>
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"><Instagram size={20}/></a>
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"><Facebook size={20}/></a>
          </div>

          <p className="text-gray-500 text-sm">© 2024 UPT Project. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;