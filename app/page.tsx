"use client";

import React, { useState, useEffect } from 'react';
import { 
  Home, Phone, MapPin, X, Utensils, Bike, Flower2, Send, 
  Plus, Minus, Bus, Star, CheckCircle2, Car, Clock, Users, ChevronRight 
} from 'lucide-react';

// --- DATA REPOSITORY ---
const MENU_DATA = {
  american: [
    { name: "Continental Breakfast", price: 220, desc: "Pancake, Egg & Fruits.", why: "Balanced & sweet start." },
    { name: "Ham and Cheese Omelette", price: 250, desc: "Three-egg omelette with savory ham.", why: "Protein-packed comfort." },
    { name: "Omelette with Bacon", price: 275, desc: "Savory omelette with gold-smoked bacon.", why: "For the bacon lovers." },
    { name: "Omelette with Toast", price: 175, desc: "Simple omelette served with buttered toast.", why: "Light & classic choice." }
  ],
  filipino: [
    { name: "Tapsilog", price: 250, desc: "Cured beef (Tapa), garlic rice, and egg.", why: "The Filipino King of Breakfast." },
    { name: "Tocilog", price: 250, desc: "Sweet cured pork (Tocino), garlic rice, and egg.", why: "For those who love sweet & savory." },
    { name: "Longsilog", price: 250, desc: "Local garlic sausages, garlic rice, and egg.", why: "Authentic local garlic flavors." },
    { name: "Dangsilog", price: 230, desc: "Crispy dried rabbitfish (Danggit) and rice.", why: "A crispy Palawan specialty." },
    { name: "Cornsilog", price: 250, desc: "Sautéed corned beef, garlic rice, and egg.", why: "Hearty and home-style." },
    { name: "Eggplantsilog", price: 230, desc: "Grilled eggplant, garlic rice, and fried egg.", why: "Healthy vegetarian-friendly option." },
    { name: "Hotsilog", price: 250, desc: "Jumbo red hotdogs, garlic rice, and egg.", why: "A kid-favorite classic." }
  ]
};

const SPA_DATA = [
  { name: "Ventusa Massage", price: 1000, desc: "Traditional cupping therapy to draw out toxins.", why: "Best for chronic back pain.", img: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600" },
  { name: "Hot Stone Massage", price: 1300, desc: "Heated volcanic stones for deep tension.", why: "The ultimate luxury relaxation.", img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600" },
  { name: "Body Scrub w/ Massage", price: 1100, desc: "Exfoliation followed by full-body massage.", why: "Glowy skin & relaxed muscles.", img: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600" },
  { name: "Thai Massage", price: 800, desc: "Dry massage with deep stretching.", why: "Improves flexibility.", img: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=600" },
  { name: "Shiatsu Massage", price: 800, desc: "Pressure-point massage to balance energy.", why: "Relieves tension & headaches.", img: "https://images.unsplash.com/photo-1512290923902-8a9f81dc2069?w=600" },
  { name: "Hawaiian / Swedish", price: 700, desc: "Gentle strokes with aromatic oils.", why: "Perfect for deep sleep.", img: "https://images.unsplash.com/photo-1519415510236-85592ac75366?w=600" },
  { name: "Foot Spa", price: 800, desc: "Cleansing soak, scrub, and massage.", why: "Essential after island hopping.", img: "https://images.unsplash.com/photo-1537130508986-20f487ece2b9?w=600" }
];

const TOUR_DATA = [
  { name: "Honda Bay Island Hopping", price: 1500, desc: "Luli, Cowrie, and Starfish Islands.", why: "Snorkeling paradise.", img: "https://images.unsplash.com/photo-1589197331516-4d839633b42a?w=600" },
  { name: "Firefly Watching", price: 1200, desc: "Evening boat ride through mangroves.", why: "Romantic & peaceful.", img: "https://images.unsplash.com/photo-1505018312176-0f813959c941?w=600" },
  { name: "City Tour", price: 600, desc: "Baywalk, Crocodile Farm, Baker's Hill.", why: "Best city landmarks.", img: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=600" },
  { name: "Ugong Rock Adventure", price: 450, desc: "Spelunking and zipline flight.", why: "For the thrill-seekers.", img: "https://images.unsplash.com/photo-1533719071182-18282c766e26?w=600" }
];

const RENTAL_DATA = [
  { name: "Honda Beat", price: 700, desc: "110cc Automatic. Light & easy.", why: "Solo or beginners." },
  { name: "Honda PCX", price: 900, desc: "160cc Premium. Large seat.", why: "Ultimate comfort." },
  { name: "Private SUV / Car", price: 2500, desc: "Sedan or 7-seater SUV.", why: "Family air-con comfort." }
];

export default function AcaciaPortal() {
  const [activeCat, setActiveCat] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [cart, setCart] = useState<any[]>([]);
  const [selectedFoodType, setSelectedFoodType] = useState('filipino');
  const [formData, setFormData] = useState({ name: '', room: '', time: '', date: '', service: '', pax: '1' });

  useEffect(() => {
    if (isModalOpen || activeCat) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
  }, [isModalOpen, activeCat]);

  const addToCart = (name: string, price: number) => {
    const existing = cart.find(item => item.name === name);
    if (existing) setCart(cart.map(item => item.name === name ? { ...item, qty: item.qty + 1 } : item));
    else setCart([...cart, { name, price, qty: 1 }]);
  };

  const generateWhatsAppMsg = () => {
    let msg = `*ACACIA TREE GARDEN REQUEST*\n👤: ${formData.name}\n🏨: Room ${formData.room}\n--------------------------\n`;
    msg += `📂 Category: ${activeCat?.toUpperCase()}\n`;
    if (activeCat === 'menu') {
      msg += `⏰ Serving Time: ${formData.time}\n🍴 *ORDER:*\n`;
      cart.forEach(item => msg += `• ${item.qty}x ${item.name}\n`);
      msg += `💰 Total: ₱${cart.reduce((a,b)=>a+(b.price*b.qty),0)}`;
    } else {
      msg += `📍 Service: ${formData.service}\n📅 Date: ${formData.date}\n⏰ Time: ${formData.time}\n👥 Pax: ${formData.pax}`;
    }
    window.open(`https://wa.me/639178943003?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="min-h-screen relative bg-[#e0e7df] font-sans touch-pan-y overflow-x-hidden">
      {/* --- BACKGROUND --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[70%] h-[70%] rounded-full bg-emerald-200/40 blur-[100px]" />
        <div className="absolute bottom-[-5%] right-[-5%] w-[60%] h-[60%] rounded-full bg-orange-100/50 blur-[100px]" />
      </div>

      <main className="relative z-10 w-full max-w-md mx-auto min-h-screen flex flex-col p-6 pb-40">
        
        {/* --- HEADER --- */}
        <header className="py-8 text-center shrink-0">
          <div className="w-20 h-20 mx-auto mb-3 rounded-[2.5rem] bg-white/80 backdrop-blur-md shadow-xl flex items-center justify-center border border-white">
             <img src="/Logo1.jpg" className="w-16 h-16 rounded-[1.5rem]" alt="Logo" />
          </div>
          <h1 className="text-[10px] font-black uppercase tracking-[0.5em] text-emerald-900/60 leading-none">Acacia Tree Garden</h1>
          <p className="text-3xl font-serif italic text-slate-800 mt-2">Guest Portal</p>
        </header>

        {/* --- DASHBOARD GRID --- */}
        {!activeCat && (
          <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-20">
            <button onClick={() => setActiveCat('menu')} className="bg-white/70 backdrop-blur-md p-6 rounded-[2.5rem] border border-white/50 text-left active:scale-95 shadow-sm">
              <div className="bg-emerald-500 text-white w-10 h-10 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-emerald-200"><Utensils size={20}/></div>
              <h3 className="font-bold text-xs text-slate-800">Breakfast</h3>
              <p className="text-[9px] text-slate-400 mt-1 uppercase">Room Service</p>
            </button>
            <button onClick={() => setActiveCat('spa')} className="bg-white/70 backdrop-blur-md p-6 rounded-[2.5rem] border border-white/50 text-left active:scale-95 shadow-sm">
              <div className="bg-orange-500 text-white w-10 h-10 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-orange-200"><Flower2 size={20}/></div>
              <h3 className="font-bold text-xs text-slate-800">Massage</h3>
              <p className="text-[9px] text-slate-400 mt-1 uppercase">Sevenssy Spa</p>
            </button>
            <button onClick={() => setActiveCat('rentals')} className="bg-white/70 backdrop-blur-md p-6 rounded-[2.5rem] border border-white/50 text-left active:scale-95 shadow-sm">
              <div className="bg-blue-500 text-white w-10 h-10 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-blue-200"><Bike size={20}/></div>
              <h3 className="font-bold text-xs text-slate-800">Rentals</h3>
              <p className="text-[9px] text-slate-400 mt-1 uppercase">Bikes & Cars</p>
            </button>
            <button onClick={() => setActiveCat('van')} className="bg-white/70 backdrop-blur-md p-6 rounded-[2.5rem] border border-white/50 text-left active:scale-95 shadow-sm">
              <div className="bg-red-500 text-white w-10 h-10 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-red-200"><Bus size={20}/></div>
              <h3 className="font-bold text-xs text-slate-800">Van Transfer</h3>
              <p className="text-[9px] text-slate-400 mt-1 uppercase">El Nido / Barton</p>
            </button>
            <button onClick={() => setActiveCat('tours')} className="bg-emerald-900 p-6 rounded-[2.5rem] shadow-xl text-left col-span-2 flex items-center gap-5 active:scale-[0.98]">
              <div className="bg-white/10 w-14 h-14 rounded-[1.5rem] flex items-center justify-center border border-white/10"><MapPin className="text-emerald-100" size={28}/></div>
              <div className="flex-1"><h3 className="font-bold text-sm text-white">Island Hopping & Tours</h3><p className="text-[10px] text-emerald-300/80 mt-1">Discover Palawan's Beauty</p></div>
              <ChevronRight className="text-emerald-500" size={24}/>
            </button>
          </div>
        )}

        {/* --- CONTENT OVERLAY (Z-50 to stay behind Navbar Z-100) --- */}
        {activeCat && (
          <div className="fixed inset-0 z-[50] bg-[#e0e7df] flex flex-col p-6 animate-in slide-in-from-bottom-full duration-500">
            <div className="bg-white/90 backdrop-blur-xl rounded-[3rem] p-6 shadow-2xl border border-white flex flex-col h-full overflow-hidden">
              <div className="flex justify-between items-center mb-6 shrink-0">
                <h2 className="text-2xl font-serif italic text-slate-800 capitalize">{activeCat}</h2>
                <button onClick={() => setActiveCat(null)} className="p-3 bg-slate-100 rounded-full text-slate-400"><X size={20}/></button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-4 pr-1 pb-32 touch-pan-y overscroll-contain custom-scrollbar">
                {activeCat === 'menu' && (
                  <div className="flex gap-2 mb-6 sticky top-0 z-10 bg-white/50 backdrop-blur-md py-2">
                    {['filipino', 'american'].map(t => (
                      <button key={t} onClick={() => setSelectedFoodType(t)} className={`flex-1 py-3 rounded-2xl text-[10px] font-black uppercase transition-all ${selectedFoodType===t ? 'bg-emerald-900 text-white shadow-md shadow-emerald-100' : 'bg-slate-100 text-slate-400'}`}>{t}</button>
                    ))}
                  </div>
                )}

                {/* DYNAMIC CONTENT GENERATOR */}
                {activeCat === 'menu' ? MENU_DATA[selectedFoodType as keyof typeof MENU_DATA].map((item, i) => (
                  <div key={i} className="p-5 bg-white rounded-[2rem] border border-slate-100 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                      <div className="pr-4"><h4 className="font-bold text-sm text-slate-800">{item.name}</h4><p className="text-[10px] text-slate-400 mt-1 italic leading-relaxed">{item.desc}</p></div>
                      <span className="text-emerald-700 font-black text-xs shrink-0">₱{item.price}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="bg-emerald-50 px-3 py-1.5 rounded-xl text-[9px] font-bold text-emerald-700 uppercase tracking-tighter">{item.why}</div>
                      <button onClick={() => addToCart(item.name, item.price)} className="p-2.5 bg-emerald-900 text-white rounded-full shadow-lg shadow-emerald-100"><Plus size={18}/></button>
                    </div>
                  </div>
                )) : null}

                {activeCat === 'rentals' && RENTAL_DATA.map((item, i) => (
                  <div key={i} className="p-6 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                      <div className="pr-4"><h4 className="font-bold text-slate-800 text-sm">{item.name}</h4><p className="text-[10px] text-slate-400 mt-1">{item.desc}</p></div>
                      <div className="text-right shrink-0"><span className="text-emerald-700 font-black text-sm">₱{item.price}</span><span className="text-[8px] block text-slate-300">/ Day</span></div>
                    </div>
                    <div className="flex items-center gap-2 bg-blue-50 px-3 py-2 rounded-2xl text-[9px] font-bold text-blue-700 uppercase"><CheckCircle2 size={12}/> {item.why}</div>
                  </div>
                ))}

                {(activeCat === 'spa' || activeCat === 'tours') && (activeCat === 'spa' ? SPA_DATA : TOUR_DATA).map((item, i) => (
                  <div key={i} className="rounded-[2.5rem] bg-white border border-slate-100 shadow-sm overflow-hidden flex flex-col">
                     <img src={item.img} className="w-full h-32 object-cover shrink-0" alt={item.name} />
                     <div className="p-6">
                        <div className="flex justify-between items-center mb-1"><h4 className="font-bold text-base text-slate-800">{item.name}</h4><span className="text-emerald-700 font-black text-sm">₱{item.price}</span></div>
                        <p className="text-xs text-slate-400 mb-4 leading-relaxed">{item.desc}</p>
                        <div className="flex items-center gap-2 text-orange-600 bg-orange-50 px-3 py-2 rounded-2xl text-[10px] font-bold uppercase"><Star size={14}/> {item.why}</div>
                     </div>
                  </div>
                ))}

                {activeCat === 'van' && [{ dest: 'El Nido', price: '700', times: '6AM, 10AM, 1PM, 5PM, 7PM' }, { dest: 'Port Barton', price: '600', times: '6AM, 9AM, 1PM, 6PM' }].map((van, i) => (
                   <div key={i} className="p-6 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm">
                      <div className="flex justify-between items-start mb-4"><h4 className="font-bold text-slate-800">{van.dest}</h4><span className="font-black text-emerald-700 text-sm">₱{van.price}</span></div>
                      <div className="flex flex-wrap gap-2">{van.times.split(', ').map(t => <span key={t} className="text-[9px] bg-slate-50 px-3 py-1.5 rounded-lg text-slate-500 font-bold border border-slate-100">{t}</span>)}</div>
                   </div>
                ))}
              </div>

              {/* ACTION AREA (STICKY ABOVE NAVBAR) */}
              <div className="pt-4 pb-20 shrink-0 bg-white/0">
                {activeCat === 'menu' && cart.length > 0 && (
                  <div className="bg-emerald-900 rounded-3xl p-5 text-white mb-4 flex justify-between items-center shadow-lg">
                    <span className="text-[10px] font-black uppercase tracking-widest">Total Bill</span>
                    <span className="text-2xl font-black">₱{cart.reduce((a,b)=>a+(b.price*b.qty),0)}</span>
                  </div>
                )}
                <button onClick={() => setIsModalOpen(true)} className="w-full py-5 bg-emerald-900 text-white rounded-[1.5rem] font-black text-xs uppercase tracking-[0.3em] active:scale-95 disabled:bg-slate-100 transition-all shadow-xl shadow-emerald-900/10" disabled={activeCat==='menu' && cart.length===0}>
                  {activeCat === 'menu' ? 'Confirm Order' : 'Book Service'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* --- GLOBAL FORM MODAL --- */}
        {isModalOpen && (
          <div className="fixed inset-0 z-[200] flex flex-col justify-end bg-slate-900/40 backdrop-blur-md p-4 animate-in fade-in duration-300">
            <div className="bg-white rounded-[3rem] p-8 w-full max-w-sm mx-auto shadow-2xl relative mb-10 overscroll-none border-t-4 border-emerald-900">
              <button onClick={() => setIsModalOpen(false)} className="absolute right-8 top-8 text-slate-300 hover:text-slate-500 transition-colors"><X size={24}/></button>
              <h3 className="text-2xl font-serif italic text-slate-800 mb-6">Concierge Details</h3>
              <div className="space-y-4">
                <input type="text" placeholder="Full Name" className="w-full bg-slate-50 p-5 rounded-2xl text-sm border-none ring-1 ring-slate-100 outline-none focus:ring-emerald-900 transition-all" onChange={(e)=>setFormData({...formData, name: e.target.value})} />
                <input type="text" placeholder="Room Number" className="w-full bg-slate-50 p-5 rounded-2xl text-sm border-none ring-1 ring-slate-100 outline-none focus:ring-emerald-900 transition-all" onChange={(e)=>setFormData({...formData, room: e.target.value})} />
                <div className="grid grid-cols-2 gap-3">
                  <input type="date" className="w-full bg-slate-50 p-5 rounded-2xl text-xs ring-1 ring-slate-100 outline-none focus:ring-emerald-900 transition-all" onChange={(e)=>setFormData({...formData, date: e.target.value})} />
                  <input type="time" className="w-full bg-slate-50 p-5 rounded-2xl text-xs ring-1 ring-slate-100 outline-none focus:ring-emerald-900 transition-all" onChange={(e)=>setFormData({...formData, time: e.target.value})} />
                </div>
              </div>
              <button onClick={generateWhatsAppMsg} className="w-full mt-8 bg-[#25D366] text-white py-5 rounded-[1.5rem] font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 active:scale-95 shadow-xl shadow-green-100 transition-all">
                <Send size={20}/> Confirm via WhatsApp
              </button>
            </div>
          </div>
        )}

        {/* --- GLOBAL PERSISTENT NAVBAR (Z-100) --- */}
        <footer className="fixed bottom-0 left-0 right-0 p-6 flex justify-center pointer-events-none z-[100]">
          <div className="bg-white/95 backdrop-blur-2xl rounded-full p-2 flex justify-around items-center border border-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] w-full max-w-[300px] pointer-events-auto">
            <button 
                onClick={() => {setActiveCat(null); setIsModalOpen(false); setCart([]);}} 
                className={`p-4 rounded-full transition-all active:scale-90 ${!activeCat ? 'text-emerald-900 bg-emerald-50' : 'text-slate-400 hover:text-emerald-900'}`}
            >
                <Home size={22}/>
            </button>
            <a href="tel:+639178943003" className="p-4 text-slate-400 hover:text-emerald-900 transition-all active:scale-90"><Phone size={22}/></a>
            <a href="#" className="p-4 text-slate-400 hover:text-emerald-900 transition-all active:scale-90"><MapPin size={22}/></a>
          </div>
        </footer>

      </main>
    </div>
  );
}