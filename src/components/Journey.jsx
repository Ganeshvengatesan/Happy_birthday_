import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Zap, Smartphone, Sun, Heart, Rocket, Map, Sparkles } from 'lucide-react';
import { MENU_ITEMS } from '../constants/navigation';

const Journey = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = MENU_ITEMS;

  const isActive = (path) => location.pathname === path;

  const handleNavigation = (path) => {
    navigate(path);
  };

  const steps = [
    { year: '2023', title: 'The First Spark', desc: 'When we first started talking and everything felt new and exciting.', icon: <Zap className="w-8 h-8" /> },
    { year: '2023', title: 'Getting Closer', desc: 'Sharing secrets and spending hours on the phone together.', icon: <Smartphone className="w-8 h-8" /> },
    { year: '2024', title: 'Beautiful Moments', desc: 'Creating memories that we will cherish for a lifetime.', icon: <Sun className="w-8 h-8" /> },
    { year: '2024', title: 'Deep Connection', desc: 'Realizing how much we mean to each other.', icon: <Heart className="w-8 h-8" /> },
    { year: '2025', title: 'Continuing together', desc: 'Ready for all the adventures that the future holds!', icon: <Rocket className="w-8 h-8" /> }
  ];

  return (
    <div className="min-h-screen px-4 pt-8 pb-20">
      <div className="max-w-4xl mx-auto pt-24">

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="font-parisienne text-5xl sm:text-7xl gradient-text mb-6">
            Our Journey
          </h1>
          <p className="font-lora text-xl text-gray-700 max-w-2xl mx-auto">
            A celebration of the path we've walked together.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-hot-pink via-romantic-pink to-transparent hidden md:block"></div>

          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="w-full md:w-1/2 p-4">
                  <div className="glass-effect-premium p-8 rounded-[2rem] border border-white/40 shadow-xl hover:shadow-2xl transition-all duration-300">
                    <div className="flex items-center mb-6">
                      <div className="p-3 bg-white/60 rounded-2xl text-hot-pink mr-4 shadow-sm">
                        {step.icon}
                      </div>
                      <div>
                        <span className="text-hot-pink/60 font-bold text-xs uppercase tracking-[0.2em]">{step.year}</span>
                        <h3 className="font-parisienne text-3xl text-deep-red">{step.title}</h3>
                      </div>
                    </div>
                    <p className="font-lora text-lg text-gray-700 leading-relaxed italic">
                      "{step.desc}"
                    </p>
                  </div>
                </div>
                <div className="md:w-0 relative flex items-center justify-center">
                  <div className="w-8 h-8 bg-hot-pink rounded-full border-4 border-white shadow-lg z-10 hidden md:block"></div>
                </div>
                <div className="w-full md:w-1/2 p-4"></div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-20 text-center"
        >
          <p className="font-parisienne text-4xl text-deep-red italic">
            "And the best is yet to come..."
          </p>
          <div className="flex justify-center gap-6 text-hot-pink/30 mt-8">
            <Sparkles className="w-10 h-10" />
            <Map className="w-10 h-10" />
            <Sparkles className="w-10 h-10" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Journey;
