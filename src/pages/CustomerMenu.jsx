import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ShieldCheck,  Trash2 } from 'lucide-react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const dishes = [
  { id: 1, name: "Malabar Biryani", price: 180, image: "https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?q=80&w=300", desc: "Authentic spices & long-grain rice" },
  { id: 2, name: "Chicken Fry", price: 120, image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=300", desc: "Crispy and spicy Kerala style" }
];

const CustomerMenu = () => {
  const [searchParams] = useSearchParams();
  const [cart, setCart] = useState([]);
  const [isParcel, setIsParcel] = useState(false);
  const [status, setStatus] = useState('verifying');
  const table = searchParams.get('table') || "0";

  useEffect(() => {
    const token = searchParams.get('token');
    try {
      const scanTime = parseInt(token, 16);
      const currentTime = Math.floor(Date.now() / 1000);
      if (currentTime - scanTime > 900) setStatus('expired'); // 15 Min Window
      else setStatus('active');
    } catch { setStatus('expired'); }
  }, [searchParams]);

  const placeOrder = async () => {
    if (cart.length === 0) return;
    await addDoc(collection(db, "orders"), {
      table,
      items: cart,
      mode: isParcel ? "Parcel" : "Dine-in",
      status: "Pending",
      createdAt: serverTimestamp()
    });
    setCart([]);
    alert("Order Sent to Kitchen!");
  };

  if (status === 'expired') return <div className="h-screen bg-black text-white flex items-center justify-center p-8 text-center font-bold">Session Expired. Please scan the table QR again.</div>;

  return (
    <div className="min-h-screen bg-gray-50 pb-40">
      <motion.header initial={{ y: -50 }} animate={{ y: 0 }} className="bg-black text-white p-8 rounded-b-[50px] shadow-2xl">
        <h1 className="text-4xl font-black italic italic tracking-tighter">Corlyt</h1>
        <div className="flex justify-between items-center mt-6">
          <span className="text-[10px] font-bold uppercase tracking-widest text-green-400 flex items-center gap-2">
            <ShieldCheck size={14} /> Table {table} Secured
          </span>
          <button 
            onClick={() => setIsParcel(!isParcel)} 
            className={`text-[10px] px-4 py-2 rounded-full font-black transition-all border-2 ${isParcel ? 'bg-orange-600 border-orange-600' : 'bg-transparent border-gray-700'}`}
          >
            {isParcel ? 'EMERGENCY PARCEL' : 'DINE-IN'}
          </button>
        </div>
      </motion.header>

      <main className="p-6 space-y-6">
        {dishes.map((dish) => (
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} key={dish.id} className="bg-white rounded-[32px] overflow-hidden shadow-sm flex items-center p-4 gap-4 border border-gray-100">
            <img src={dish.image} alt={dish.name} className="w-24 h-24 object-cover rounded-2xl" />
            <div className="flex-1">
              <h3 className="font-black text-lg text-gray-900">{dish.name}</h3>
              <p className="text-gray-400 text-[10px] leading-tight mb-2">{dish.desc}</p>
              <p className="font-black text-black">₹{dish.price}</p>
            </div>
            <button 
              onClick={() => setCart([...cart, dish])} 
              className="bg-black text-white w-12 h-12 rounded-2xl font-black text-xl flex items-center justify-center active:bg-gray-800"
            >
              +
            </button>
          </motion.div>
        ))}
      </main>

      <AnimatePresence>
        {cart.length > 0 && (
          <motion.footer initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }} className="fixed bottom-0 w-full p-6 bg-white/90 backdrop-blur-xl border-t border-gray-100">
            <div className="flex justify-between items-center mb-4 px-2">
              <span className="text-gray-500 font-bold">Total: ₹{cart.reduce((acc, item) => acc + item.price, 0)}</span>
              <button onClick={() => setCart([])} className="text-red-500 flex items-center gap-1 text-xs font-bold"><Trash2 size={14}/> Clear</button>
            </div>
            <button 
              onClick={placeOrder}
              className="w-full bg-black text-white py-5 rounded-[24px] font-black text-lg flex justify-between px-8 shadow-2xl items-center"
            >
              <span className="flex items-center gap-2"><ShoppingBag size={20} /> {cart.length} ITEMS</span>
              <span>CONFIRM ORDER</span>
            </button>
          </motion.footer>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CustomerMenu;