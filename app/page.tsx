"use client";

import React, { useState } from 'react';
import { 
  Phone, Clock, Utensils, Pizza, Sandwich, Soup, 
  Wine, Beer, IceCream 
} from 'lucide-react';

// Explicit type definition to cleanly handle dual-pricing strings (e.g., "35 / 100")
type MenuItem = {
  name: string;
  price: number | string;
  desc: string;
  image: string;
};

const MENU_DATA: Record<
  'appetizers' | 'pasta_pizza' | 'bunwiches_salads' | 'main_courses' | 'drinks' | 'cocktails' | 'sides_desserts', 
  MenuItem[]
> = {
  appetizers: [
    { name: "Cheesy Beef Fries", price: 330, desc: "Crispy fries topped with seasoned beef, melted cheese, fresh cucumber, tomato, and white onion.", image: "" },
    { name: "Chicken Finger", price: 375, desc: "Crispy golden chicken tenders served with a side of seasoned fries and your choice of dipping sauce.", image: "" },
    { name: "Crackers", price: 150, desc: "Crispy, savory crackers infused with the bold flavors of roasted onion and garlic.", image: "" },
    { name: "Fish & Chips", price: 375, desc: "Crispy battered fish fillets served with golden fries/crackers and a side of tangy tartar sauce.", image: "" },
    { name: "Fried Chicken with Fries", price: 425, desc: "Crispy, juicy fried chicken served with golden fries and your choice of dipping sauce.", image: "" },
    { name: "Garlic Bread", price: 150, desc: "Toasted bread brushed with garlic butter and herbs, baked to golden perfection.", image: "" },
    { name: "Mojos", price: 180, desc: "Homemade potato wedges, golden and crispy on the outside, soft on the inside, with dipping sauce.", image: "" }
  ],
  pasta_pizza: [
    { name: "Acacia Pancit", price: 325, desc: "Savory stir-fried noodle dish cooked with tender pork or chicken, tossed with fresh vegetables.", image: "" },
    { name: "Agli E Olio", price: 325, desc: "Pasta sautéed in olive oil with garlic, chili, herbs, and flavorful shrimp, paired with toast bread.", image: "" },
    { name: "Bacon Carbonara", price: 325, desc: "Creamy pasta tossed with crispy bacon and finished with parmesan, paired with toast bread.", image: "" },
    { name: "Chicken Al Pesto", price: 325, desc: "Herb-rich pesto pasta paired with juicy chicken pieces, paired with toast bread.", image: "" },
    { name: "Chicken Alfredo", price: 325, desc: "Creamy Alfredo pasta served with tender chicken and toast bread.", image: "" },
    { name: "Chicken Pomodoro", price: 325, desc: "Pasta in a classic tomato sauce with chicken.", image: "" },
    { name: "Filipino Style Spaghetti", price: 350, desc: "Sweet-style spaghetti with ground meat and cheese, served with toast bread.", image: "" },
    { name: "Hawaiian Pizza", price: 380, desc: "Homemade pizza with ham, pineapple, and a golden cheese crust.", image: "" },
    { name: "Ham & Cheese Pizza", price: 300, desc: "Homemade pizza layered with ham and a generous cheese topping.", image: "" }
  ],
  bunwiches_salads: [
    { name: "Acacia Clubhouse", price: 425, desc: "Sandwich filled with Egg, Ham, fresh lettuce, juicy tomatoes, and cheese—served with toasted bread and fries.", image: "" },
    { name: "Beef Burger", price: 375, desc: "A juicy beef patty topped with fresh lettuce, tomatoes, onions, cucumber and cheese, in a soft toasted bun, served with fries.", image: "" },
    { name: "Chicken Sandwich", price: 300, desc: "A tender chicken fillet paired with crisp lettuce, fresh tomatoes, and creamy mayo, served on toasted bread with fries.", image: "" },
    { name: "Grilled Cheese", price: 250, desc: "Crispy on the outside, melty on the inside your perfect grilled cheese, served with fries.", image: "" },
    { name: "Ham & Cheese Sandwich", price: 295, desc: "A classic ham and cheese sandwich made with savory ham, melted cheese, and fresh bread toasted to perfection, served with fries.", image: "" },
    { name: "Acacia Hot Chicken Salad", price: 250, desc: "A warm and hearty chicken salad made with tender chicken, crisp vegetables, and a creamy, savory dressing.", image: "" },
    { name: "Blueberry Vinaigrette Salad", price: 200, desc: "A fresh garden salad tossed in a sweet and tangy blueberry vinaigrette for a light, refreshing bite.", image: "" }
  ],
  main_courses: [
    { name: "Beef Caldereta", price: 410, desc: "Tender beef stewed in a rich tomato sauce with potatoes, carrots, and bell peppers.", image: "" },
    { name: "Beef Salpicao", price: 410, desc: "Tender beef cubes sautéed in garlic butter and soy, served hot and flavorful.", image: "" },
    { name: "Creamy Burger Steak", price: 380, desc: "Juicy beef patty served with a rich, creamy gravy for a comforting meal, served with plain rice.", image: "" },
    { name: "Acacia Chicken Chopsuey", price: 300, desc: "Tender chicken pieces stir-fried with fresh vegetables in a hot savory sauce.", image: "" },
    { name: "Buffalo Wings", price: 325, desc: "Crispy chicken wings tossed in a bold, tangy buffalo sauce—spicy, savory, and irresistible.", image: "" },
    { name: "Chicken Adobo", price: 300, desc: "Tender chicken simmered in a savory blend of soy sauce, vinegar, garlic, and spices.", image: "" },
    { name: "Chicken Teriyaki", price: 325, desc: "Tender chicken glazed with a sweet and savory teriyaki sauce, served hot and flavorful.", image: "" },
    { name: "Chicken Tinola", price: 325, desc: "A comforting Filipino chicken soup with tender chicken, green papaya, and fresh chili leaves in a ginger broth.", image: "" },
    { name: "Creamy Mushroom Chicken", price: 325, desc: "Tender chicken cooked in a rich, creamy mushroom sauce.", image: "" },
    { name: "Lemon Butter Fish", price: 350, desc: "Tender fish fillet cooked to perfection and topped with a rich, zesty lemon butter sauce.", image: "" },
    { name: "Sweet & Sour Fish", price: 375, desc: "Crispy fish fillet tossed in a tangy and sweet sauce with colorful vegetables.", image: "" },
    { name: "Acacia Pork Chopsuey", price: 300, desc: "Tender pork strips sautéed with fresh vegetables in a savory sauce.", image: "" },
    { name: "Lechon Kawali", price: 400, desc: "Crispy, golden pork belly served hot and tender on the inside—Filipino comfort food at its best.", image: "" },
    { name: "Pork Adobo", price: 325, desc: "Tender pork simmered in a savory blend of soy sauce, vinegar, garlic, and spices.", image: "" },
    { name: "Pork Sinigang", price: 400, desc: "A comforting Filipino soup with tender pork, fresh vegetables, and a tangy tamarind broth.", image: "" },
    { name: "Sizzling Pork Sisig", price: 325, desc: "Tender and crispy pork chopped finely and served sizzling on a hot plate, tossed with onions, chili, and a tangy calamansi dressing.", image: "" },
    { name: "Hungarian Sausage Special", price: 1000, desc: "Juicy, smoky Hungarian sausage seasoned with paprika and garlic, grilled to perfection and served with two glasses of fine wine.", image: "" },
    { name: "Sizzling Steak Special", price: 3000, desc: "Tender, flavorful steak chef-selected from the best cuts available, served sizzling hot with aromatic butter and herbs. Comes with two glasses of wine.", image: "" }
  ],
  drinks: [
    { name: "Red Horse / San Mig Light / Pale Pilsen", price: 100, desc: "Local favorite cold beers.", image: "" },
    { name: "San Miguel (Apple / Lemon / Lychee)", price: 100, desc: "Flavored San Miguel beers.", image: "" },
    { name: "Smirnoff Mule", price: 120, desc: "Ready to drink vodka mix.", image: "" },
    { name: "Brewed Coffee / Hot Chocolate / Hot Tea", price: 75, desc: "Warm comfort beverages.", image: "" },
    { name: "Instant Coffee", price: 50, desc: "Quick hot coffee selection.", image: "" },
    { name: "Bottled Water (500ml / 1L)", price: "35 / 100", desc: "Pure drinking water.", image: "" },
    { name: "Coke Regular / Royal / Sprite", price: 75, desc: "Classic refreshing soda options.", image: "" },
    { name: "Coke Zero", price: 85, desc: "Sugar-free classic soda refreshment.", image: "" },
    { name: "Gatorade / Soda Water / Tonic Water", price: 100, desc: "Fitness hydrators and premium cocktail mixers.", image: "" },
    { name: "Canned Juice", price: 85, desc: "Four Season, Mango, Pineapple, or PineOrange choices.", image: "" },
    { name: "Shakes (Chocolate / Vanilla / Fruit)", price: 220, desc: "Creamy sweet shakes. Fruits: Banana, Mango, Papaya, or Watermelon.", image: "" },
    { name: "Oreo Milkshake", price: 250, desc: "Premium crushed cookie and cream milkshake flavor.", image: "" },
    { name: "Passion Fruit Tea / Strawberry Tea", price: 299, desc: "Premium mocktail drinks served crisp with complimentary crackers.", image: "" }
  ],
  cocktails: [
    { name: "Black Russian", price: 275, desc: "Dark Rhum, Coffee Liqueur, Sugar.", image: "" },
    { name: "Classic Margarita", price: 280, desc: "Tequila, Lime Juice, Triple Sec, Salt.", image: "" },
    { name: "Classic Mojito", price: 280, desc: "White Rhum, Lemon, Soda Water, Sugar, Mint Sprig.", image: "" },
    { name: "Frozen Margarita", price: 300, desc: "Tequila, Lime Juice, Triple Sec, Salt blended smooth.", image: "" },
    { name: "Gin Tonic", price: 200, desc: "Premium Gin, Tonic Water, Lemon.", image: "" },
    { name: "Long Island Iced Tea", price: 320, desc: "Premium Gin, Vodka, Dark Rhum, Tequila, Triple Sec, Lime Juice, Coke.", image: "" },
    { name: "Mai Tai", price: 280, desc: "Dark Rhum, White Rhum, Pineapple Juice, Orange Juice, Grenadine, Orange garnish.", image: "" },
    { name: "Piña Colada", price: 300, desc: "Dark Rhum, White Rhum, Coconut Milk, Pineapple Juice, Sugar.", image: "" },
    { name: "Rhum Coke", price: 200, desc: "Dark Rhum and classic Coca-Cola.", image: "" },
    { name: "Tequila Sunrise", price: 280, desc: "Tequila, Grenadine, Orange Juice, Orange garnish.", image: "" },
    { name: "Vodka Tonic", price: 200, desc: "Vodka layered with bubbly Sprite.", image: "" },
    { name: "White Russian", price: 300, desc: "White Rhum, Coffee Liqueur, Creamy Ice Cream, Sugar.", image: "" }
  ],
  sides_desserts: [
    { name: "Buttered Vegetables / Fruit Platter / Grilled Pineapple with Ice Cream", price: 250, desc: "Healthy vegetable accompaniments or refreshing sweet conclusions.", image: "" },
    { name: "Halo - Halo", price: 280, desc: "The ultimate iconic layered Filipino dessert creation.", image: "" },
    { name: "Charcuterie Platter", price: 450, desc: "Premium selection of cured meats and pairings.", image: "" },
    { name: "French Fries / Mashed Potato / Corn Side", price: "150 / 140", desc: "Classic golden potato styles or sweet buttered corn pairings.", image: "" },
    { name: "Garlic Rice / Plain Rice", price: "60 / 45", desc: "Aromatic garlic stir-fry or perfectly steamed plain rice options.", image: "" },
    { name: "Garlic Rice Platter / Plain Rice Platter", price: 220, desc: "Large family-sized dynamic rice servings.", image: "" },
    { name: "Ice Cream or Sorbet (2 Scoops)", price: 100, desc: "Double scoop of chilly, sweet refreshment.", image: "" }
  ]
};

export default function AcaciaMenu() {
  const [selectedCategory, setSelectedCategory] = useState<keyof typeof MENU_DATA>('appetizers');

  const categoryLabels: Record<keyof typeof MENU_DATA, string> = {
    appetizers: "Appetizers",
    pasta_pizza: "Pasta & Pizza",
    bunwiches_salads: "Bunwiches & Salad",
    main_courses: "Main Course",
    drinks: "Drinks",
    cocktails: "Cocktails",
    sides_desserts: "Sides & Dessert"
  };

  const getCategoryIcon = (category: keyof typeof MENU_DATA) => {
    switch (category) {
      case 'appetizers': return <Utensils className="w-6 h-6 text-emerald-800/40" />;
      case 'pasta_pizza': return <Pizza className="w-6 h-6 text-emerald-800/40" />;
      case 'bunwiches_salads': return <Sandwich className="w-6 h-6 text-emerald-800/40" />;
      case 'main_courses': return <Soup className="w-6 h-6 text-emerald-800/40" />;
      case 'drinks': return <Beer className="w-6 h-6 text-emerald-800/40" />;
      case 'cocktails': return <Wine className="w-6 h-6 text-emerald-800/40" />;
      case 'sides_desserts': return <IceCream className="w-6 h-6 text-emerald-800/40" />;
    }
  };

  return (
    <div className="min-h-screen relative bg-[#e0e7df] font-sans pb-32 overflow-x-hidden">
      {/* Background Aesthetics */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[70%] h-[70%] rounded-full bg-emerald-200/40 blur-[100px]" />
        <div className="absolute bottom-[-5%] right-[-5%] w-[60%] h-[60%] rounded-full bg-orange-100/50 blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-md mx-auto p-6">
        
        {/* --- HEADER --- */}
        <header className="py-6 text-center">
          <div className="w-20 h-20 mx-auto mb-3 rounded-[2.5rem] bg-white/80 backdrop-blur-md shadow-xl flex items-center justify-center border border-white">
             <img src="/Logo1.jpg" className="w-16 h-16 rounded-[1.5rem]" alt="Logo" />
          </div>
          <h1 className="text-[10px] font-black uppercase tracking-[0.5em] text-emerald-900/60 leading-none">Acacia Tree Garden</h1>
          <p className="text-3xl font-serif italic text-slate-800 mt-2">Hotel Menu</p>
        </header>

        {/* --- INFO NOTICE BOX --- */}
        <div className="bg-white/90 backdrop-blur-md rounded-[2rem] p-5 border border-white shadow-md mb-6 flex flex-col gap-3">
          <div className="flex items-center gap-3 text-slate-700">
            <Clock size={18} className="text-emerald-700 shrink-0" />
            <span className="text-xs font-semibold">
              Open 6:00 AM - 10:00 PM <span className="text-red-600 font-bold">(Last order 9:00 PM)</span>
            </span>
          </div>
          <div className="h-[1px] bg-slate-100 w-full" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-slate-700">
              <Phone size={18} className="text-emerald-700 shrink-0" />
              <span className="text-xs font-black tracking-wide text-slate-900">+63 917 894 3003</span>
            </div>
            <a 
              href="tel:+639178943003" 
              className="text-[10px] font-black uppercase bg-emerald-900 text-white px-4 py-2.5 rounded-xl shadow-md active:scale-95 transition-transform"
            >
              Call to Order
            </a>
          </div>
        </div>
        
{/* --- CATEGORY SELECTOR TABS --- */}
        <div className="flex gap-2 mb-6 overflow-x-auto overflow-y-hidden pb-3 pt-2 bg-white/30 px-2 rounded-2xl border border-white/20 touch-pan-x snap-x custom-scrollbar">
          {(Object.keys(MENU_DATA) as Array<keyof typeof MENU_DATA>).map(category => (
            <button 
              key={category} 
              onClick={() => setSelectedCategory(category)} 
              className={`shrink-0 snap-center px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all duration-150 ${
                selectedCategory === category 
                ? 'bg-emerald-900 text-white shadow-md' 
                : 'bg-white/50 text-slate-600 hover:text-slate-900 active:bg-white/80'
              }`}
            >
              {categoryLabels[category]}
            </button>
          ))}
        </div>

        {/* --- FOOD ITEMS LIST WITH PHOTO SLOTS --- */}
        <div className="space-y-4">
          {MENU_DATA[selectedCategory].map((item, i) => (
            <div key={i} className="p-4 bg-white/90 backdrop-blur-sm rounded-[2rem] border border-white/60 shadow-sm flex items-center gap-4">
              
              {/* PHOTO / ICON BOX CONTAINER */}
              <div className="w-20 h-20 rounded-2xl bg-emerald-50/50 border border-emerald-900/5 shrink-0 overflow-hidden flex items-center justify-center shadow-inner">
                {item.image ? (
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                ) : (
                  getCategoryIcon(selectedCategory)
                )}
              </div>

              {/* DETAILS AND PRICE */}
              {/* Fixed: Layout spacing allows cards to grow organically to contain full text */}
              <div className="flex-1 min-w-0 flex flex-col gap-1.5 py-1">
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="font-bold text-sm text-slate-800 truncate">{item.name}</h4>
                    <span className="text-emerald-900 font-black text-xs shrink-0 bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-100/50">
                      ₱{item.price}
                    </span>
                  </div>
                  {/* Fixed: Removed line clamp, optimized line spacing */}
                  <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
} 