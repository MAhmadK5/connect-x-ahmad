"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const impactTime = 0.5;

  // Detect scroll to add a glassy background when scrolling down
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Certificates", href: "#certificates" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <>
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: impactTime + 0.4, duration: 0.5 }}
        className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
          scrolled ? "bg-black/70 backdrop-blur-xl border-b border-white/10 py-4" : "bg-transparent py-6"
        } px-6 md:px-16 flex justify-between items-center`}
      >
        {/* LOGO CONTAINER */}
        <a href="#" className="relative flex items-center gap-3 group z-[110]">
          {/* 
            Image Logo Slot
            Drop your logo file into the public folder and name it 'logo.png' (or change the src below)
          */}
          <div className="relative w-10 h-10 md:w-12 md:h-12 overflow-hidden rounded-md border border-white/20 group-hover:border-red-500 transition-colors duration-300 shadow-[0_0_15px_rgba(255,255,255,0.1)] group-hover:shadow-[0_0_20px_rgba(255,0,0,0.4)]">
            <Image 
              src="/logo1.jpg" // MAKE SURE THIS FILE EXISTS IN YOUR PUBLIC FOLDER!
              alt="MAK Logo"
              fill
              className="object-cover"
              // Fallback text if image fails to load
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            {/* Text Fallback if no image */}
            <div className="absolute inset-0 flex items-center justify-center bg-black text-white font-black italic text-xl">
              AR
            </div>
          </div>
          
          {/* Brand Name Text */}
          <div className="hidden sm:flex flex-col justify-center">
            <span className="text-white font-black tracking-widest text-sm uppercase leading-none group-hover:text-red-500 transition-colors">
              AHMAD KHALID
            </span>
            <span className="text-gray-500 font-mono text-[9px] tracking-[0.3em] uppercase mt-1">
              Web dev
            </span>
          </div>
        </a>
        
        {/* DESKTOP NAVIGATION */}
        <nav className="hidden md:flex gap-10">
          {navLinks.map((link, i) => (
            <a 
              key={i}
              href={link.href} 
              className="relative text-white font-bold tracking-[0.2em] text-xs uppercase group py-2"
            >
              <span className="relative z-10 group-hover:text-white transition-colors text-gray-300">
                {link.name}
              </span>
              {/* Sleek Underline Hover Effect */}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-red-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* MOBILE HAMBURGER BUTTON */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white z-[110] p-2 hover:text-red-500 transition-colors"
        >
          {isOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
        </button>
      </motion.header>

      {/* =========================================
          📱 FULL SCREEN MOBILE MENU (Animated)
          ========================================= */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-[105] bg-[#050505]/95 backdrop-blur-2xl flex flex-col items-center justify-center border-b border-white/10"
          >
            <nav className="flex flex-col gap-8 items-center text-center">
              {navLinks.map((link, i) => (
                <motion.a
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-white text-3xl font-black uppercase tracking-[0.2em] hover:text-red-500 transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
            </nav>
            
            {/* Mobile Menu Footer Branding */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute bottom-12 flex flex-col items-center"
            >
              <span className="text-gray-500 text-[10px] font-mono tracking-[0.3em] uppercase">
                Taking vibe coding to a very next level
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}