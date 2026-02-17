import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import Confetti from 'react-confetti';
import { Heart, Stars, Cake, Gift, Rocket, Home } from 'lucide-react';
import { MENU_ITEMS } from '../constants/navigation';

const Finale = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = MENU_ITEMS;

  const isActive = (path) => location.pathname === path;

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <div className="min-h-screen px-4 pt-8 pb-20 relative overflow-hidden">
      <Confetti
        width={window.innerWidth}
        height={window.innerHeight}
        numberOfPieces={150}
        gravity={0.1}
        opacity={0.6}
      />
      
      <div className="max-w-4xl mx-auto relative z-10 pt-24">

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h1 className="font-parisienne text-6xl sm:text-8xl gradient-text mb-8">
            The Finale
          </h1>
          <div className="glass-effect-premium p-10 sm:p-16 rounded-[4rem] border border-white/40 shadow-2xl relative overflow-hidden">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-10 -left-10 text-hot-pink opacity-10"
            >
              <Heart className="w-32 h-32" />
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-10 -right-10 text-hot-pink opacity-10"
            >
              <Stars className="w-32 h-32" />
            </motion.div>
            
            <h2 className="font-parisienne text-4xl text-deep-red mb-8">Until Next Time...</h2>
            
            <p className="font-lora text-2xl text-gray-800 leading-relaxed italic mb-12">
              "This website is just a small token of my love for you. 
              I hope it brought a smile to your face today. 
              Always remember that you are special, you are loved, and you are extraordinary. 
              Happy Birthday!"
            </p>
            
            <div className="flex flex-wrap justify-center gap-10 mt-12">
             
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')}
            className="group flex items-center gap-3 mx-auto bg-gradient-to-r from-hot-pink to-deep-red text-white px-10 py-4 rounded-full font-bold text-xl shadow-xl hover:shadow-2xl transition-all"
            style={{ fontFamily: 'Lora, serif' }}
          >
            <Home className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
            Back to Home
          </motion.button>
          
          <p className="text-gray-500 mt-12 text-sm italic">
            Developed with ❤️ for a special someone
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Finale;
