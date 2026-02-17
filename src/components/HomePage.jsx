import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import Confetti from 'react-confetti';
import { MENU_ITEMS } from '../constants/navigation';
import { 
  Heart, 
  Sparkles, 
  Cake,
  Quote,
  MessageCircleHeart,
  CalendarDays,
  PartyPopper,
  Gift
} from 'lucide-react';

const HomePage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = MENU_ITEMS;

  const isActive = (path) => location.pathname === path;

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-[#FFF5F7] via-[#FFE4E8] to-[#FFD1DC]">
      <div className="max-w-6xl mx-auto px-4 pt-32 pb-20">

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-center mb-24 relative"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-hot-pink/5 blur-[120px] rounded-full -z-10"
          />
          
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-hot-pink font-semibold tracking-[0.3em] uppercase text-sm mb-6 block"
          >
            A Message of Love
          </motion.span>
          
          <h1 className="text-7xl sm:text-9xl font-parisienne gradient-text mb-6 pb-2 leading-tight">
            Happy Birthday!
          </h1>
          <p className="text-xl sm:text-3xl font-lora text-gray-600 italic font-medium max-w-2xl mx-auto leading-relaxed">
            "To the woman who makes my heart skip a beat every single day."
          </p>
        </motion.div>

        {/* Love Quotes Section */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mb-32 relative"
        >
          {/* Decorative background elements */}
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-hot-pink/5 rounded-full blur-[100px] animate-pulse-soft" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-romantic-gold/5 rounded-full blur-[120px] animate-pulse-soft" />
          
          <div className="text-center mb-16 relative">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 backdrop-blur-sm border border-hot-pink/20 text-hot-pink text-xs font-bold tracking-[0.2em] uppercase mb-6 shadow-sm"
            >
              <Sparkles className="w-3 h-3" />
              <span>Soulmate</span>
              <Sparkles className="w-3 h-3" />
            </motion.div>
            
            <h2 className="text-5xl sm:text-7xl text-deep-red font-parisienne mb-6 leading-tight">
              You Mean Everything
            </h2>
            <div className="relative w-32 h-1.5 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-hot-pink to-transparent rounded-full" />
              <motion.div 
                animate={{ x: [-20, 20, -20] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-hot-pink rounded-full shadow-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              { 
                text: 'Your love is the lighthouse in my darkest nights.', 
                icon: '🌟',
                color: 'from-hot-pink/10 to-transparent'
              },
              { 
                text: 'Every day with you is a gift I never knew I deserved.', 
                icon: '🎁',
                color: 'from-romantic-gold/10 to-transparent'
              },
              { 
                text: 'You are the reason my world is so beautiful.', 
                icon: '🌸',
                color: 'from-rose-gold/10 to-transparent'
              },
              { 
                text: "In your smile, I see my favorite beginning and end.", 
                icon: '✨',
                color: 'from-deep-red/10 to-transparent'
              },
            ].map((quote, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15, duration: 0.8 }}
                viewport={{ once: true }}
                whileHover={{ y: -12, transition: { duration: 0.4, ease: "easeOut" } }}
                className="glass-effect-premium p-12 rounded-[3.5rem] text-center shadow-2xl border border-white/60 group relative overflow-hidden flex flex-col items-center justify-center min-h-[320px]"
              >
                {/* Background Decor */}
                <div className={`absolute top-0 left-0 w-full h-full bg-gradient-to-br ${quote.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
                <Quote className="absolute -top-6 -right-6 w-32 h-32 text-hot-pink/5 group-hover:text-hot-pink/10 group-hover:scale-110 transition-all duration-700 blur-[1px]" />
                
                <div className="relative z-10 w-full">
                  <motion.div 
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                    className="text-5xl mb-8 filter drop-shadow-md"
                  >
                    {quote.icon}
                  </motion.div>
                  
                  <p className="text-2xl sm:text-2xl text-gray-800 italic font-medium leading-[1.7] font-lora relative px-4">
                    <span className="text-hot-pink/40 text-4xl font-serif absolute -top-4 -left-2">"</span>
                    {quote.text}
                    <span className="text-hot-pink/40 text-4xl font-serif absolute -bottom-8 -right-2">"</span>
                  </p>

                  <div className="mt-12 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <div className="h-[1px] w-8 bg-hot-pink/30" />
                    <Heart className="w-5 h-5 text-hot-pink fill-hot-pink/20 animate-pulse" />
                    <div className="h-[1px] w-8 bg-hot-pink/30" />
                  </div>
                </div>

                {/* Shimmer overlay */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Quick Navigation Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {menuItems
            .filter((item) => item.id !== 'home')
            .map((item, index) => (
              <motion.button
                key={item.id}
                onClick={() => navigate(item.path)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="glass-effect-premium p-8 rounded-[2.5rem] border border-white/60 shadow-xl group text-center"
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-white to-pink-50 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-hot-pink group-hover:to-deep-red group-hover:text-white transition-all duration-500">
                  <div className="group-hover:text-white text-hot-pink">
                    {item.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-parisienne text-deep-red mb-3">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-500 font-lora leading-relaxed">
                  {item.description}
                </p>
              </motion.button>
            ))}
        </div>

        {/* Special Message Section */}
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden glass-effect-premium p-12 sm:p-24 rounded-[4rem] text-center border border-white/60 shadow-2xl"
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-hot-pink/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-deep-red/10 rounded-full blur-3xl" />
          
          <MessageCircleHeart className="w-16 h-16 text-hot-pink/40 mx-auto mb-8 animate-pulse" />
          <h2 className="text-4xl sm:text-6xl text-deep-red font-parisienne mb-10">
            A Lifetime of Love
          </h2>
          <p className="text-2xl sm:text-3xl text-gray-700 leading-relaxed max-w-4xl mx-auto italic font-medium font-lora">
            "Words could never fully capture the beauty of your soul or the depth of my love for you. 
            On this day, I just want you to know that you are my universe."
          </p>
          
          <div className="mt-12 flex justify-center gap-6">
            <Heart className="w-8 h-8 text-hot-pink fill-current" />
            <Sparkles className="w-8 h-8 text-romantic-gold" />
            <Heart className="w-8 h-8 text-hot-pink fill-current" />
          </div>
        </motion.section>

      </div>
    </div>
  );
};

export default HomePage;