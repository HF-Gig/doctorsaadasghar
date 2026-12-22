import React, { useEffect } from "react";
import { motion } from "framer-motion";

const SplashScreen = ({ setAppState }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      setAppState("moving");
    }, 2200);

    return () => clearTimeout(timer);
  }, [setAppState]);

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-base-200">
      <style>{`
        @keyframes writeReveal {
          0% { clip-path: inset(0 100% 0 0); }
          100% { clip-path: inset(0 0 0 0); }
        }
        .animate-write {
          animation: writeReveal 1.8s ease-out forwards;
        }
      `}</style>

      <motion.div
        layoutId="brand-logo"
        className="flex items-center cursor-pointer"
      >
        <span
          className="text-6xl md:text-7xl font-normal tracking-tight text-gray-900 animate-write inline-block"
          style={{ fontFamily: '"Cookie", cursive' }}
        >
          Dr. Saad Asghar
        </span>
      </motion.div>
    </div>
  );
};

export default SplashScreen;
