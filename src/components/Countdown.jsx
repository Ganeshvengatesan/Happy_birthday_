import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Countdown = ({ targetDate, onBirthdayClick }) => {
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        onBirthdayClick();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate, onBirthdayClick]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-center glass-effect p-8 sm:p-12 max-w-2xl mx-auto"
      >

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mb-8"
        >
          <p className="font-lora text-lg sm:text-xl text-gray-700 mb-6">
            Counting down to your special day...
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mb-8">
            {['days', 'hours', 'minutes', 'seconds'].map((unit, index) => (
              <motion.div
                key={unit}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.2 + index * 0.1, duration: 0.5 }}
                className="glass-effect p-4 sm:p-6"
              >
                <div className="text-2xl sm:text-4xl font-bold text-deep-red font-lora">
                  {timeLeft[unit] || 0}
                </div>
                <div className="text-sm sm:text-base text-gray-600 font-parisienne capitalize">
                  {unit}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.button
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          onClick={onBirthdayClick}
          className="bg-gradient-to-r from-romantic-pink to-light-coral hover:from-deep-red hover:to-romantic-gold text-white font-parisienne text-xl sm:text-2xl px-8 sm:px-12 py-3 sm:py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          🎉 Happy Birthday! 🎉
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Countdown;