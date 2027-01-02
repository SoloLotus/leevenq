import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFab } from '@/components/layout/WhatsAppFab';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Course } from '@/sections/Course';
import { Program } from '@/sections/Program';
import { Gallery } from '@/sections/Gallery';
import { Reviews } from '@/sections/Reviews';
import { Faq } from '@/sections/Faq';
import { Contact } from '@/sections/Contact';

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="fixed -top-20 left-3 z-[200] rounded-full bg-cocoa px-5 py-3 text-sm font-semibold text-ivory transition-[top] focus:top-3"
      >
        Перейти к содержимому
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Course />
        <Program />
        <Gallery />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
