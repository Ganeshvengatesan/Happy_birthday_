import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

const BirthdayWishes = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { id: 'home', name: 'Home', icon: '🏠', path: '/', description: 'Welcome to this special celebration' },
    { id: 'memories', name: 'Sweet Memories', icon: '💕', path: '/memories', description: 'Relive beautiful moments together' },
    { id: 'surprise', name: 'Surprise', icon: '🎁', path: '/surprise', description: 'Something special waiting for you' },
    { id: 'journey', name: 'The Journey', icon: '🛤️', path: '/journey', description: 'A story of love and joy' },
    { id: 'finale', name: 'Finale', icon: '🎉', path: '/finale', description: 'A grand celebration of life' },
  ];

  const isActive = (path) => location.pathname === path;

  const handleNavigation = (path) => {
    navigate(path);
  };

  const wishes = [
    {
      title: "Warmest Wishes",
      text: "May your day be as bright as your smile and as beautiful as your heart.",
      icon: "✨"
    },
    {
      title: "Endless Joy",
      text: "Sending you oceans of love and happy moments on your special day.",
      icon: "🌊"
    },
    {
      title: "Bright Future",
      text: "May this year bring you closer to all the dreams you've been chasing.",
      icon: "🌟"
    },
    {
      title: "Pure Love",
      text: "You deserve all the happiness in the world. Have a wonderful birthday!",
      icon: "❤️"
    }
  ];

  return (
    <div className="min-h-screen px-4 pt-32 pb-20">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <motion.span 
            className="text-hot-pink font-semibold tracking-widest uppercase text-sm mb-4 block"
          >
            Heartfelt Notes
          </motion.span>
          <h1 className="font-parisienne text-6xl sm:text-8xl gradient-text mb-6">
            Birthday Wishes
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-hot-pink to-deep-red mx-auto rounded-full mb-8" />
          <p className="font-lora text-xl text-gray-600 max-w-2xl mx-auto italic leading-relaxed">
            "A collection of heartfelt messages for the most special person in my life."
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {wishes.map((wish, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="glass-effect-premium p-10 rounded-[2.5rem] border border-white/60 shadow-xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-6 text-6xl opacity-10 group-hover:opacity-20 transition-all duration-500 scale-150 rotate-12">
                {wish.icon}
              </div>
              <div className="relative z-10">
                <h3 className="font-parisienne text-4xl text-deep-red mb-6">{wish.title}</h3>
                <p className="font-lora text-xl text-gray-700 leading-relaxed italic border-l-4 border-hot-pink/30 pl-6">
                  "{wish.text}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >
          <div className="glass-effect-premium p-12 sm:p-20 rounded-[4rem] border-2 border-white/60 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-hot-pink/5 via-transparent to-deep-red/5 -z-10" />
            
            <h2 className="font-parisienne text-5xl text-deep-red mb-8">A Personal Message 💌</h2>
            <div className="w-16 h-1 bg-hot-pink/20 mx-auto rounded-full mb-10" />
            
            <p className="font-lora text-2xl text-gray-800 leading-relaxed italic max-w-4xl mx-auto">
              "Every single day I feel blessed to have you in my life. You make everything better just by being you. 
              On your birthday, I want to remind you how much you are loved and appreciated. 
              Happy Birthday, my dear!"
            </p>
            
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="mt-12 text-6xl flex justify-center gap-4"
            >
              <span className="drop-shadow-lg">💝</span>
              <span className="drop-shadow-lg">💖</span>
              <span className="drop-shadow-lg">💗</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BirthdayWishes;
