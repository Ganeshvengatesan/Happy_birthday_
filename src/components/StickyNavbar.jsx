import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { MENU_ITEMS } from '../constants/navigation';

const StickyNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="fixed top-6 left-0 right-0 z-[100] px-4 pointer-events-none flex justify-center">
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-fit glass-effect-premium rounded-full p-1.5 flex items-center gap-1.5 pointer-events-auto shadow-2xl border border-white/60 bg-white/30 backdrop-blur-xl"
      >
        <motion.div 
          className="pl-3 pr-2 py-2 text-hot-pink border-r border-hot-pink/10 mr-1"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Heart className="w-5 h-5 fill-current drop-shadow-[0_0_8px_rgba(255,105,180,0.6)]" />
        </motion.div>
        
        {MENU_ITEMS.map((item) => {
          const active = isActive(item.path);
          return (
            <motion.button
              key={item.id}
              onClick={() => navigate(item.path)}
              className={`
                px-4 py-2 rounded-full font-medium transition-all duration-500 flex items-center gap-2 relative overflow-hidden group
                ${active
                  ? 'text-white'
                  : 'text-gray-700 hover:text-hot-pink'
                }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{ fontFamily: 'Lora, serif' }}
            >
              {active && (
                <motion.div
                  layoutId="nav-bg"
                  className="absolute inset-0 bg-gradient-to-r from-hot-pink to-deep-red shadow-lg"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className={`relative z-10 transition-colors duration-300 ${active ? 'text-white' : 'group-hover:text-hot-pink'}`}>
                {item.icon}
              </span>
              <span className="relative z-10 hidden md:inline text-sm font-semibold tracking-wide">
                {item.name}
              </span>
              
              {!active && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-hot-pink transition-all duration-300 group-hover:w-1/2" />
              )}
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
};

export default StickyNavbar;
