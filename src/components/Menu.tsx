import { motion } from "motion/react";
import { useState } from "react";
import { IMAGES } from "../constants/images";

const categories = [
  "Kopi",
  "Alternatif",
  "Minuman Khas",
  "Minuman Dingin",
  "Kue",
  "Pencuci Mulut",
];

const products = [
  {
    id: 1,
    name: "Espresso",
    description: "Kopi Italia klasik, kuat dan kaya rasa.",
    prices: { s: "25k", m: "30k", l: "35k" },
    image: IMAGES.menu.espresso,
  },
  {
    id: 2,
    name: "Cappuccino",
    description: "Kopi dengan busa susu dan aksen espresso ringan.",
    prices: { s: "30k", m: "35k", l: "40k" },
    image: IMAGES.menu.cappuccino,
  },
  {
    id: 3,
    name: "Flat White",
    description: "Kopi Italia klasik, kuat dan kaya rasa.",
    prices: { s: "32k", m: "37k", l: "42k" },
    image: IMAGES.menu.flatWhite,
  },
  {
    id: 4,
    name: "Latte",
    description: "Kopi lembut dengan susu, ideal untuk istirahat sejenak.",
    prices: { s: "30k", m: "35k", l: "40k" },
    image: IMAGES.menu.latte,
  },
  {
    id: 5,
    name: "Americano",
    description: "Rasa espresso yang dalam dengan tambahan air panas.",
    prices: { s: "22k", m: "27k", l: "32k" },
    image: IMAGES.menu.americano,
  },
  {
    id: 6,
    name: "Caramel Latte",
    description: "Latte dengan sirup karamel dan busa krim.",
    prices: { s: "35k", m: "40k", l: "45k" },
    image: IMAGES.menu.caramelLatte,
  },
  {
    id: 7,
    name: "Lavender Latte",
    description: "Latte dengan aroma lavender, ideal untuk relaksasi.",
    prices: { s: "38k", m: "43k", l: "48k" },
    image: IMAGES.menu.lavenderLatte,
  },
  {
    id: 8,
    name: "Mocha",
    description: "Kopi manis dengan sirup cokelat dan busa susu.",
    prices: { s: "35k", m: "40k", l: "45k" },
    image: IMAGES.menu.mocha,
  },
  {
    id: 9,
    name: "Macchiato",
    description: "Espresso dengan busa - pilihan bagi pecinta kopi sejati.",
    prices: { s: "28k", m: "33k", l: "38k" },
    image: IMAGES.menu.macchiato,
  },
];

export const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("Kopi");
  const [selectedSizes, setSelectedSizes] = useState<Record<number, string>>(
    products.reduce((acc, p) => ({ ...acc, [p.id]: "m" }), {})
  );

  const handleSizeChange = (productId: number, size: string) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  return (
    <section className="max-w-7xl mx-auto px-8 py-24 bg-orange-50/40 border border-orange-900/5 rounded-[3rem] my-12 shadow-xl shadow-orange-900/5">
      <div className="text-center space-y-4 mb-16 relative">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-amber-900"
        >
          Kopi dan Lainnya
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-stone-500 max-w-lg mx-auto text-sm"
        >
          Cappuccino untuk inspirasi, croissant untuk kehangatan, dan hidangan penutup untuk membuat hari Anda lebih baik.
        </motion.p>
      </div>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-wrap justify-center gap-3 mb-16"
      >
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`relative px-6 py-2.5 rounded-xl text-xs font-bold transition-colors ${activeCategory === category
                ? "text-white"
                : "bg-white text-stone-500 hover:bg-stone-100 shadow-sm"
              }`}
          >
            {activeCategory === category && (
              <motion.div
                layoutId="activeCategoryBg"
                className="absolute inset-0 bg-amber-900 rounded-xl shadow-md shadow-amber-900/20"
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                style={{ zIndex: -1 }}
              />
            )}
            <span className="relative z-10">{category}</span>
          </button>
        ))}
      </motion.div>

      {/* Product Grid */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
        {products.map((product, idx) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 200, damping: 20, delay: idx * 0.05 }}
            className="flex flex-col items-center text-center group bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:shadow-orange-900/10 border border-transparent hover:border-orange-900/5"
          >
            {/* Image */}
            <div className="w-48 h-48 rounded-full bg-stone-50 mb-6 flex items-center justify-center relative transition-transform duration-500 overflow-hidden border-4 border-white shadow-[inset_0_2px_10px_rgba(0,0,0,0.05)]">
              <motion.img
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.4 }}
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <h3 className="text-xl font-bold text-amber-900 mb-2">{product.name}</h3>
            <p className="text-stone-400 text-xs mb-6 max-w-[200px] leading-relaxed">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="flex gap-2 mb-4 bg-stone-50 p-1.5 rounded-xl">
              {["s", "m", "l"].map((size) => (
                <button
                  key={size}
                  onClick={() => handleSizeChange(product.id, size)}
                  className={`w-10 py-1.5 rounded-lg text-[10px] font-bold transition-all ${selectedSizes[product.id] === size
                      ? "bg-amber-900 text-white shadow-md shadow-amber-900/20 scale-105"
                      : "text-stone-400 hover:text-stone-600"
                    }`}
                >
                  {size === "s" ? "0.2" : size === "m" ? "0.4" : "0.5"}
                </button>
              ))}
            </div>

            <div className="text-xl font-extrabold text-amber-900 mb-6 drop-shadow-sm">
              {product.prices[selectedSizes[product.id] as keyof typeof product.prices]}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full max-w-[200px] py-3.5 rounded-xl bg-amber-900/5 text-amber-900 font-extrabold text-xs tracking-widest hover:bg-amber-900 hover:text-white transition-colors uppercase shadow-sm"
            >
              Pesan
            </motion.button>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

