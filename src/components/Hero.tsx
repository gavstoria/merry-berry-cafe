import { motion, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import { Coffee } from "lucide-react";
import { useRef, useEffect } from "react";
import { scrollFrames } from "../constants/scroll-frames";

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  // Lacak progress scroll spesifik di dalam container peregangan tinggi
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Petakan progress scroll (0-1) ke frame gambar spesifik (0-239)
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const frameIndex = Math.floor(latest * (scrollFrames.length - 1));
    if (imgRef.current) {
      imgRef.current.src = scrollFrames[frameIndex];
    }
  });

  // Pre-load frames agar animasinya smooth
  useEffect(() => {
    scrollFrames.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Animasi text terhubung dengan scroll:
  // Teks tersembunyi sepenuhnya di titik 0.
  // Akan mulai muncul perlahan pada 5% scroll (0.05) dan tampil penuh pada 20% scroll (0.2).
  const textOpacity = useTransform(scrollYProgress, [0, 0.05, 0.2], [0, 0, 1]);
  const textY = useTransform(scrollYProgress, [0, 0.05, 0.2], [60, 60, 0]);

  return (
    // Buat pembungkus yang cukup tinggi agar pengguna bisa melakukan "scroll"
    // Tinggi 400vh akan membuat simulasi scroll sepanjang 4x tinggi layar
    <section ref={containerRef} className="relative h-[400vh] w-full bg-stone-950">

      {/* Sticky Container - Ini yang akan tetap nempel di layar selagi area h-[400vh] di-scroll */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center">

        {/* Background Image Sequence */}
        <div className="absolute inset-0 z-0">
          <img
            ref={imgRef}
            src={scrollFrames[0]}
            alt="Hero Animation Frame"
            className="w-full h-full object-cover"
          />
          {/* Subtle lively gradient overlay untuk memastikan tulisan di atasnya terbaca */}
          <div className="absolute inset-0 bg-gradient-to-tr from-stone-950/90 via-amber-950/40 to-black/30 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />

          {/* Watermark Mask (Kanan Bawah) */}
          <div className="absolute bottom-0 right-0 w-64 h-32 bg-gradient-to-tl from-stone-950 via-stone-950/50 to-transparent pointer-events-none" />
        </div>

        {/* Hero Content yang ada di atas frame */}
        <div className="max-w-7xl mx-auto px-8 w-full relative z-10">
          <div className="grid md:grid-cols-2 items-center gap-12">
            <motion.div
              style={{ opacity: textOpacity, y: textY }}
              className="flex flex-col gap-8 justify-center"
            >
              <div className="space-y-4">
                <span className="block text-amber-400 font-bold text-xs tracking-[0.4em] uppercase">
                  Premium Coffee Roast
                </span>
                <h1 className="text-6xl md:text-8xl font-extrabold leading-tight tracking-tighter text-white">
                  Signature<br />
                  <span className="text-amber-500">Espresso</span>
                </h1>
                <p className="text-stone-300 max-w-md text-sm leading-relaxed">
                  Experience the rich aroma and bold flavor of our premium roasted beans. Crafted with passion and served with care for the perfect morning start.
                </p>
              </div>

              {/* Size Selector */}
              <div className="flex items-end gap-8">
                <div className="flex flex-col items-center gap-2 group cursor-pointer">
                  <div className="p-2 border-2 border-white/20 rounded-lg group-hover:border-amber-500 transition-colors">
                    <Coffee className="w-4 h-4 text-white/40 group-hover:text-amber-400" />
                  </div>
                  <span className="text-[10px] font-bold text-white/40 group-hover:text-white uppercase">S</span>
                </div>
                <div className="flex flex-col items-center gap-2 group cursor-pointer">
                  <div className="p-3 border-2 border-amber-500 rounded-lg">
                    <Coffee className="w-5 h-5 text-amber-500" />
                  </div>
                  <span className="text-[10px] font-bold text-white uppercase">M</span>
                </div>
                <div className="flex flex-col items-center gap-2 group cursor-pointer">
                  <div className="p-4 border-2 border-white/20 rounded-lg group-hover:border-amber-500 transition-colors">
                    <Coffee className="w-6 h-6 text-white/40 group-hover:text-amber-400" />
                  </div>
                  <span className="text-[10px] font-bold text-white/40 group-hover:text-white uppercase">L</span>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-4 rounded-full bg-amber-600 text-white font-bold text-xs tracking-widest shadow-lg shadow-amber-900/20 hover:bg-amber-500 transition-all uppercase"
                >
                  Order Now
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
          <span className="text-[8px] uppercase tracking-[0.5em]">Scroll Down to Explore</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent"
          />
        </div>
      </div>
    </section>
  );
};
