import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import Confetti from 'react-confetti';
import { Gift, PartyPopper,Heart, Sparkles, Cake, Star, Sparkle } from 'lucide-react';
import { MENU_ITEMS } from '../constants/navigation';

const Surprise = () => {
  const [isOpened, setIsOpened] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="min-h-screen px-4 pt-24 pb-20">
      {isOpened && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          numberOfPieces={300}
          gravity={0.3}
          style={{ pointerEvents: 'none', zIndex: 100 }}
        />
      )}
      
      <div className="max-w-4xl mx-auto pt-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="inline-block mb-6"
          >
            <Sparkles className="w-12 h-12 text-romantic-gold" />
          </motion.div>
          <h1 className="font-parisienne text-6xl sm:text-8xl gradient-text mb-6">
            A Special Surprise
          </h1>
          <p className="font-lora text-xl text-gray-600 italic">
            "Something beautiful is waiting for you... click to reveal!"
          </p>
        </motion.div>

        <div className="flex flex-col items-center justify-center min-h-[400px]">
          <AnimatePresence>
            {!isOpened ? (
              <motion.div
                key="closed"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5, rotate: 10 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative cursor-pointer group z-20"
                onClick={() => setIsOpened(true)}
              >
                <div className="absolute inset-0 bg-hot-pink/20 blur-[100px] rounded-full group-hover:bg-hot-pink/40 transition-all duration-500" />
                
                <motion.div
                  animate={{ 
                    y: [0, -15, 0],
                    rotate: [0, -1, 1, -1, 0]
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity,
                    ease: "easeInOut" 
                  }}
                  className="relative z-10 glass-effect-premium p-16 sm:p-24 rounded-[4rem] border-2 border-white/60 shadow-2xl overflow-hidden pointer-events-none"
                >
                  <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-hot-pink to-transparent opacity-50" />
                  <Gift className="w-40 h-40 sm:w-56 sm:h-56 text-hot-pink drop-shadow-2xl" />
                  
                  <motion.div
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  >
                    <div className="w-64 h-64 bg-hot-pink/20 rounded-full blur-3xl" />
                  </motion.div>
                </motion.div>
                
                <div className="text-center mt-8">
                  <span className="bg-white/50 backdrop-blur-md px-6 py-2 rounded-full text-hot-pink font-semibold text-sm border border-hot-pink/20 shadow-sm transition-all group-hover:bg-hot-pink group-hover:text-white">
                    Click to Open 🎁
                  </span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="opened"
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
                className="relative w-full max-w-2xl z-20"
              >
                <Confetti
                  width={window.innerWidth}
                  height={window.innerHeight}
                  numberOfPieces={200}
                  gravity={0.2}
                  style={{ pointerEvents: 'none', zIndex: 50 }}
                  recycle={true}
                />
                
                <div className="absolute inset-0 bg-gradient-to-br from-hot-pink/10 to-transparent blur-3xl -z-10" />
                
                <div className="glass-effect-premium p-8 sm:p-16 rounded-[3.5rem] text-center border-2 border-hot-pink/30 shadow-[0_20px_50px_rgba(255,105,180,0.3)] bg-white/60 relative">
                  
                  <h2 className="font-parisienne text-5xl sm:text-7xl text-deep-red mb-8 leading-tight">
                    Happy Birthday, <br/>Beautiful!
                  </h2>
                  
                  <p className="font-lora text-xl sm:text-2xl text-gray-800 leading-relaxed italic mb-10">
                    "You make the world a brighter place just by being in it. 
                    I'm so incredibly lucky to have you in my life. 
                    May your day be as magical as you are!"
                  </p>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsOpened(false);
                    }}
                    className="bg-gradient-to-r from-hot-pink to-deep-red text-white px-10 py-4 rounded-2xl font-bold shadow-xl transition-all duration-300 flex items-center gap-3 mx-auto relative z-30"
                  >
                    <Heart className="w-5 h-5 fill-current" />
                    <span>Close with Love</span>
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Surprise;
