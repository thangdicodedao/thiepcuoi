import { motion } from 'framer-motion';

const Loading = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
      className="fixed inset-0 z-[100] bg-wedding-pink flex flex-col items-center justify-center touch-none"
    >
       <motion.p 
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         transition={{ delay: 0.2, duration: 1.5 }}
         className="font-sans text-[11px] md:text-sm tracking-[0.3em] font-medium text-wedding-brown uppercase text-center px-4 drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]"
       >
         Trân trọng kính mời...
       </motion.p>
    </motion.div>
  );
};

export default Loading;
