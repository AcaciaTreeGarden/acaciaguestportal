"use client";

import React, { useState } from 'react';
import { Home, Phone, MapPin, X, Utensils, Bike, Flower2, Send, ChevronRight, LucideIcon } from 'lucide-react';

interface MenuItem {
  name: string;
  price: string;
  desc: string;
}

interface ServiceCategory {
  title: string;
  img: string;
  items?: MenuItem[];
  desc?: string;
  whatsappMsg: string;
}

export default function AcaciaPortal() {
  const [activeCat, setActiveCat] = useState<string | null>(null);

  const services: Record<string, ServiceCategory> = {
    breakfast: {
      title: "All Day Breakfast",
      img: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600",
      whatsappMsg: "Hi! I'd like to order breakfast to my room.",
      items: [
        { name: "Filipino Tapsilog", price: "250", desc: "Beef tapa, garlic rice, fried egg." },
        { name: "Pork Tocilog", price: "220", desc: "Sweet pork, garlic rice, fried egg." },
        { name: "American Breakfast", price: "280", desc: "Bacon, eggs, toast, butter." }
      ]
    },
    spa: {
      title: "Spa & Massage",
      img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600",
      whatsappMsg: "Hi! I'd like to book a massage session.",
      items: [
        { name: "Traditional Thai", price: "800", desc: "Stretching and pressure therapy." },
        { name: "Swedish Massage", price: "800", desc: "Gentle oil-based relaxation." }
      ]
    },
    rentals: {
      title: "Motorbike Rentals",
      img: "/8025.jpg",
      whatsappMsg: "Hi! I'm interested in renting a motorbike.",
      desc: "Explore Puerto Princesa at your own pace. Bikes available for daily rental starting at ₱500."
    },
    tours: {
      title: "Hotel Tours",
      img: "/8026.jpg",
      whatsappMsg: "Hi! I want to inquire about the Underground River tour.",
      desc: "Full-day tours to the Underground River, Honda Bay, and Firefly Watching."
    }
  };

  const handleWhatsApp = (msg: string) => {
    const url = `https://wa.me/639178943003?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  // REUSABLE NAV COMPONENT
  const InlineNavigation = () => (
    <div className="mt-10 mb-4 bg-emerald-50/50 rounded-full p-2 flex justify-around items-center border border-emerald-100 shadow-sm w-full max-w-[280px] mx-auto">
      <button onClick={() => setActiveCat(null)} className="p-3 text-emerald-800 hover:bg-white rounded-full transition-all">
        <Home size={20}/>
      </button>
      <a href="tel:+639178943003" className="p-3 text-emerald-800 hover:bg-white rounded-full transition-all">
        <Phone size={20}/>
      </a>
      <a href="#" className="p-3 text-emerald-800 hover:bg-white rounded-full transition-all">
        <MapPin size={20}/>
      </a>
    </div>
  );

  return (
    <div className="relative min-h-screen bg-[#f1f3f1] flex flex-col items-center overflow-x-hidden">
      
      {/* BACKGROUND BLOBS */}
      <div className="absolute top-[-5%] left-[-5%] w-[80%] h-[50%] bg-emerald-200/50 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-[5%] right-[-5%] w-[80%] h-[50%] bg-orange-200/40 rounded-full blur-[100px] animate-pulse" />

      <main className="relative z-10 w-full max-w-md min-h-screen flex flex-col p-6 pb-12">
        
        {/* LOGO SECTION */}
        <header className="py-10 text-center">
          <img src="/Logo1.jpg" className="w-16 h-16 mx-auto mb-4 rounded-2xl shadow-lg border-2 border-white" alt="Logo" />
          <h1 className="text-[10px] font-black tracking-[0.4em] text-emerald-900/40 uppercase">Acacia Tree Garden</h1>
          <p className="text-2xl font-serif italic text-slate-800 mt-1">Guest Portal</p>
        </header>

        {/* MAIN GRID VIEW */}
        {!activeCat && (
          <>
            <div className="grid grid-cols-2 gap-4 animate-in fade-in duration-500">
              {Object.entries(services).map(([key, service]) => (
                <button 
                  key={key}
                  onClick={() => setActiveCat(key)}
                  className="group bg-white rounded-[2rem] overflow-hidden shadow-sm border border-white active:scale-95 text-left flex flex-col"
                >
                  <div className="h-28 w-full overflow-hidden">
                    <img src={service.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={service.title} />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-xs text-gray-800 leading-tight mb-2">{service.title}</h3>
                    <div className="flex items-center gap-1 text-emerald-700 font-black text-[8px] uppercase tracking-widest">
                      View <ChevronRight size={10} />
                    </div>
                  </div>
                </button>
              ))}
            </div>
            {/* Nav appears at the end of the cards */}
            <InlineNavigation />
          </>
        )}

        {/* DETAIL PAGE VIEW */}
        {activeCat && (
          <div className="bg-white rounded-[3rem] p-8 shadow-xl border border-white animate-in slide-in-from-right-8 duration-500 flex flex-col">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">{services[activeCat].title}</h2>
              <button onClick={() => setActiveCat(null)} className="p-2 bg-slate-50 rounded-full text-slate-400"><X size={20}/></button>
            </div>

            <div className="space-y-4 mb-8">
              {services[activeCat].items ? (
                services[activeCat].items?.map((item, i) => (
                  <div key={i} className="flex justify-between items-center p-5 bg-slate-50 rounded-[1.5rem] border border-white">
                    <div className="pr-4">
                      <p className="font-bold text-gray-900 text-sm">{item.name}</p>
                      <p className="text-[10px] text-gray-400 italic mt-0.5">{item.desc}</p>
                    </div>
                    <span className="font-black text-xs text-emerald-800">₱ {item.price}</span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 italic bg-slate-50 p-6 rounded-[2rem]">{services[activeCat].desc}</p>
              )}
            </div>

            <button 
              onClick={() => handleWhatsApp(services[activeCat].whatsappMsg)}
              className="w-full bg-[#25D366] text-white py-5 rounded-[1.5rem] font-black text-xs uppercase tracking-widest shadow-lg shadow-green-100 flex items-center justify-center gap-3 active:scale-95 transition-all mb-4"
            >
              <Send size={18}/> Order via WhatsApp
            </button>

            {/* Nav appears at the end of the details */}
            <InlineNavigation />
          </div>
        )}
      </main>
    </div>
  );
}