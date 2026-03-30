import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Check, X, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

// TODO: Replace this URL with your Google Apps Script Web App URL
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyECfISPYmo-aEc7KJqha9JytoTFvWvO-oGCuIsl2GUXDCNzOteLU_GOjx2JIP72pQ0Sw/exec';

type RSVPFormInputs = {
  name: string;
  attendance: string;
  guestOf: string;
  guestCount?: number;
};

const RSVP = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset, watch, setValue, getValues } = useForm<RSVPFormInputs>({
    defaultValues: { guestCount: 1 }
  });
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const onSubmit: SubmitHandler<RSVPFormInputs> = async (data) => {
    try {
      if (!SCRIPT_URL) {
         console.log("Form Data (No Script URL provided):", data);
         // Simulate network request
         await new Promise(resolve => setTimeout(resolve, 1500));
         setSubmitStatus('success');
         reset();
         return;
      }

      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("attendance", data.attendance);
      formData.append("guestOf", data.guestOf);
      formData.append("guestCount", data.guestCount ? data.guestCount.toString() : "1");

      await fetch(SCRIPT_URL, {
        method: 'POST',
        body: formData,
        mode: 'no-cors' // Use no-cors to avoid CORS issues with simple Google Scripts
      });

      setSubmitStatus('success');
      reset();
    } catch (error) {
      console.error(error);
      setSubmitStatus('error');
    }
  };

  return (
    <section className="py-20 px-4 bg-wedding-pink overflow-hidden relative">

      <div className="max-w-xl mx-auto bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-wedding-pink-dark relative z-10">
        <div className="text-center mb-8">
          <h2 className="font-script text-6xl md:text-5xl text-wedding-gold mb-2 leading-tight md:whitespace-nowrap">
            Đăng Ký <br className="md:hidden" />
            <span className="hidden md:inline"> </span>Tham Dự
          </h2>
          <p className="font-sans text-sm text-wedding-brown">Phản hồi của bạn giúp chúng tôi chuẩn bị chu đáo hơn</p>
        </div>

        {submitStatus === 'success' ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="text-center py-8"
          >
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">✓</div>
            <h3 className="font-serif text-2xl text-wedding-brown mb-2">Cảm ơn bạn!</h3>
            <p className="font-sans text-gray-600">Lời hồi đáp của bạn đã được gửi thành công.</p>
            <button 
              onClick={() => setSubmitStatus('idle')}
              className="mt-6 px-6 py-2 border border-wedding-brown text-wedding-brown rounded-full hover:bg-wedding-brown hover:text-white transition-colors"
            >
              Gửi thêm phản hồi
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block font-sans text-sm font-medium text-wedding-brown mb-2">Tên của bạn *</label>
              <input 
                {...register("name", { required: "Vui lòng nhập tên của bạn" })}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-wedding-gold focus:border-transparent transition-all font-sans"
                placeholder="Nhập họ và tên"
              />
              {errors.name && <p className="text-red-500 text-xs mt-1 font-sans">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block font-sans text-sm font-medium text-wedding-brown mb-2">Bạn có đến không? *</label>
              <div className="space-y-3">
                <label className={`flex items-center space-x-3 cursor-pointer p-4 rounded-xl border-2 transition-all ${watch('attendance') === 'Tôi sẽ đến' ? 'border-green-500 bg-green-50/50' : 'border-gray-100 bg-gray-50/50 hover:bg-gray-100'}`}>
                  <input type="radio" value="Tôi sẽ đến" {...register("attendance", { required: "Vui lòng chọn trạng thái" })} className="hidden" />
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${watch('attendance') === 'Tôi sẽ đến' ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400'}`}>
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className={`font-sans font-medium ${watch('attendance') === 'Tôi sẽ đến' ? 'text-green-700' : 'text-gray-600'}`}>Tôi sẽ đến</span>
                </label>

                <label className={`flex items-center space-x-3 cursor-pointer p-4 rounded-xl border-2 transition-all ${watch('attendance') === 'Rất tiếc, tôi không thể đến' ? 'border-red-400 bg-red-50/50' : 'border-gray-100 bg-gray-50/50 hover:bg-gray-100'}`}>
                  <input type="radio" value="Rất tiếc, tôi không thể đến" {...register("attendance")} className="hidden" />
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${watch('attendance') === 'Rất tiếc, tôi không thể đến' ? 'bg-red-400 text-white' : 'bg-gray-200 text-gray-400'}`}>
                    <X className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className={`font-sans font-medium ${watch('attendance') === 'Rất tiếc, tôi không thể đến' ? 'text-red-600' : 'text-gray-600'}`}>Rất tiếc, tôi không thể đến</span>
                </label>

                <label className={`flex items-center space-x-3 cursor-pointer p-4 rounded-xl border-2 transition-all ${watch('attendance') === 'Chưa chắc chắn' ? 'border-yellow-400 bg-yellow-50/50' : 'border-gray-100 bg-gray-50/50 hover:bg-gray-100'}`}>
                  <input type="radio" value="Chưa chắc chắn" {...register("attendance")} className="hidden" />
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${watch('attendance') === 'Chưa chắc chắn' ? 'bg-yellow-400 text-white' : 'bg-gray-200 text-gray-400'}`}>
                    <HelpCircle className="w-3.5 h-3.5 stroke-[2]" />
                  </div>
                  <span className={`font-sans font-medium ${watch('attendance') === 'Chưa chắc chắn' ? 'text-yellow-600' : 'text-gray-600'}`}>Chưa chắc chắn</span>
                </label>
              </div>

              {watch('attendance') === 'Tôi sẽ đến' && (
                <motion.div 
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                  className="p-4 rounded-xl border border-gray-100 bg-white shadow-sm flex items-center justify-between"
                >
                  <input type="hidden" {...register("guestCount")} />
                  <span className="font-sans font-medium text-sm text-gray-600">Số lượng khách</span>
                  <div className="flex items-center space-x-4">
                    <button 
                      type="button"
                      onClick={() => {
                        const current = getValues('guestCount') || 1;
                        if (current > 1) setValue('guestCount', current - 1);
                      }}
                      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-gray-300 hover:bg-gray-50 transition-colors"
                    >
                      <span className="text-xl leading-none mb-0.5 font-light">-</span>
                    </button>
                    <span className="font-sans font-medium text-lg w-4 text-center text-gray-700">{watch('guestCount')}</span>
                    <button 
                      type="button"
                      onClick={() => {
                        const current = getValues('guestCount') || 1;
                        setValue('guestCount', current + 1);
                      }}
                      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-gray-300 hover:bg-gray-50 transition-colors"
                    >
                      <span className="text-xl leading-none mb-0.5 font-light">+</span>
                    </button>
                  </div>
                </motion.div>
              )}
              {errors.attendance && <p className="text-red-500 text-xs mt-1 font-sans">{errors.attendance.message}</p>}
            </div>

            <div>
              <label className="block font-sans text-sm font-medium text-wedding-brown mb-2">Bạn là khách của? *</label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                <label className={`flex items-center space-x-3 cursor-pointer p-4 rounded-xl border-2 transition-all h-full ${watch('guestOf') === 'Khách Nhà Trai' ? 'border-wedding-gold bg-wedding-pink/50' : 'border-gray-100 bg-gray-50/50 hover:bg-gray-100'}`}>
                  <input type="radio" value="Khách Nhà Trai" {...register("guestOf", { required: "Vui lòng chọn" })} className="hidden" />
                  <div className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${watch('guestOf') === 'Khách Nhà Trai' ? 'border-wedding-gold' : 'border-gray-300'}`}>
                    {watch('guestOf') === 'Khách Nhà Trai' && <div className="w-2.5 h-2.5 bg-wedding-gold rounded-full"></div>}
                  </div>
                  <div className="flex flex-col">
                    <span className={`font-sans font-medium text-sm ${watch('guestOf') === 'Khách Nhà Trai' ? 'text-wedding-brown' : 'text-gray-600'}`}>Nhà Trai</span>
                    <span className={`font-sans text-xs ${watch('guestOf') === 'Khách Nhà Trai' ? 'text-wedding-brown/80' : 'text-gray-400'}`}>(Chú rể)</span>
                  </div>
                </label>

                <label className={`flex items-center space-x-3 cursor-pointer p-4 rounded-xl border-2 transition-all h-full ${watch('guestOf') === 'Khách Nhà Gái' ? 'border-wedding-gold bg-wedding-pink/50' : 'border-gray-100 bg-gray-50/50 hover:bg-gray-100'}`}>
                  <input type="radio" value="Khách Nhà Gái" {...register("guestOf")} className="hidden" />
                  <div className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${watch('guestOf') === 'Khách Nhà Gái' ? 'border-wedding-gold' : 'border-gray-300'}`}>
                    {watch('guestOf') === 'Khách Nhà Gái' && <div className="w-2.5 h-2.5 bg-wedding-gold rounded-full"></div>}
                  </div>
                  <div className="flex flex-col">
                    <span className={`font-sans font-medium text-sm ${watch('guestOf') === 'Khách Nhà Gái' ? 'text-wedding-brown' : 'text-gray-600'}`}>Nhà Gái</span>
                    <span className={`font-sans text-xs ${watch('guestOf') === 'Khách Nhà Gái' ? 'text-wedding-brown/80' : 'text-gray-400'}`}>(Cô dâu)</span>
                  </div>
                </label>

                <label className={`flex items-center space-x-3 cursor-pointer p-4 rounded-xl border-2 transition-all h-full ${watch('guestOf') === 'Khách Cả hai' ? 'border-wedding-gold bg-wedding-pink/50' : 'border-gray-100 bg-gray-50/50 hover:bg-gray-100'}`}>
                  <input type="radio" value="Khách Cả hai" {...register("guestOf")} className="hidden" />
                  <div className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${watch('guestOf') === 'Khách Cả hai' ? 'border-wedding-gold' : 'border-gray-300'}`}>
                     {watch('guestOf') === 'Khách Cả hai' && <div className="w-2.5 h-2.5 bg-wedding-gold rounded-full"></div>}
                  </div>
                  <div className="flex flex-col justify-center">
                    <span className={`font-sans font-medium text-sm ${watch('guestOf') === 'Khách Cả hai' ? 'text-wedding-brown' : 'text-gray-600'}`}>Khách Cả hai</span>
                  </div>
                </label>
              </div>
              {errors.guestOf && <p className="text-red-500 text-xs mt-1 font-sans">{errors.guestOf.message}</p>}
            </div>

            {submitStatus === 'error' && (
              <p className="text-red-500 text-sm font-sans text-center">Có lỗi xảy ra, vui lòng thử lại sau.</p>
            )}

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-wedding-brown text-white font-sans font-medium py-3 rounded-lg hover:bg-wedding-gold transition-colors disabled:opacity-70 flex justify-center items-center"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                "Xác nhận"
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default RSVP;
