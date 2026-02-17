import React, { useState, useEffect, lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Confetti from "react-confetti";

// Lazy Loaded Components
const FloatingHearts = lazy(() => import("./components/FloatingHearts"));
const Countdown = lazy(() => import("./components/Countdown"));
const HomePage = lazy(() => import("./components/HomePage"));
const Memories = lazy(() => import("./components/Memories"));
const Surprise = lazy(() => import("./components/Surprise"));
const Journey = lazy(() => import("./components/Journey"));
const Finale = lazy(() => import("./components/Finale"));
const StickyNavbar = lazy(() => import("./components/StickyNavbar"));
const ScrollToTop = lazy(() => import("./components/ScrollToTop"));

/* ---------------- ROUTES WRAPPER ---------------- */
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/memories" element={<Memories />} />
        <Route path="/surprise" element={<Surprise />} />
        <Route path="/journey" element={<Journey />} />
        <Route path="/finale" element={<Finale />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

/* ---------------- MAIN APP ---------------- */
const App = () => {
  const [showWebsite, setShowWebsite] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // 🎂 Birthday Date (IST)
  const targetDate = new Date("2025-09-22T00:00:00+05:30").getTime();

  /* ---- Countdown Timer ---- */
  useEffect(() => {
    if (showWebsite) return;

    const timer = setInterval(() => {
      const now = Date.now();
      if (now >= targetDate) {
        setShowWebsite(true);
        setShowConfetti(true);
        clearInterval(timer);

        setTimeout(() => setShowConfetti(false), 5000);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [showWebsite, targetDate]);

  /* ---- Music Handler ---- */
  useEffect(() => {
    const audio = document.getElementById("background-music");
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  const handleBirthdayClick = () => {
    setShowWebsite(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 5000);
  };

  return (
    <Router>
      <div className="relative min-h-screen overflow-x-hidden">

        {/* 🎵 Background Music */}
        <audio
          id="background-music"
          loop
          src="https://cdn.pixabay.com/audio/2022/05/27/audio_1808f30304.mp3"
        />

        {/* 🎵 Music Button */}
        <button
          className="music-button"
          onClick={() => setIsPlaying(prev => !prev)}
          title={isPlaying ? "Mute Music" : "Play Music"}
        >
          {isPlaying ? "🔊" : "🔇"}
        </button>

        {/* 🎉 Confetti */}
        {showConfetti && (
          <Confetti
            width={window.innerWidth}
            height={window.innerHeight}
            numberOfPieces={200}
            gravity={0.3}
          />
        )}

        {/* 💖 Floating Hearts (Lazy Loaded AFTER site opens) */}
        {showWebsite && (
          <Suspense fallback={null}>
            <FloatingHearts />
          </Suspense>
        )}

        {/* ⏳ Countdown OR Website */}
        <AnimatePresence mode="wait">
          {!showWebsite ? (
            <Suspense fallback={<div className="text-center mt-20">Loading...</div>}>
              <Countdown
                targetDate={targetDate}
                onBirthdayClick={handleBirthdayClick}
              />
            </Suspense>
          ) : (
            <motion.div
              key="website"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <Suspense fallback={<div className="text-center mt-20">Loading...</div>}>
                <StickyNavbar />
                <ScrollToTop />
                <AnimatedRoutes />
              </Suspense>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Router>
  );
};

export default App;