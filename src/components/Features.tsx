import { motion } from "motion/react";
import { User } from "lucide-react";
import { IMAGES } from "../constants/images";

export const Features = () => {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-amber-900/5 rounded-[2rem] h-[400px] flex items-center justify-center border border-amber-900/10 order-2 md:order-1 overflow-hidden"
      >
        <img 
          src={IMAGES.features.beans} 
          alt="Coffee Beans" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-stone-100 rounded-[2rem] p-12 flex flex-col justify-center order-1 md:order-2"
      >
        <h2 className="text-4xl font-bold text-amber-900 mb-12">
          Setiap Detail<br />Sangat Berarti
        </h2>
        
        <div className="grid grid-cols-2 gap-x-8 gap-y-10">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
              <div className="w-5 h-5 rounded-full border-2 border-amber-700" />
            </div>
            <h3 className="font-bold text-sm text-amber-900">Biji Kopi Pilihan</h3>
            <p className="text-xs text-stone-500 leading-relaxed">Disangrai dengan presisi untuk aroma yang kaya.</p>
          </div>

          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
              <div className="w-5 h-5 bg-amber-200 rounded-sm" />
            </div>
            <h3 className="font-bold text-sm text-amber-900">Susu Lokal Segar</h3>
            <p className="text-xs text-stone-500 leading-relaxed">Kualitas terjaga dengan susu pilihan tanpa tambahan.</p>
          </div>

          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
              <User className="w-5 h-5 text-amber-700" />
            </div>
            <h3 className="font-bold text-sm text-amber-900">Barista Ahli</h3>
            <p className="text-xs text-stone-500 leading-relaxed">Tim profesional dengan standar seduhan tertinggi.</p>
          </div>

          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
              <div className="w-5 h-3 border-2 border-amber-700 rounded-sm" />
            </div>
            <h3 className="font-bold text-sm text-amber-900">Ruang Nyaman</h3>
            <p className="text-xs text-stone-500 leading-relaxed">Interior hangat untuk bekerja maupun bersantai.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

