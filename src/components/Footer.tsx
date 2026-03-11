import { Instagram, Facebook, Send, Phone, Mail, MapPin, Clock } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-amber-900 text-white py-20 px-8 relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-24">
        {/* Brand & Socials */}
        <div className="space-y-12 md:border-r md:border-white/20 pr-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-light tracking-tight">Merry Berry</h2>
            <h2 className="text-4xl font-bold tracking-tighter uppercase">Cafe</h2>
          </div>
          
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center hover:bg-white hover:text-amber-900 transition-all cursor-pointer">
              <Instagram className="w-5 h-5" />
            </div>
            <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center hover:bg-white hover:text-amber-900 transition-all cursor-pointer">
              <Facebook className="w-5 h-5" />
            </div>
            <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center hover:bg-white hover:text-amber-900 transition-all cursor-pointer">
              <Send className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="space-y-8">
          <h3 className="text-xl font-bold">Navigasi</h3>
          <ul className="space-y-4 text-sm text-stone-300">
            <li className="hover:text-white cursor-pointer transition-colors">Beranda</li>
            <li className="hover:text-white cursor-pointer transition-colors">Tentang Kami</li>
            <li className="hover:text-white cursor-pointer transition-colors">Keunggulan Kami</li>
            <li className="hover:text-white cursor-pointer transition-colors">Menu</li>
            <li className="hover:text-white cursor-pointer transition-colors">Ulasan</li>
          </ul>
        </div>

        {/* Contacts */}
        <div className="space-y-8">
          <h3 className="text-xl font-bold">Kontak</h3>
          <ul className="space-y-6 text-sm text-stone-300">
            <li className="flex items-center gap-4">
              <Phone className="w-5 h-5 text-amber-400" />
              <span>+62 812 3456 7890</span>
            </li>
            <li className="flex items-center gap-4">
              <Mail className="w-5 h-5 text-amber-400" />
              <span>hello@merryberry.cafe</span>
            </li>
            <li className="flex items-center gap-4">
              <MapPin className="w-5 h-5 text-amber-400" />
              <span>Jl. Kopi Nikmat No. 15, Jakarta</span>
            </li>
            <li className="flex items-center gap-4">
              <Clock className="w-5 h-5 text-amber-400" />
              <span>Sen-Jum: 08:00 - 21:00, Sab-Min: 09:00 - 20:00</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-stone-400 font-bold">
        <span>Kebijakan Privasi</span>
        <span>© 2024 Merry Berry Cafe. All rights reserved.</span>
      </div>
    </footer>
  );
};
