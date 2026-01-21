
import React from 'react';
import { Order } from '../types';

interface POSProps {
  orders: Order[];
  onCompleteOrder: (id: string) => void;
  onCancelOrder: (id: string) => void;
}

const POS: React.FC<POSProps> = ({ orders, onCompleteOrder, onCancelOrder }) => {
  const activeOrders = orders.filter(o => o.status === 'pending');
  const pastOrders = orders.filter(o => o.status !== 'pending');

  return (
    <div className="container mx-auto p-4 md:p-8 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-zinc-800 pb-6">
        <div>
          <h1 className="racing-font text-5xl md:text-7xl uppercase italic tracking-tighter text-white">
            PIT WALL <span className="text-red-600">COMMAND</span>
          </h1>
          <p className="mono-font text-zinc-500 text-xs mt-1">REAL-TIME TELEMETRY • DHA PHASE 8 OPS</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-zinc-900 border border-zinc-800 px-6 py-3 rounded-sm flex items-center gap-4">
            <div className="flex flex-col">
              <span className="text-[10px] text-zinc-500 uppercase mono-font">Active Cars</span>
              <span className="racing-font text-3xl text-red-600 leading-none">{activeOrders.length}</span>
            </div>
            <div className="h-10 w-[1px] bg-zinc-800"></div>
            <div className="flex flex-col">
              <span className="text-[10px] text-zinc-500 uppercase mono-font">Total Laps</span>
              <span className="racing-font text-3xl text-white leading-none">{orders.length}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Active Grid */}
        <div className="xl:col-span-2">
          <h2 className="racing-font text-2xl mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
            LIVE GRID TRACKING
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeOrders.length === 0 ? (
              <div className="col-span-full glass-panel border border-dashed border-zinc-800 p-20 text-center rounded-lg">
                <p className="racing-font text-3xl text-zinc-700">GRID IS CLEAR • AWAITING ENGINES</p>
              </div>
            ) : (
              activeOrders.map(order => (
                <div key={order.id} className="glass-panel rounded-lg overflow-hidden border-t-2 border-t-red-600">
                  <div className="p-4 bg-white/5 flex justify-between items-center border-b border-white/5">
                    <div>
                      <span className="mono-font text-[10px] text-red-600 block">CAR ID: #{order.id.slice(-6).toUpperCase()}</span>
                      <span className="racing-font text-xl">{order.customerName}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[10px] text-zinc-500 mono-font">EST. SERVICE</span>
                      <span className="racing-font text-lg text-red-600">FASTEST LAP</span>
                    </div>
                  </div>
                  
                  <div className="p-4 space-y-2 max-h-48 overflow-y-auto">
                    {order.items.map(item => (
                      <div key={item.id} className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                        <span className="text-zinc-300"><span className="text-red-600 font-bold">{item.quantity}X</span> {item.name}</span>
                        <span className="mono-font text-xs text-zinc-500">PKR {item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 bg-black/40 border-t border-white/5">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] text-zinc-500 uppercase mono-font">Total Payload</span>
                      <span className="racing-font text-2xl text-white">PKR {order.total}</span>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => onCompleteOrder(order.id)}
                        className="flex-1 bg-white text-black hover:bg-red-600 hover:text-white py-3 rounded-sm font-black text-xs transition-all uppercase racing-font tracking-widest"
                      >
                        GREEN LIGHT (FINISH)
                      </button>
                      <button 
                        onClick={() => onCancelOrder(order.id)}
                        className="bg-zinc-800 hover:bg-zinc-700 px-4 py-3 rounded-sm transition-colors"
                        title="Dnf"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* History / Telemetry Log */}
        <div>
          <h2 className="racing-font text-2xl mb-6 text-zinc-500">LAP LOG HISTORY</h2>
          <div className="glass-panel rounded-lg overflow-hidden">
            <div className="max-h-[70vh] overflow-y-auto">
              {pastOrders.slice().reverse().map((order, idx) => (
                <div key={order.id} className={`p-4 border-b border-white/5 flex items-center gap-4 ${idx % 2 === 0 ? 'bg-white/5' : ''}`}>
                   <div className={`w-1 h-10 ${order.status === 'completed' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                   <div className="flex-1">
                     <div className="flex justify-between items-start">
                       <span className="mono-font text-[10px] text-zinc-500">LAP #{order.id.slice(-4)}</span>
                       <span className={`text-[9px] uppercase font-bold ${order.status === 'completed' ? 'text-green-500' : 'text-red-500'}`}>
                         {order.status}
                       </span>
                     </div>
                     <div className="racing-font text-lg leading-none">{order.customerName}</div>
                     <div className="text-[10px] text-zinc-500 mt-1">{order.items.length} items • PKR {order.total}</div>
                   </div>
                   <div className="text-right">
                     <span className="mono-font text-[10px] text-zinc-600">
                       {new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                     </span>
                   </div>
                </div>
              ))}
              {pastOrders.length === 0 && (
                <div className="p-10 text-center italic text-zinc-700 text-sm">NO DATA LOGGED</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default POS;
