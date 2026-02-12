import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import { translations } from './constants/translations'; // Tarjimalarni import qilish
import Courses from './components/Courses';

function App() {
  const [lang, setLang] = useState('uz'); // Til holati
  const t = translations[lang]; // Tanlangan tildagi matnlar

  return (
    <div className="relative font-sans antialiased text-white">
      <div className="fixed inset-0 bg-[#0b1647] -z-10" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_right,#1e3a8a_0%,transparent_50%)] -z-10 opacity-60" />

      {/* Navbar ga tilni o'zgartirish funksiyasini beramiz */}
      <Navbar lang={lang} setLang={setLang} t={t.nav} />
      
      <main>
        <Hero t={t.hero} />
        <About t={t.about} />
        <Services t={t.services} />
        <Portfolio t={t.portfolio} /> {/* Portfolio ichida filterlar bo'lgani uchun lang kerak */}
        <Courses t={t.courses} /> {/* Kurslar bo'limi uchun tarjimalar */}
        <Contact t={t.contact} />
      </main>
    </div>
  );
}

export default App;