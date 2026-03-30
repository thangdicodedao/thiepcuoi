import Hero from './components/Hero';
import EventInfo from './components/EventInfo';
import Gallery from './components/Gallery';
import RSVP from './components/RSVP';
import GiftBox from './components/GiftBox';
import MusicPlayer from './components/MusicPlayer';
import Loading from './components/Loading';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Khoá cuộn trang khi đang hiển thị màng hình Loading
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isLoading]);

  // Bộ hẹn giờ tắt màn hình Loading sau 2 giây
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative selection:bg-wedding-gold selection:text-white">
      
      {/* Hiệu ứng Loading nổi đè lên trên cùng */}
      <AnimatePresence>
        {isLoading && <Loading />}
      </AnimatePresence>

      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-wedding-gold transform origin-left z-50"
        style={{ scaleX }}
      />
      
      <main className="min-h-screen bg-wedding-pink overflow-x-hidden">
        <Hero />
        
        <div className="relative z-10 bg-white">
          <div className="absolute top-0 w-full h-12 -mt-12 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
          <EventInfo />
        </div>

        <Gallery />
        <RSVP />
        <GiftBox />
        
        {/* Footer */}
        <footer className="bg-wedding-pink py-12 text-center border-t border-wedding-pink-dark">
          <p className="font-script text-4xl md:text-5xl text-wedding-gold mb-2 flex items-center justify-center">
            Hoàng Linh <span className="text-2xl md:text-3xl text-rose-500 mx-2 md:mx-3 drop-shadow-sm font-sans">♥</span> Phạm Đạt
          </p>
          <p className="font-sans text-xs text-wedding-brown opacity-70 mt-2">
            © 2026. Rất hân hạnh được đón tiếp!
          </p>
        </footer>
      </main>

      <MusicPlayer />
    </div>
  );
}

export default App;
