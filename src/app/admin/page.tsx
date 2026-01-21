"use client";

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminShell() {
  const [products, setProducts] = useState<any[]>([]);
  const [pass, setPass] = useState('');
  const [isAuth, setIsAuth] = useState(false);
  
  // Form State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  const ADMIN_SIFRE = "MaMi..34"; 

  useEffect(() => {
    if (isAuth) fetchProducts();
  }, [isAuth]);

  const fetchProducts = async () => {
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    setProducts(data || []);
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    const newImageUrls: string[] = [];

    for (const file of Array.from(files)) {
      const fileExt = file.name.split('.').pop();
      // KÜTÜPHANE GEREKTİRMEYEN BENZERSİZ İSİM OLUŞTURUCU
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
      const filePath = `product_images/${fileName}`;

      const { error } = await supabase.storage
        .from('images') 
        .upload(filePath, file);

      if (error) {
        alert('Yükleme Hatası: ' + error.message);
      } else {
        const { data: publicUrlData } = supabase.storage
          .from('images')
          .getPublicUrl(filePath);
        
        newImageUrls.push(publicUrlData.publicUrl);
      }
    }
    
    setImages(prev => [...prev, ...newImageUrls]);
    setUploading(false);
  };

  const urunKaydet = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await supabase.from('products').update({ name, description, category, images }).eq('id', editingId);
    } else {
      await supabase.from('products').insert([{ name, description, category, images }]);
    }
    setEditingId(null);
    setName(''); setDescription(''); setCategory(''); setImages([]);
    fetchProducts();
    alert("İşlem Başarılı!");
  };

  const düzenleModu = (p: any) => {
    setEditingId(p.id);
    setName(p.name);
    setDescription(p.description || '');
    setCategory(p.category || '');
    setImages(p.images || []);
    window.scrollTo(0, 0); 
  };

  if (!isAuth) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center p-6 text-white font-sans">
        <div className="bg-[#181818] p-10 rounded-2xl border border-[#333] w-full max-w-md text-center shadow-2xl shadow-black/50">
          <h1 className="text-3xl font-extrabold mb-8 uppercase tracking-wide text-white italic">BGC <span className="text-[#00BFFF]">ACCESS</span></h1>
          <input 
            type="password" 
            placeholder="Güvenli Anahtar" 
            className="w-full bg-[#0A0A0A] border border-[#333] p-5 rounded-lg mb-6 outline-none focus:border-[#00BFFF] transition-all text-center text-lg placeholder-gray-500"
            onChange={(e) => setPass(e.target.value)}
          />
          <button 
            onClick={() => pass === ADMIN_SIFRE ? setIsAuth(true) : alert("Hatalı!")}
            className="w-full bg-[#00BFFF] text-white font-bold py-4 rounded-lg uppercase tracking-wider hover:bg-[#0099CC] transition-all active:scale-95"
          >
            PANEL GİRİŞ
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white p-8 font-sans">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-10 border-b border-[#333] pb-6">
          <h1 className="text-2xl font-extrabold uppercase tracking-wide italic">BGC <span className="text-[#00BFFF]">ADMIN</span></h1>
          <button onClick={() => setIsAuth(false)} className="text-xs font-bold text-gray-500 hover:text-[#00BFFF]">ÇIKIŞ →</button>
        </div>

        <form onSubmit={urunKaydet} className="bg-[#181818] p-8 rounded-lg border border-[#333] space-y-5 mb-12 shadow-xl shadow-black/30">
          <h2 className="text-xl font-extrabold uppercase text-[#00BFFF]">
            {editingId ? "Düzenle" : "Yeni Ürün"}
          </h2>
          <input type="text" placeholder="Ürün Adı" className="w-full bg-[#0A0A0A] p-4 rounded-md border border-[#333] outline-none focus:border-[#00BFFF] text-sm" value={name} onChange={e => setName(e.target.value)} required />
          <input type="text" placeholder="Kategori" className="w-full bg-[#0A0A0A] p-4 rounded-md border border-[#333] outline-none focus:border-[#00BFFF] text-sm" value={category} onChange={e => setCategory(e.target.value)} required />
          <textarea placeholder="Açıklama" className="w-full bg-[#0A0A0A] p-4 rounded-md border border-[#333] outline-none focus:border-[#00BFFF] h-28 text-sm" value={description} onChange={e => setDescription(e.target.value)} />
          
          <div className="border border-[#333] rounded-md p-4 bg-[#0A0A0A]">
            <input id="image-upload" type="file" accept="image/*" onChange={handleImageUpload} multiple className="hidden" />
            <button
              type="button"
              onClick={() => document.getElementById('image-upload')?.click()}
              disabled={uploading}
              className="w-full bg-[#00BFFF]/10 text-[#00BFFF] font-semibold py-3 rounded-md border border-[#00BFFF]/30 hover:bg-[#00BFFF]/20 transition-all text-xs uppercase tracking-widest"
            >
              {uploading ? "YÜKLENİYOR..." : "RESİM YÜKLE +"}
            </button>
            {images.length > 0 && (
              <div className="mt-4 grid grid-cols-4 gap-2">
                {images.map((url, index) => (
                  <div key={index} className="relative aspect-square">
                    <img src={url} className="w-full h-full object-cover rounded border border-[#333]" />
                    <button type="button" onClick={() => setImages(images.filter((_, i) => i !== index))} className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full w-4 h-4 text-[10px]">✕</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-4">
            <button className="flex-1 bg-[#00BFFF] text-white font-bold py-4 rounded-md uppercase tracking-wider hover:bg-[#0099CC]">
              {editingId ? "Güncelle" : "KAYDET"}
            </button>
            {editingId && (
              <button type="button" onClick={() => { setEditingId(null); setName(''); setDescription(''); setCategory(''); setImages([]); }} className="bg-gray-800 text-gray-400 px-6 rounded-md font-bold uppercase text-xs">İptal</button>
            )}
          </div>
        </form>

        <div className="space-y-2">
          {products.map(p => (
            <div key={p.id} className="bg-[#181818] p-4 border border-[#333] flex items-center justify-between hover:border-[#00BFFF]/50 transition-all">
              <button onClick={() => düzenleModu(p)} className="font-semibold text-white uppercase text-sm hover:text-[#00BFFF]">
                {p.name} <span className="text-[10px] text-gray-600 ml-2">[{p.category}]</span>
              </button>
              <button onClick={async () => { if(confirm("Sil?")) { await supabase.from('products').delete().eq('id', p.id); fetchProducts(); } }} className="text-red-900 hover:text-red-500 font-bold text-[10px]">SİL</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}