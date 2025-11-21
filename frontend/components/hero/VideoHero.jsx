"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const VideoHero = () => {
  const [currentScene, setCurrentScene] = useState(0);

  // Video scenes with Mixkit URLs (allows hotlinking)
  const scenes = [
    {
      id: 1,
      video: "/videos/scene1.mp4",
      title: "Welcome to Your Journey",
      subtitle: "Step into luxury",
    },
    {
      id: 2,
      video: "/videos/scene2.mp4",
      title: "Choose Your Dream Car",
      subtitle: "Premium selection awaits",
    },
    {
      id: 3,
      video: "/videos/scene3.mp4",
      title: "Drive Into Freedom",
      subtitle: "Your adventure begins",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentScene((prev) => (prev + 1) % scenes.length);
    }, 8000); // Change scene every 8 seconds

    return () => clearInterval(interval);
  }, [scenes.length]);

  return (
    <div className="relative w-full h-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScene}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            key={scenes[currentScene].video}
          >
            <source src={scenes[currentScene].video} type="video/mp4" />
          </video>

          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-black/60" />

          {/* Scene text overlay */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute bottom-20 left-1/2 -translate-x-1/2 text-center z-10 px-4"
          >
            <h3 className="text-white text-2xl md:text-4xl font-bold mb-2">
              {scenes[currentScene].title}
            </h3>
            <p className="text-white/90 text-lg md:text-xl">
              {scenes[currentScene].subtitle}
            </p>
          </motion.div>

          {/* Scene indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {scenes.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentScene(index)}
                className={`w-12 h-1 rounded-full transition-all duration-300 ${
                  index === currentScene
                    ? "bg-white w-16"
                    : "bg-white/50 hover:bg-white/70"
                }`}
                aria-label={`Go to scene ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default VideoHero;
