import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { IMAGES } from "../constants/images";

export const Story = () => {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-stone-100 rounded-[2rem] p-12 flex flex-col justify-between"
      >
        <div className="space-y-6">
          <h2 className="text-4xl font-bold text-amber-900 leading-tight">
            Cerita Dimulai dari<br />Secangkir Kopi
          </h2>
          <p className="text-stone-500 leading-relaxed max-w-sm">
            Kami percaya bahwa setiap cangkir kopi memiliki kisahnya sendiri. Di Merry Berry, kami menyeduh kehangatan dan kenyamanan untuk menemani setiap momen berharga Anda.
          </p>
        </div>
        <div className="flex gap-4 mt-12">
          <button className="p-3 rounded-full bg-amber-900/10 text-amber-900 hover:bg-amber-900 hover:text-white transition-all">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button className="p-3 rounded-full bg-amber-900/10 text-amber-900 hover:bg-amber-900 hover:text-white transition-all">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-amber-900/5 rounded-[2rem] h-[400px] flex items-center justify-center border border-amber-900/10 overflow-hidden"
      >
        <img 
          src={IMAGES.story.barista} 
          alt="Barista Story" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>
    </div>
  );
};

