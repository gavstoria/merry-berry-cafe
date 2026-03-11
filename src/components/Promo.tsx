import { motion } from "motion/react";
import { IMAGES } from "../constants/images";

export const Promo = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-stone-100 rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row items-center relative"
    >
      <div className="p-12 md:p-20 flex flex-col gap-6 md:w-3/5 z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-amber-900 leading-tight">
          Setiap Tegukan Adalah<br />Kehangatan
        </h2>
        <p className="text-stone-500 leading-relaxed max-w-sm">
          Dapatkan croissant gratis untuk setiap pembelian pertama melalui website kami. Kami senang menyambut Anda di rumah kedua Anda.
        </p>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-fit px-10 py-4 rounded-2xl bg-amber-900 text-white font-bold text-xs tracking-widest hover:bg-amber-800 transition-all uppercase mt-4"
        >
          Ambil Bonus Hangat
        </motion.button>
      </div>
      
      {/* Large Image (Croissant) */}
      <div className="md:w-2/5 h-[300px] md:h-full relative flex items-center justify-center p-8 md:p-0">
        <div className="w-64 h-64 md:w-96 md:h-96 rounded-full bg-white shadow-xl flex items-center justify-center border-8 border-stone-50 relative overflow-hidden">
          <img 
            src={IMAGES.promo.pastry} 
            alt="Promo Pastry" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {/* Decorative plate pattern */}
          <div className="absolute inset-0 border-[1px] border-amber-900/5 rounded-full scale-90" />
          <div className="absolute inset-0 border-[1px] border-amber-900/5 rounded-full scale-75" />
        </div>
      </div>

      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-amber-100/30 to-transparent pointer-events-none" />
    </motion.div>
  );
};

