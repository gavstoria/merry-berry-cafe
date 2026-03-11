import { motion } from "motion/react";
import { Star } from "lucide-react";
import { IMAGES } from "../constants/images";

const testimonials = [
  {
    id: 1,
    name: "Budi Santoso",
    role: "Pecinta Kopi",
    text: "Tempat yang sempurna untuk melarikan diri dari hiruk pikuk kota. Kopinya enak, suasananya tenang dan terasa seperti di rumah.",
    avatar: IMAGES.testimonials.user1,
  },
  {
    id: 2,
    name: "Elena Wijaya",
    role: "Food Blogger",
    text: "Tempat yang nyaman dengan jiwa. Kopi mereka terasa seperti pelukan hangat, membuat saya ingin kembali lagi dan lagi.",
    avatar: IMAGES.testimonials.user2,
  },
  {
    id: 3,
    name: "Igor Pratama",
    role: "Desainer Grafis",
    text: "Merry Berry adalah tempat andalan saya sebelum memulai hari kerja. Espresso yang kuat, ketenangan, dan pelayanan yang ramah.",
    avatar: IMAGES.testimonials.user3,
  },
  {
    id: 4,
    name: "Olga Putri",
    role: "Mahasiswi",
    text: "Saya sering mampir di sela-sela kuliah. Tempatnya selalu hangat, tenang, dan kopinya lezat. Suka sekali minum cappuccino sambil membaca.",
    avatar: IMAGES.testimonials.user4,
  },
  {
    id: 5,
    name: "Ekaterina Sari",
    role: "Penikmat Croissant",
    text: "Tempat yang luar biasa, sangat nyaman dan penuh kehangatan. Sangat merekomendasikan croissant mereka kepada semua orang.",
    avatar: IMAGES.testimonials.user5,
  },
  {
    id: 6,
    name: "Anastasia",
    role: "Penulis",
    text: "Tempat yang hebat untuk menyendiri dengan diri sendiri. Kopi yang sangat enak, hidangan penutup yang luar biasa.",
    avatar: IMAGES.testimonials.user6,
  },
];

export const Testimonials = () => {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24 space-y-16 relative z-10">
      <div className="space-y-4">
        <h2 className="text-4xl font-bold text-amber-900">Kopi Kami, Emosi Anda</h2>
        <p className="text-stone-500 max-w-md text-sm leading-relaxed">
          Kami membuat kopi dengan sepenuh hati, dan Anda merasakannya dengan jiwa. Inilah yang menciptakan kenyamanan di tempat kami.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-stone-100/50 rounded-[2rem] p-8 space-y-6 hover:bg-white hover:shadow-xl hover:shadow-stone-200/50 transition-all duration-500 border border-transparent hover:border-stone-100"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-stone-200 overflow-hidden flex items-center justify-center border-2 border-white shadow-sm">
                <img 
                  src={item.avatar} 
                  alt={item.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h4 className="font-bold text-amber-900">{item.name}</h4>
                <p className="text-[10px] text-stone-400 uppercase tracking-widest">{item.role}</p>
              </div>
            </div>

            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>

            <p className="text-stone-600 text-sm leading-relaxed italic">
              "{item.text}"
            </p>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-8 pt-8">
        <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-stone-100">
          <div className="w-10 h-10 rounded-lg bg-red-500 flex items-center justify-center text-white font-bold text-xl">
            G
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-xl text-slate-900">5.0</span>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
            <p className="text-[10px] text-stone-400 uppercase tracking-tighter">215 ulasan di Google Maps</p>
          </div>
        </div>
        
        <button className="text-xs font-bold text-stone-400 hover:text-amber-900 transition-colors border-b border-stone-200 pb-1">
          LIHAT SEMUA ULASAN
        </button>
      </div>
    </section>
  );
};

