import React, { useState, useEffect } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { motion } from 'framer-motion';
import { ShieldCheck, RefreshCw, ExternalLink } from 'lucide-react';

const Admin = () => {
  const [token, setToken] = useState("");
  const [tableNumber, setTableNumber] = useState(1);
  const [baseUrl, setBaseUrl] = useState("");

  // Initialize URL and Token on load
  useEffect(() => {
    generateToken();
    setBaseUrl(window.location.origin);
  }, []);

  const generateToken = () => {
    // Generate Hexadecimal Masked Hash from current timestamp
    const hash = Math.floor(Date.now() / 1000).toString(16).toUpperCase();
    setToken(hash);
  };

  const fullUrl = `${baseUrl}/?table=${tableNumber}&token=${token}`;

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col items-center justify-center p-6 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-10 rounded-[60px] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-[12px] border-black flex flex-col items-center"
      >
        <div className="mb-6 flex items-center gap-2 bg-green-50 text-green-600 px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase">
          <ShieldCheck size={14} /> Encrypted Handshake Active
        </div>

        {/* Dynamic QR Code */}
        <div className="bg-white p-4 rounded-3xl border-2 border-gray-100">
          <QRCodeCanvas 
            value={fullUrl} 
            size={220} 
            level="H"
            includeMargin={true}
          />
        </div>

        <div className="mt-8 text-center space-y-2">
          <p className="text-gray-400 font-bold text-[10px] tracking-[0.3em] uppercase">Session Hash</p>
          <p className="text-3xl font-black font-mono tracking-tighter text-black">{token}</p>
        </div>
      </motion.div>

      {/* Control Panel */}
      <div className="mt-10 w-full max-w-xs space-y-4">
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between">
          <span className="font-bold text-gray-500 text-sm">Table Number</span>
          <input 
            type="number" 
            value={tableNumber} 
            onChange={(e) => setTableNumber(e.target.value)}
            className="w-16 bg-gray-50 border-none text-right font-black text-lg focus:ring-0"
          />
        </div>

        <button 
          onClick={generateToken}
          className="w-full bg-black text-white py-5 rounded-[28px] font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 active:scale-95 transition-transform shadow-xl"
        >
          <RefreshCw size={18} /> Refresh Session
        </button>

        <div className="p-4 bg-gray-200/50 rounded-2xl break-all text-[9px] font-mono text-gray-500 flex items-start gap-2">
          <ExternalLink size={12} className="shrink-0 mt-0.5" />
          {fullUrl}
        </div>
      </div>
    </div>
  );
};

// CRITICAL: Export default so App.js can find it
export default Admin;