import { motion } from 'framer-motion';

const photos = [
  '/images/TAJ01519.jpg',
  '/images/TAJ02005AP.jpg',
  '/images/TAJ02183LE.jpg'
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

const Gallery = () => {
  return (
    <section className="py-20 px-4 bg-white/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-script text-5xl md:text-6xl text-wedding-gold mb-4">Album Ảnh Cưới</h2>
          <p className="font-serif text-lg text-wedding-brown">Khoảnh khắc đáng nhớ</p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start"
        >
          {photos.map((photo, index) => (
            <motion.div key={index} variants={item} className="overflow-hidden rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <img 
                src={photo} 
                alt={`Wedding moment ${index + 1}`} 
                className="w-full h-auto hover:scale-105 transition-transform duration-700 ease-out object-cover"
                loading="lazy"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
