// components/Header.tsx
export default function Header() {
  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center text-white font-black">B</div>
          <span className="text-xl font-black text-slate-900 tracking-tighter">BGC<span className="text-orange-600">KATALOG</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-600">
          <a href="#" className="hover:text-orange-600 transition-colors">Ürünler</a>
          <a href="#" className="hover:text-orange-600 transition-colors">Hakkımızda</a>
          <a href={`https://wa.me/905312748840`} className="bg-slate-900 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition-all">İletişim</a>
        </div>
      </div>
    </nav>
  );
}