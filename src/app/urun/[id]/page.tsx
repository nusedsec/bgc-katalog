"use client";

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function UrunDetay() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [otherProducts, setOtherProducts] = useState<any[]>([]);
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchAllData = async () => {
      // 1. Ana Ürünü Getir
      const { data: currentProduct } = await supabase.from('products').select('*').eq('id', id).single();
      if (currentProduct) {
        setProduct(currentProduct);
        setSelectedImg(currentProduct.images?.[0] || null);

        // 2. Diğer Ürünleri Getir (Kategorisi aynı olanlar)
        const { data: others } = await supabase
          .from('products')
          .select('*')
          .neq('id', id)
          .limit(4);
        setOtherProducts(others || []);
        
        // SEO Başlığı Dinamik Olarak Güncelle (Client Side için geçici çözüm)
        document.title = `${currentProduct.name} | BGC Exclusive`;
      }
    };
    if (id) fetchAllData();
  }, [id]);

  if (!product) return (
    <div className="min-h-screen bg-[#121212] flex items-center justify-center">
      <div className="text-white font-black animate-pulse uppercase tracking-widest">BGC Yükleniyor...</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#121212] pb-20 text-slate-200">
      {/* ÜST BAR */}
      <div className="bg-[#1a1a1a] border-b border-white/5 sticky top-0 z-50 px-6 py-4 flex items-center justify-between shadow-xl">
        <Link href="/" className="flex items-center gap-2 text-slate-400 hover:text-orange-500 font-bold transition-colors">
          ← Kataloğa Dön
        </Link>
        <span className="text-xs font-black tracking-widest uppercase text-slate-600 italic">BGC Exclusive</span>
      </div>

      <div className="max-w-6xl mx-auto mt-8 px-4">
        {/* ANA ÜRÜN DETAY KARTI */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-[#1a1a1a] rounded-[2.5rem] p-8 shadow-2xl border border-white/5 items-start">
          
          {/* SOL: GALERİ */}
          <div className="lg:col-span-5 space-y-6 mx-auto w-full max-w-md"> 
            <div className="aspect-square bg-[#121212] rounded-[2rem] overflow-hidden border border-white/5 group shadow-inner">
              <img 
                src={selectedImg || '/placeholder.jpg'} 
                className="w-full h-full object-contain p-8 transition-transform duration-500 group-hover:scale-110" 
                alt={product.name}
              />
            </div>
            
            <div className="grid grid-cols-4 gap-3 px-2">
              {product.images?.map((img: string, index: number) => (
                <button 
                  key={index}
                  onClick={() => setSelectedImg(img)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImg === img ? 'border-orange-600 scale-105 shadow-lg' : 'border-white/5 hover:border-white/20'
                  }`}
                >
                  <img src={img} className="w-full h-full object-cover" alt="" />
                </button>
              ))}
            </div>
          </div>

          {/* SAĞ: BİLGİLER */}
          <div className="lg:col-span-7 flex flex-col justify-start pt-4">
            <div className="flex items-center gap-3 mb-4">
               <span className="bg-orange-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg shadow-orange-600/20">Stokta Var</span>
               <span className="text-slate-500 font-bold text-sm">/ {product.category}</span>
            </div>
            
            <h1 className="text-4xl font-black text-white mb-6 uppercase tracking-tighter italic">
              {product.name}
            </h1>
            
            <div className="bg-[#121212] rounded-[1.5rem] p-6 border border-white/5 mb-8">
               <p className="text-slate-400 text-base leading-relaxed font-medium whitespace-pre-wrap">
                {product.description || "Bu ürün hakkında detaylı bilgi almak için iletişime geçebilirsiniz."}
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="text-orange-500 font-black text-3xl italic italic">Fiyat Sorunuz</span>
                <span className="text-slate-600 text-sm font-bold line-through">Katalog Fiyatı</span>
              </div>

              <a 
                href={`https://wa.me/905312748840?text=${encodeURIComponent(`Selam BGC! "${product.name}" hakkında bilgi alabilir miyim? Link: ${window.location.href}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-black text-lg py-5 rounded-2xl font-black text-center hover:bg-orange-600 hover:text-white transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3"
              >
                WHATSAPP'TAN YAZ ⚡
              </a>
            </div>
          </div>
        </div>

        {/* ALT: DİĞER ÜRÜNLER */}
        <div className="mt-20">
          <h2 className="text-2xl font-black text-white mb-8 italic uppercase tracking-widest border-l-4 border-orange-600 pl-4">
            Diğer <span className="text-orange-600">Ürünler</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {otherProducts.map((p) => (
              <Link key={p.id} href={`/urun/${p.id}`} className="group">
                <div className="bg-[#1a1a1a] p-4 rounded-[2rem] shadow-lg border border-white/5 group-hover:border-orange-600 transition-all flex flex-col h-full">
                  <div className="h-40 bg-[#121212] rounded-[1.5rem] mb-4 overflow-hidden border border-white/5">
                    <img 
                      src={p.images?.[0] || '/placeholder.jpg'} 
                      className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform" 
                      alt=""
                    />
                  </div>
                  <h3 className="font-bold text-slate-300 text-sm mb-1 truncate uppercase tracking-tighter">{p.name}</h3>
                  <p className="text-orange-500 font-black text-xs italic">Detaylı İncele</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}