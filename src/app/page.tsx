"use client";

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('HEPSİ');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Menü kontrolü

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false });
      setProducts(data || []);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  const categories = ['HEPSİ', ...Array.from(new Set(products.map(p => p.category?.toUpperCase() || 'GENEL')))];
  
  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'HEPSİ' || p.category?.toUpperCase() === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (loading) return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-[#00BFFF] font-black tracking-[0.5em] animate-pulse italic uppercase">BGC...</div>
    </div>
  );

  return (
    <main className="min-h-screen bg-[#0A0A0A] pb-20 text-white font-sans relative overflow-x-hidden">
      
      {/* --- YAN PANEL (DRAWER MENU) --- */}
      <div className={`fixed inset-y-0 left-0 w-72 bg-[#111] border-r border-[#222] z-[100] transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-8">
          <div className="flex justify-between items-center mb-12">
            <span className="text-[#00BFFF] font-black tracking-widest text-xs italic">KATEGORİLER</span>
            <button onClick={() => setIsMenuOpen(false)} className="text-white text-xl">✕</button>
          </div>
          <div className="flex flex-col gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setIsMenuOpen(false);
                }}
                className={`text-left py-4 px-2 text-[10px] font-black tracking-[0.3em] transition-all border-b border-transparent ${
                  selectedCategory === cat ? 'text-[#00BFFF] border-[#00BFFF]' : 'text-gray-500 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menü Açıkken Arka Planı Karartma */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black/80 z-[90] transition-opacity" onClick={() => setIsMenuOpen(false)}></div>
      )}

      <div className="max-w-7xl mx-auto p-6 md:p-12">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16 border-b border-[#1a1a1a] pb-12">
          <div className="flex items-center gap-6">
            {/* ÜÇ ÇİZGİ BUTONU */}
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="group flex flex-col gap-1.5 p-2"
            >
              <div className="w-8 h-[2px] bg-[#00BFFF]"></div>
              <div className="w-5 h-[2px] bg-[#00BFFF] group-hover:w-8 transition-all"></div>
              <div className="w-8 h-[2px] bg-[#00BFFF]"></div>
            </button>
            
            <div>
              <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter leading-none uppercase">
                  BGC <span className="text-[#00BFFF]">CATALOG</span>
              </h1>
              <p className="text-gray-600 font-bold mt-2 tracking-[0.5em] text-[10px] uppercase">Premium Selection 2026</p>
            </div>
          </div>
          
          {/* SEARCH BAR */}
          <div className="w-full md:w-80">
            <input 
              type="text" 
              placeholder="ARAMA YAP..." 
              className="w-full bg-[#111] border border-[#222] p-4 text-[10px] font-black tracking-[0.2em] outline-none focus:border-[#00BFFF] transition-all placeholder-gray-700"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((p) => (
            <Link key={p.id} href={`/urun/${p.id}`} className="group">
              <div className="bg-[#111] border border-[#222] p-8 group-hover:border-[#00BFFF] transition-all relative">
                <div className="aspect-square bg-[#080808] mb-8 overflow-hidden flex items-center justify-center border border-[#1a1a1a]">
                  <img src={p.images?.[0]} className="w-full h-full object-contain p-6 group-hover:scale-110 transition-transform duration-700" alt="" />
                </div>
                <h2 className="text-2xl font-black group-hover:text-[#00BFFF] transition-colors uppercase tracking-tighter">{p.name}</h2>
                <div className="pt-6 flex justify-between items-center border-t border-[#1a1a1a] mt-6">
                    <span className="text-white font-black text-[10px] tracking-widest italic uppercase">DETAYLAR</span>
                    <span className="text-[#00BFFF] text-[9px] font-bold tracking-widest italic uppercase">{p.category}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* FOOTER */}
        <footer className="mt-32 border-t border-[#1a1a1a] pt-12 text-center text-gray-500 font-bold text-[9px] tracking-[0.6em] uppercase">
          © 2026 BGC EXCLUSIVE — İSTANBUL
        </footer>
      </div>
    </main>
  );
}