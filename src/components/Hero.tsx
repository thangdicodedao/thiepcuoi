import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-wedding-pink flex flex-col items-center justify-end pb-[10vh] md:pb-[15vh] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/TAJ01440LE.jpg" 
          alt="Wedding Couple" 
          className="w-full h-full object-cover object-[30%_25%] "
        />
        
        {/* Soft bottom gradient overlay: restricted to bottom half only so faces are completely untouched */}
        <div className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-wedding-pink via-wedding-pink/60 to-transparent p-[1px]"></div>
      </div>

      <div className="relative z-30 text-center px-4 md:px-0 w-full flex flex-col items-center">
        
        {/* Invitation Text moved back down */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="mb-4 md:mb-6"
        >
          <p className="font-sans text-[11px] md:text-sm tracking-[0.3em] font-semibold text-wedding-brown uppercase !leading-relaxed inline-block border-b border-wedding-brown/40 pb-2 [text-shadow:0_0_8px_#fff,_0_0_16px_#fff,_0_0_24px_#fff,_0_0_32px_#fff]">
            Trân Trọng Kính Mời Tới Dự<br className="md:hidden" /> Lễ Thành Hôn
          </p>
        </motion.div>

        {/* Names */}
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1.5, delay: 0.5 }}
           className="flex flex-col md:flex-row items-center justify-center mb-8 md:mb-10 w-full"
        >
           <h1 className="font-script text-[60px] md:text-8xl lg:text-[110px] text-wedding-gold leading-[0.9] drop-shadow-[0_2px_4px_rgba(255,255,255,0.8)]">
             Hoàng Linh
           </h1>
           <span className="text-3xl md:text-5xl text-rose-500 my-2 md:my-0 md:mx-8 drop-shadow-sm">♥</span>
           <h1 className="font-script text-[60px] md:text-8xl lg:text-[110px] text-wedding-gold leading-[0.9] drop-shadow-[0_2px_4px_rgba(255,255,255,0.8)]">
             Phạm Đạt
           </h1>
        </motion.div>

        {/* Date */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="bg-white/85 backdrop-blur-md px-10 py-3.5 rounded-full inline-block border border-wedding-gold/30 shadow-sm"
        >
          <p className="font-sans text-xs md:text-sm tracking-[0.25em] font-medium text-wedding-brown uppercase">
            Chủ Nhật <span className="mx-2 text-wedding-pink-dark">|</span> 05 . 04 . 2026
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
