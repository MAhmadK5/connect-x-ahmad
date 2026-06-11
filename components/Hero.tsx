"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaAt, FaGithub, FaLinkedinIn, FaFileDownload } from "react-icons/fa";

export default function Hero() {
  const impactTime = 0.5;

  return (
    <div className="relative w-full h-full">
      
     {/* =========================================
         📱 MOBILE VIEW (Glassmorphism & Stacked)
         ========================================= */}
      <div className="block md:hidden relative w-full h-full bg-black overflow-hidden">
        
        {/* FIX 1: Increased width to 200% and lowered it so the image scales UP massively */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[200%] h-[85vh] z-10">
          <Image
            src="/portrait4.png" 
            alt="Muhammad Ahmad Khalid"
            fill
            sizes="(max-width: 768px) 200vw, 50vw" 
            className="object-contain object-bottom drop-shadow-[0_0_30px_rgba(255,255,255,0.15)]"
            priority
          />
        </div>

        {/* FIX 2: Removed fixed height (h-[45%]), added h-auto, pt-12, and pb-6 to tightly hug the text */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
          className="absolute bottom-0 w-full h-auto bg-[#ffffff15] backdrop-blur-md z-20 flex items-end justify-between p-6 pt-12 pb-6 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]"
          style={{ clipPath: 'polygon(0 15%, 100% 0, 100% 100%, 0 100%)' }}
        >
          {/* Text Content */}
          <div className="mb-0 flex flex-col justify-end w-[75%]">
            <h2 className="text-white text-sm font-medium mb-0.5">Hi, I am</h2>
            
            {/* FIX 3: Adjusted font size and forced a line break for the long name */}
            <h1 className="text-2xl font-black text-white mb-2 leading-none tracking-tight uppercase">
              Muhammad <br/> Ahmad Khalid
            </h1>
            
            <p className="text-gray-300 text-[9px] sm:text-[10px] font-bold tracking-widest uppercase mb-1 leading-relaxed">
              BSCS Student • Full Stack Developer <br/> Data Scientist To Be • Vibe Coder
            </p>
            <p className="text-red-400 text-[8px] sm:text-[9px] font-mono tracking-widest uppercase italic mt-1">
              Taking vibe coding to a very next level.
            </p>
          </div>

          {/* Vertical Social Icons & Resume Button */}
          <div className="flex flex-col items-center gap-3 mb-0">
            {/* Mobile Resume Button */}
            <a 
              href="/resume.pdf" 
              target="_blank"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-white text-black hover:bg-red-600 hover:text-white transition-colors shadow-lg"
              title="Download Resume"
            >
              <FaFileDownload size={16} />
            </a>

            {/* Socials */}
            {[FaAt, FaGithub, FaLinkedinIn].map((Icon, i) => (
              <a 
                key={i} 
                href="#" 
                className="flex items-center justify-center w-8 h-8 rounded-full border border-white/50 text-white hover:bg-white hover:text-black transition-colors"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>


      {/* =========================================
          💻 DESKTOP VIEW (Tekken Collision)
          ========================================= */}
      <div className="hidden md:block relative w-full h-full">
        {/* THE IMPACT FLASH */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }} 
          transition={{ delay: impactTime, duration: 0.8, times: [0, 0.1, 0.3, 1], ease: "easeOut" }}
          className="absolute inset-0 bg-white z-[100] pointer-events-none mix-blend-overlay"
        />

        {/* THE LIGHTNING SPARK */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.4, 1, 0.8, 0.2, 0] }} 
          transition={{ delay: impactTime, duration: 1.2, times: [0, 0.05, 0.15, 0.3, 0.6, 0.8, 1] }}
          className="absolute inset-0 bg-white z-[60] pointer-events-none shadow-[0_0_50px_rgba(255,255,255,1)]"
          style={{ clipPath: 'polygon(54% 0, 56% 0, 46% 100%, 44% 100%)' }}
        />

        {/* THE MAIN WRAPPER */}
        <motion.div 
          animate={{ x: [0, -25, 25, -15, 15, -5, 5, 0], y: [0, 15, -15, 8, -8, 0] }}
          transition={{ delay: impactTime, duration: 0.7 }}
          className="relative w-full h-full"
        >
          {/* LEFT PANEL: WHITE */}
          <motion.div 
            initial={{ x: "-100vw" }}
            animate={{ x: 0 }}
            transition={{ duration: impactTime, ease: "easeIn" }}
            className="absolute inset-0 bg-[#e3e3e3] z-10 flex flex-col justify-center"
            style={{ clipPath: 'polygon(0 0, 55% 0, 45% 100%, 0 100%)' }}
          >
            <div className="absolute left-0 top-0 bottom-0 w-[45%] p-16 flex flex-col justify-center">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: impactTime + 0.4 }}>
                
                <h1 className="text-7xl lg:text-8xl font-black text-black uppercase mb-4 leading-none tracking-tighter">
                Muhammad <br />  AHMAD <br/> KHALID
                </h1>
                
                <div className="mb-10">
                  <p className="text-black font-black text-xs lg:text-sm uppercase tracking-[0.15em] mb-3 leading-loose border-l-4 border-red-600 pl-4">
                    BSCS Student • Data Scientist To Be <br/> Full Stack Web Developer • Vibe Coder
                  </p>
                  <p className="text-gray-500 font-mono text-[10px] lg:text-xs tracking-[0.3em] uppercase pl-4">
                    Taking vibe coding to a very next level.
                  </p>
                </div>

                {/* Desktop Resume Button */}
                <a 
                  href="/resume.pdf" 
                  target="_blank"
                  className="ml-4 flex items-center justify-center gap-3 border-[3px] border-black text-black font-black uppercase tracking-[0.2em] px-8 py-4 hover:bg-red-600 hover:text-white hover:border-red-600 transition-all duration-300 w-max shadow-[6px_6px_0px_rgba(0,0,0,0.3)] hover:shadow-none hover:translate-x-[6px] hover:translate-y-[6px]"
                >
                  <FaFileDownload size={18} />
                  Access Resume
                </a>

              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT PANEL: BLACK */}
          <motion.div 
            initial={{ x: "100vw" }}
            animate={{ x: 0 }}
            transition={{ duration: impactTime, ease: "easeIn" }}
            className="absolute inset-0 bg-black z-20"
            style={{ clipPath: 'polygon(55% 0, 100% 0, 100% 100%, 45% 100%)' }}
          >
            <div className="absolute bottom-0 right-0 w-[50%] h-[95vh] z-10">
              <motion.div
                initial={{ scale: 1.15 }}
                animate={{ scale: 1 }}
                transition={{ delay: impactTime, duration: 1.5, ease: "easeOut" }}
                className="relative w-full h-full"
              >
                <Image
                  src="/portrait4.png" 
                  alt="Muhammad Ahmad Khalid"
                  fill
                  className="object-contain object-bottom drop-shadow-[0_0_30px_rgba(255,255,255,0.15)]"
                  priority
                />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

    </div>
  );
}