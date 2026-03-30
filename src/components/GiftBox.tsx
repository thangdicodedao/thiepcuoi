import { motion, AnimatePresence } from 'framer-motion';
import { Copy, CheckCircle2, Download } from 'lucide-react';
import { useState } from 'react';

const GiftBox = () => {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = async (text: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        // Fallback cho điện thoại mượn mạng Local không có HTTPS
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        document.body.appendChild(textArea);
        textArea.select();
        try {
          document.execCommand('copy');
        } catch (err) {
          console.error('Hành động copy bị từ chối', err);
        } finally {
          textArea.remove();
        }
      }
      setCopiedText(text);
      setTimeout(() => {
        setCopiedText(null);
      }, 2500);
    } catch (err) {
      console.error('Lỗi khi copy: ', err);
    }
  };

  return (
    <section className="py-20 px-4 bg-white relative">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-script text-5xl md:text-6xl text-wedding-gold mb-4">Hộp Mừng Cưới</h2>
        <p className="font-serif text-lg text-wedding-brown mb-12 px-4">
          Sự hiện diện của quý vị là món quà quý giá nhất đối với chúng tôi.<br className="hidden md:block"/> Nếu quý vị muốn gửi quà mừng, có thể tham khảo thông tin dưới đây.
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {/* Groom QR */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-wedding-pink rounded-3xl p-8 border border-wedding-pink-dark shadow-sm flex flex-col items-center"
          >
            <h3 className="font-serif text-xl font-medium text-wedding-brown mb-4 border-b border-wedding-brown/20 pb-2 w-full">Đến Chú Rể</h3>
            
            <div className="relative bg-white p-4 rounded-xl shadow-inner mb-4 w-48 h-48 flex items-center justify-center">
              <img 
                src="/images/vietcombank.png" 
                alt="QR Chú Rể" 
                className="w-full h-full object-cover"
              />
              <a 
                href="/images/vietcombank.png" 
                download="QR_Chu_Re.png" 
                className="absolute -bottom-3 -right-3 bg-white p-2.5 rounded-full shadow border border-gray-100 text-wedding-brown hover:text-wedding-gold hover:bg-gray-50 transition-all z-10"
                title="Tải mã QR"
              >
                <Download size={18} />
              </a>
            </div>
            
            <div className="font-sans text-sm text-wedding-brown w-full text-left space-y-2 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <p><strong>Ngân hàng:</strong> Vietcombank</p>
              
              <div className="flex items-center space-x-2">
                <p className="whitespace-nowrap text-[13px] sm:text-sm"><strong>STK:</strong> <span className="ml-1">QRGD035100108690701</span></p>
                <button 
                  onClick={() => handleCopy('QRGD035100108690701')}
                  className="p-1 rounded-md hover:bg-gray-100 text-wedding-brown/70 hover:text-wedding-gold transition-colors"
                  title="Sao chép số tài khoản"
                >
                  <Copy size={15} />
                </button>
              </div>

              <p><strong>Chủ thẻ:</strong> PHAM VAN DAT</p>
            </div>
          </motion.div>

          {/* Bride QR */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-wedding-pink rounded-3xl p-8 border border-wedding-pink-dark shadow-sm flex flex-col items-center"
          >
            <h3 className="font-serif text-xl font-medium text-wedding-brown mb-4 border-b border-wedding-brown/20 pb-2 w-full">Đến Cô Dâu</h3>
            
            <div className="relative bg-white p-4 rounded-xl shadow-inner mb-4 w-48 h-48 flex items-center justify-center">
              <img 
                src="/images/bidv.png" 
                alt="QR Cô Dâu" 
                className="w-full h-full object-cover"
              />
              <a 
                href="/images/bidv.png" 
                download="QR_Co_Dau.png" 
                className="absolute -bottom-3 -right-3 bg-white p-2.5 rounded-full shadow border border-gray-100 text-wedding-brown hover:text-wedding-gold hover:bg-gray-50 transition-all z-10"
                title="Tải mã QR"
              >
                <Download size={18} />
              </a>
            </div>

            <div className="font-sans text-sm text-wedding-brown w-full text-left space-y-2 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <p><strong>Ngân hàng:</strong> BIDV</p>
              
              <div className="flex items-center space-x-2">
                <p className="whitespace-nowrap text-[13px] sm:text-sm"><strong>STK:</strong> <span className="ml-1">2152540552</span></p>
                <button 
                  onClick={() => handleCopy('2152540552')}
                  className="p-1 rounded-md hover:bg-gray-100 text-wedding-brown/70 hover:text-wedding-gold transition-colors"
                  title="Sao chép số tài khoản"
                >
                  <Copy size={15} />
                </button>
              </div>

              <p><strong>Chủ thẻ:</strong> HOANG HONG LINH</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Copied Toast Notification */}
      <AnimatePresence>
        {copiedText && (
          <motion.div
            initial={{ opacity: 0, y: 20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 10, x: '-50%' }}
            className="fixed bottom-12 left-1/2 z-50 bg-white border border-green-500 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.1)] px-5 py-3 flex items-center space-x-2"
          >
            <CheckCircle2 size={20} className="text-green-500" />
            <span className="font-sans font-medium text-green-700 whitespace-nowrap text-sm">Đã sao chép thành công</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GiftBox;
