import { motion } from "motion/react";
import { Search, MapPin, User, Menu } from "lucide-react";

export const Navbar = () => {
  return (
    <nav className="relative z-50 bg-stone-950 border-b border-white/5">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">
        {/* Logo Section */}
        <div className="flex items-center gap-4 cursor-pointer group">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-white flex items-center justify-center border-2 border-amber-600/50 shadow-lg shadow-amber-900/20 group-hover:border-amber-500 transition-colors shrink-0">
            <img
              src="/logo.png"
              alt="Merry Berry Cafe Logo"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="font-extrabold text-xl tracking-tight text-white leading-none group-hover:text-amber-400 transition-colors">
              MERRY BERRY
            </span>
            <span className="text-[9px] text-amber-500/80 font-bold tracking-[0.3em] uppercase mt-1">
              Premium Roast
            </span>
          </div>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10 text-[11px] font-bold tracking-[0.15em] text-stone-400">
          <li className="text-white border-b-2 border-amber-500 pb-1 cursor-pointer">
            COFFEE
          </li>
          <li className="hover:text-white transition-colors cursor-pointer">
            MENU
          </li>
          <li className="hover:text-white transition-colors cursor-pointer">
            BLOG
          </li>
          <li className="hover:text-white transition-colors cursor-pointer">
            FRANCHISING
          </li>
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-6 text-stone-400">
          <Search className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
          <MapPin className="w-5 h-5 cursor-pointer hover:text-white transition-colors hidden sm:block" />
          <div className="w-[1px] h-5 bg-white/10 hidden sm:block"></div>
          <User className="w-5 h-5 cursor-pointer hover:text-white transition-colors hidden sm:block" />
          <Menu className="w-6 h-6 cursor-pointer text-white hover:text-amber-500 transition-colors md:hidden" />
        </div>
      </div>
    </nav>
  );
};
