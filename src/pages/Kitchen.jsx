import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, onSnapshot, orderBy, doc, deleteDoc } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Clock } from 'lucide-react';

const Kitchen = () => {
  const [orders, setOrders] = useState([]);
  const [completedId, setCompletedId] = useState(null);

  useEffect(() => {
    const q = query(collection(db, "orders"), orderBy("createdAt", "asc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setOrders(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return unsubscribe;
  }, []);

  const handleComplete = async (id) => {
    setCompletedId(id); // Trigger animation state
    
    // Wait for animation to finish before deleting from Firebase
    setTimeout(async () => {
      await deleteDoc(doc(db, "orders"), id);
      setCompletedId(null);
    }, 500); 
  };

  return (
    <div className="min-h-screen bg-[#050505] p-6 text-white font-sans">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-black italic text-orange-500">KITCHEN HUB</h1>
        <div className="flex items-center gap-2 bg-green-500/10 text-green-500 px-4 py-1 rounded-full text-[10px] font-bold">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
          LIVE SYNC
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {orders.map(order => (
            <motion.div 
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: completedId === order.id ? 0 : 1, 
                scale: completedId === order.id ? 0.9 : 1,
                y: 0 
              }}
              exit={{ opacity: 0, scale: 0.8 }}
              className={`p-6 rounded-[35px] border-t-4 shadow-2xl transition-colors ${
                order.mode === 'Parcel' ? 'bg-[#1a1010] border-red-600' : 'bg-[#111] border-orange-500'
              }`}
            >
              <div className="flex justify-between mb-4">
                <h2 className="text-2xl font-black italic">T-{order.table}</h2>
                <span className={`px-3 py-1 rounded-full text-[9px] font-black ${
                  order.mode === 'Parcel' ? 'bg-red-600' : 'bg-blue-600'
                }`}>
                  {order.mode.toUpperCase()}
                </span>
              </div>

              <div className="space-y-2 mb-6 min-h-[100px]">
                {order.items.map((item, i) => (
                  <p key={i} className="text-lg font-bold text-gray-300">• {item.name}</p>
                ))}
              </div>

              <button 
                onClick={() => handleComplete(order.id)}
                className={`w-full py-4 rounded-2xl font-black text-xs tracking-widest flex items-center justify-center gap-2 transition-all ${
                  completedId === order.id ? 'bg-green-500 text-white' : 'bg-white text-black'
                }`}
              >
                {completedId === order.id ? (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                    <CheckCircle size={18} />
                  </motion.div>
                ) : "MARK AS READY"}
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {orders.length === 0 && (
        <div className="h-[60vh] flex flex-col items-center justify-center text-gray-600">
          <Clock size={48} className="mb-4 opacity-20" />
          <p className="font-bold">No pending orders</p>
        </div>
      )}
    </div>
  );
};

export default Kitchen;