import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Heart, Camera, Calendar, Clock, Music, Sun, Gift, Sparkles, Star } from 'lucide-react';
import { MENU_ITEMS } from '../constants/navigation';

const Memories = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const memories = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800',
      caption: 'The beginning of us 💝',
      description: 'That special moment when our souls first connected.'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&q=80&w=800',
      caption: 'Magical Sunsets 🌅',
      description: 'Watching the day end and our love grow stronger.'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&q=80&w=800',
      caption: 'Laughter stays forever 😊',
      description: 'The pure joy in your eyes is my favorite sight.'
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800',
      caption: 'Quiet moments ☕',
      description: 'Sometimes silence speaks louder than words when I am with you.'
    },
    {
      id: 5,
      url: 'https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&q=80&w=800',
      caption: 'Adventure awaits 🏔️',
      description: 'Exploring the world, one step at a time, together.'
    },
    {
      id: 6,
      url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800',
      caption: 'Our First Dance 💃',
      description: 'Lost in the rhythm of our own heartbeats.'
    },
    {
      id: 7,
      url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80&w=800',
      caption: 'Celebrations 🎉',
      description: 'Making every small victory a grand celebration.'
    },
    {
      id: 8,
      url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=800',
      caption: 'Pure Serenity 🌿',
      description: 'In your arms, I found my peace and my home.'
    },
  ];

  return (
    <div className="min-h-screen px-4 pt-28 pb-20">
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-hot-pink font-semibold tracking-widest uppercase text-sm mb-4 block"
          >
            Our Beautiful Journey
          </motion.span>
          <h2 className="font-parisienne text-5xl sm:text-7xl gradient-text mb-6">
            Cherished Memories
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-hot-pink to-deep-red mx-auto rounded-full mb-8" />
          <p className="font-lora text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto italic">
            "Every moment shared with you is a treasure I keep close to my heart, 
            preserved in the gallery of our love."
          </p>
        </motion.div>

        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {memories.map((memory, index) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group break-inside-avoid"
              onClick={() => setSelectedImage(memory)}
            >
              <div className="relative overflow-hidden rounded-3xl shadow-xl border border-white/40 cursor-pointer group-hover:shadow-hot-pink/20 transition-all duration-500">
                <img
                  src={memory.url}
                  alt={memory.caption}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-white text-lg font-parisienne mb-1">
                      {memory.caption}
                    </p>
                    <p className="text-white/80 text-xs font-lora line-clamp-2">
                      {memory.description}
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Section 2: Memory Gallery */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mt-24"
        >
          <div className="text-center mb-12">
            <h3 className="font-parisienne text-4xl text-deep-red mb-2">Precious Moments</h3>
            <p className="text-gray-500 font-lora">The milestones that define us</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Heart className="w-8 h-8" />, color: 'from-pink-400 to-rose-500', title: 'First Meeting', desc: 'The moment the stars aligned.' },
              { icon: <Star className="w-8 h-8" />, color: 'from-yellow-400 to-orange-500', title: 'First Date', desc: 'A night filled with magic and nerves.' },
              { icon: <Gift className="w-8 h-8" />, color: 'from-purple-400 to-indigo-500', title: 'First Gift', desc: 'A token of my growing affection.' },
              { icon: <Music className="w-8 h-8" />, color: 'from-blue-400 to-cyan-500', title: 'Our Song', desc: 'The melody that plays in my heart.' },
              { icon: <Sun className="w-8 h-8" />, color: 'from-orange-400 to-red-500', title: 'Adventures', desc: 'Every journey is better with you.' },
              { icon: <Sparkles className="w-8 h-8" />, color: 'from-pink-500 to-hot-pink', title: 'The Future', desc: 'Boundless love yet to be discovered.' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -10 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="glass-effect-premium p-8 rounded-[2.5rem] text-center border border-white/60 shadow-xl group cursor-default"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} text-white flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {item.icon}
                </div>
                <h3 className="font-parisienne text-2xl text-deep-red mb-3">{item.title}</h3>
                <p className="font-lora text-gray-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Section 3: Future Memories */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mt-24 mb-12"
        >
          <div className="relative overflow-hidden glass-effect-premium p-12 sm:p-20 rounded-[4rem] text-center border border-white/60 shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-hot-pink/5 to-transparent -z-10" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-20 -right-20 w-64 h-64 bg-hot-pink/10 blur-[80px] rounded-full"
            />
            
            <Heart className="w-16 h-16 text-hot-pink mx-auto mb-8 animate-pulse" />
            <p className="font-lora text-2xl sm:text-3xl text-gray-800 mb-10 leading-relaxed max-w-3xl mx-auto italic">
              "Every day is a new page, every moment a new memory. 
              I can't wait to fill the rest of our lives with beautiful stories."
            </p>
            <div className="flex justify-center gap-4">
              <Sparkles className="w-8 h-8 text-romantic-gold" />
              <Star className="w-8 h-8 text-romantic-gold" />
            </div>
          </div>
        </motion.section>

        {/* Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="bg-white/10 backdrop-blur-xl rounded-2xl overflow-hidden max-w-3xl w-full shadow-2xl border border-hot-pink/30"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative">
                  <img 
                    src={selectedImage.url} 
                    alt={selectedImage.caption} 
                    className="w-full h-auto max-h-[70vh] object-contain bg-black/40"
                  />
                  <button 
                    className="absolute top-4 right-4 bg-black/50 hover:bg-hot-pink/70 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                    onClick={() => setSelectedImage(null)}
                  >
                    ✕
                  </button>
                </div>
                <div className="p-6 bg-gradient-to-b from-black/40 to-transparent">
                  <h3 className="text-xl font-semibold text-white mb-2 font-lora">{selectedImage.caption}</h3>
                  <p className="text-gray-200">{selectedImage.description}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Memories;