
import React, { useState, useMemo, useEffect } from 'react';
import { MenuItem, Category, CartItem, Order } from './types';
import { MENU_ITEMS } from './constants';
import Navbar from './components/Navbar';
import MenuCard from './components/MenuCard';
import Cart from './components/Cart';
import POS from './components/POS';
import F1Racer from './components/F1Racer';
import ChatBot from './components/ChatBot';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'menu' | 'pos'>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  
  const [isLaunching, setIsLaunching] = useState(false);
  const [isScreenShaking, setIsScreenShaking] = useState(false);

  useEffect(() => {
    const savedOrders = localStorage.getItem('pit-stop-orders');
    if (savedOrders) setOrders(JSON.parse(savedOrders));
  }, []);

  useEffect(() => {
    localStorage.setItem('pit-stop-orders', JSON.stringify(orders));
  }, [orders]);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const filteredMenu = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleAddToCart = (item: MenuItem) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQty = Math.max(0, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      items: [...cartItems],
      total: cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
      status: 'pending',
      timestamp: Date.now(),
      customerName: `RACER-${Math.floor(100 + Math.random() * 899)}`
    };
    setOrders(prev => [...prev, newOrder]);
    setCartItems([]);
    setIsCartOpen(false);
    alert("ORDER RECEIVED. PIT CREW READY!");
  };

  const handleLaunch = () => {
    setIsLaunching(true);
    setIsScreenShaking(true);
    setTimeout(() => {
      setActiveTab('menu');
      setIsLaunching(false);
      setIsScreenShaking(false);
    }, 1200);
  };

  const handleCompleteOrder = (id: string) => {
    setOrders(prev => prev.map(order => 
      order.id === id ? { ...order, status: 'completed' } : order
    ));
  };

  const handleCancelOrder = (id: string) => {
    setOrders(prev => prev.map(order => 
      order.id === id ? { ...order, status: 'cancelled' } : order
    ));
  };

  return (
    <div className={`min-h-screen pt-16 selection:bg-red-600 selection:text-white transition-all duration-75 ${isScreenShaking ? 'animate-camera-shake overflow-hidden' : ''}`}>
      <Navbar 
        cartCount={cartCount} 
        onCartClick={() => setIsCartOpen(true)}
        onPosClick={() => setActiveTab('pos')}
        onMenuClick={() => setActiveTab('menu')}
        onHomeClick={() => setActiveTab('home')}
      />

      <Cart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={handleCheckout}
      />

      {activeTab === 'home' && (
        <main className="overflow-hidden">
          {/* CINEMATIC HERO */}
          <section className="relative min-h-screen flex flex-col items-center justify-center pt-10 pb-20">
             <div className="absolute inset-0 bg-black">
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542362567-b055002b91f4?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
               <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/60 to-black"></div>
             </div>
             
             <div className="relative z-10 text-center px-4 max-w-7xl mx-auto w-full flex flex-col items-center">
               <h1 className="racing-font text-[10vw] md:text-[12rem] leading-[0.75] mb-2 italic uppercase tracking-tighter drop-shadow-[0_10px_30px_rgba(0,0,0,1)]">
                 FAST <span className="text-red-600 block md:inline">FUEL</span>
               </h1>
               
               {/* THE CAR DISPLAY */}
               <div className="w-full my-4 md:-my-10">
                 <F1Racer isLaunching={isLaunching} />
               </div>

               <div className="flex flex-col sm:flex-row gap-8 justify-center items-center w-full">
                 <button 
                   onClick={handleLaunch}
                   className="group relative bg-red-600 hover:bg-red-700 text-white racing-font text-4xl md:text-5xl px-20 py-8 transition-all overflow-hidden shadow-[0_0_80px_rgba(225,29,72,0.5)] active:scale-95"
                 >
                   <span className="relative z-10 uppercase">START ENGINE</span>
                   <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                 </button>
               </div>
               
               <div className="mt-16 flex flex-col items-center gap-2">
                 <div className="racing-stripe h-1 w-48 opacity-50"></div>
                 <p className="text-zinc-500 text-sm uppercase tracking-[0.6em] mono-font">
                   DHA Phase 8, Karachi • Pit Stop Experience
                 </p>
               </div>
             </div>
             
             {/* Background Decoration */}
             <div className="absolute bottom-0 left-0 right-0 h-32 chequered-pattern opacity-[0.03]"></div>
          </section>

          {/* Location / Specs Section */}
          <section className="py-32 bg-zinc-950 border-t border-white/5">
            <div className="container mx-auto px-4">
               <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
                  {[
                    { label: 'Pressure', val: '9 BAR', sub: 'Precision Extraction' },
                    { label: 'Origin', val: 'ARABICA', sub: 'High Performance' },
                    { label: 'Location', val: 'PHASE 8', sub: 'Karachi Central' },
                    { label: 'Speed', val: '90s LAP', sub: 'Rapid Service' }
                  ].map((spec, i) => (
                    <div key={i} className="glass-panel p-12 text-center hover:border-red-600/50 transition-all cursor-default group">
                       <p className="mono-font text-red-600 text-[10px] mb-3 uppercase tracking-[0.3em] font-bold group-hover:scale-110 transition-transform">{spec.label}</p>
                       <h4 className="racing-font text-5xl mb-2">{spec.val}</h4>
                       <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-widest">{spec.sub}</p>
                    </div>
                  ))}
               </div>
            </div>
          </section>
        </main>
      )}

      {activeTab === 'menu' && (
        <div className="container mx-auto px-4 py-12">
          <div className="mb-16">
            <h2 className="racing-font text-6xl md:text-8xl italic mb-4 tracking-tighter">THE <span className="text-red-600">SPEC SHEET</span></h2>
            <div className="flex flex-col lg:flex-row gap-8 justify-between items-start lg:items-end border-t border-zinc-800 pt-8">
              <div className="flex flex-wrap gap-2">
                {['All', ...Object.values(Category)].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat as any)}
                    className={`px-6 py-2 racing-font text-xl transition-all border ${
                      selectedCategory === cat ? 'bg-red-600 border-red-600 text-white' : 'border-zinc-800 text-zinc-500 hover:border-zinc-600'
                    }`}
                  >
                    {cat.toUpperCase()}
                  </button>
                ))}
              </div>
              <div className="relative w-full lg:w-96">
                <input 
                  type="text" 
                  placeholder="SEARCH SPECIFIC FUEL..." 
                  className="w-full bg-zinc-900 border border-zinc-800 p-4 mono-font text-xs focus:border-red-600 outline-none text-white uppercase tracking-widest"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMenu.map(item => (
              <MenuCard key={item.id} item={item} onAddToCart={handleAddToCart} />
            ))}
          </div>
        </div>
      )}

      {activeTab === 'pos' && (
        <POS 
          orders={orders} 
          onCompleteOrder={handleCompleteOrder} 
          onCancelOrder={handleCancelOrder} 
        />
      )}

      <footer className="bg-black border-t border-zinc-900 pt-32 pb-12 px-4">
        <div className="container mx-auto text-center">
          <h3 className="racing-font text-4xl mb-4 italic">PIT STOP <span className="text-red-600">CAFÉ</span></h3>
          <p className="text-zinc-500 text-xs mono-font">OWNED BY RIZWAN RAHIM • +92 335 8190432</p>
        </div>
      </footer>

      {/* CHATBOT INTEGRATION */}
      <ChatBot />
    </div>
  );
};

export default App;
