import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Button from "./Button";

const Navbar = ({ appState, setAppState }) => {
  const [fontReady, setFontReady] = useState(false);

  useEffect(() => {
    if (document.fonts) {
      document.fonts
        .load('1em "Cookie"')
        .then(() => document.fonts.ready)
        .then(() => setFontReady(true))
        .catch(() => setFontReady(true));
    } else {
      setFontReady(true);
    }
  }, []);

  const tabs = [
    { name: "Home", href: "#" },
    { name: "Services", href: "#" },
    { name: "Education", href: "#" },
    { name: "Vision", href: "#" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-base-100/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="px-4 sm:px-6 lg:px-12">
        <style>{`
          @keyframes jumpIn {
            0% { opacity: 0; transform: translateY(15px) scale(0.9); }
            60% { opacity: 1; transform: translateY(-3px) scale(1.02); }
            100% { opacity: 1; transform: translateY(0) scale(1); }
          }
          .animate-jump-in {
            opacity: 0;
            animation: jumpIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          }
        `}</style>
        <div className="flex justify-between items-center h-20">
          <motion.div
            layoutId="brand-logo"
            className="shrink-0 flex items-center cursor-pointer relative"
            onLayoutAnimationComplete={() => {
              if (appState === "moving") {
                setAppState("complete");
              }
            }}
            transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
          >
            <span
              className="text-3xl font-normal tracking-tight text-gray-900 inline-block"
              style={{
                fontFamily: '"Cookie", cursive',
                visibility: fontReady ? "visible" : "hidden",
              }}
            >
              Dr. Saad Asghar
            </span>
          </motion.div>

          <div className="hidden md:flex items-center space-x-8">
            {appState === "complete" &&
              tabs.map((tab, index) => (
                <a
                  key={tab.name}
                  href={tab.href}
                  className="relative group text-gray-600 hover:text-gray-900 px-1 py-2 text-base font-medium transition-colors duration-200 animate-jump-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {tab.name}
                  <span className="absolute left-0 bottom-0 w-full h-0.75 bg-[#80ced7] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left rounded-full"></span>
                </a>
              ))}
            {appState === "complete" && (
              <Button
                href="#"
                className="animate-jump-in"
                style={{ animationDelay: `${tabs.length * 0.1}s` }}
              >
                Book an Appointment
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
