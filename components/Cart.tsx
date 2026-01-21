
import React from 'react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onCheckout: () => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onUpdateQuantity, onCheckout }) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      <div className="absolute inset-0 bg-black/80" onClick={onClose}></div>
      <div className="relative w-full max-w-md bg-zinc-900 h-full shadow-2xl flex flex-col border-l border-zinc-800">
        <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-black">
          <h2 className="racing-font text-3xl">YOUR PIT STOP</h2>
          <button onClick={onClose} className="p-2 hover:text-red-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-zinc-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <p className="racing-font text-xl">GARAGE IS EMPTY</p>
              <button onClick={onClose} className="mt-4 text-red-600 hover:underline">Rev it up with some coffee</button>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="flex justify-between items-center gap-4 border-b border-zinc-800 pb-4">
                <div className="flex-1">
                  <h4 className="racing-font text-lg leading-tight">{item.name}</h4>
                  <p className="text-xs text-zinc-500">PKR {item.price} x {item.quantity}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex border border-zinc-700 rounded overflow-hidden">
                    <button 
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="px-2 py-1 hover:bg-zinc-800"
                    >-</button>
                    <span className="px-3 py-1 bg-zinc-800 text-xs flex items-center">{item.quantity}</span>
                    <button 
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="px-2 py-1 hover:bg-zinc-800"
                    >+</button>
                  </div>
                  <span className="racing-font text-lg min-w-[60px] text-right">
                    {item.price * item.quantity}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 bg-black border-t border-zinc-800">
            <div className="flex justify-between mb-4">
              <span className="text-zinc-400">SUBTOTAL</span>
              <span className="racing-font text-2xl text-red-600">PKR {total}</span>
            </div>
            <button 
              onClick={onCheckout}
              className="w-full bg-red-600 hover:bg-red-700 text-white racing-font text-2xl py-4 rounded transition-all active:scale-95"
            >
              COMPLETE ORDER
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
