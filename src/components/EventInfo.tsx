import { MapPin, CalendarClock } from 'lucide-react';
import { motion } from 'framer-motion';

const EventInfo = () => {
  return (
    <section className="py-20 px-4 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-script text-5xl md:text-6xl text-wedding-gold mb-4">Sự kiện Cưới</h2>
        <p className="font-serif text-lg text-wedding-brown">Sự hiện diện của Quý vị là niềm vinh hạnh cho gia đình chúng tôi</p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Bride's Party */}
        <motion.div 
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8 }}
           viewport={{ once: true }}
           className="bg-white rounded-2xl p-8 shadow-sm border border-wedding-pink-dark relative overflow-hidden text-center"
        >
          <h3 className="font-serif text-2xl font-semibold text-wedding-brown mb-2">LỄ VU QUY (NHÀ GÁI)</h3>
          <p className="font-sans text-sm text-gray-500 mb-6">Được tổ chức vào lúc</p>

          <div className="flex flex-col items-center justify-center space-y-4 mb-8">
            <div className="bg-wedding-pink w-36 h-36 rounded-full border border-wedding-pink-dark flex flex-col items-center justify-center mb-2 shadow-sm">
              <span className="font-sans text-[13px] text-wedding-brown/80 block mb-1">4/4/2026</span>
              <span className="font-serif text-6xl text-wedding-gold block leading-none mb-2">04</span>
              <div className="border-t border-wedding-brown/30 pt-1.5 w-3/4 text-center">
                <span className="font-sans text-xs font-medium tracking-wide">THỨ BẢY</span>
              </div>
            </div>
            <div className="flex items-center text-wedding-brown font-medium">
              <CalendarClock className="w-5 h-5 mr-2" />
              <span>16:00 Phút</span>
            </div>
          </div>

          <p className="font-sans text-sm text-wedding-brown mb-2 opacity-80">(Tức ngày 17 tháng 02 năm Bính Ngọ)</p>

          <div className="border-t border-wedding-pink mt-6 pt-6 mb-6">
            <h4 className="font-serif font-medium text-lg mb-2">TẠI TƯ GIA NHÀ GÁI</h4>
            <p className="font-sans text-wedding-brown text-sm leading-relaxed mb-4">
              Xóm Đông 2, Khu Phố Mộ Đạo,<br />Phường Bồng Lai, Tỉnh Bắc Ninh
            </p>
            <a 
              href="https://maps.google.com/?q=Xóm+Đông+2,+Bồng+Lai,+Bắc+Ninh" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center font-sans text-sm font-medium bg-wedding-pink-dark text-wedding-brown px-6 py-2 rounded-full hover:bg-wedding-gold hover:text-white transition-colors"
            >
              <MapPin className="w-4 h-4 mr-2" /> Xem Bản Đồ
            </a>
          </div>
        </motion.div>

        {/* Groom's Party */}
        <motion.div 
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8 }}
           viewport={{ once: true }}
           className="bg-white rounded-2xl p-8 shadow-sm border border-wedding-pink-dark relative overflow-hidden text-center"
        >

          <h3 className="font-serif text-2xl font-semibold text-wedding-brown mb-2">LỄ THÀNH HÔN (NHÀ TRAI)</h3>
          <p className="font-sans text-sm text-gray-500 mb-6">Được tổ chức vào lúc</p>

          <div className="flex flex-col items-center justify-center space-y-4 mb-8">
            <div className="bg-wedding-pink w-36 h-36 rounded-full border border-wedding-pink-dark flex flex-col items-center justify-center mb-2 shadow-sm">
              <span className="font-sans text-[13px] text-wedding-brown/80 block mb-1">5/4/2026</span>
              <span className="font-serif text-6xl text-wedding-gold block leading-none mb-2">05</span>
              <div className="border-t border-wedding-brown/30 pt-1.5 w-3/4 text-center">
                <span className="font-sans text-xs font-medium tracking-wide">CHỦ NHẬT</span>
              </div>
            </div>
            <div className="flex items-center text-wedding-brown font-medium">
              <CalendarClock className="w-5 h-5 mr-2" />
              <span>13:00 Phút</span>
            </div>
          </div>

          <p className="font-sans text-sm text-wedding-brown mb-2 opacity-80">(Tức ngày 18 tháng 02 năm Bính Ngọ)</p>

          <div className="border-t border-wedding-pink mt-6 pt-6 mb-6">
            <h4 className="font-serif font-medium text-lg mb-2">TẠI TƯ GIA NHÀ TRAI</h4>
            <p className="font-sans text-wedding-brown text-sm leading-relaxed mb-4">
              80 Vũ Huy Dực, Khu Phố Mao Trung,<br />Phường Phương Liễu, Tỉnh Bắc Ninh
            </p>
            <a 
              href="https://maps.google.com/?q=80+Vũ+Huy+Dực,+Phương+Liễu,+Bắc+Ninh" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center font-sans text-sm font-medium bg-wedding-pink-dark text-wedding-brown px-6 py-2 rounded-full hover:bg-wedding-gold hover:text-white transition-colors"
            >
              <MapPin className="w-4 h-4 mr-2" /> Xem Bản Đồ
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EventInfo;
