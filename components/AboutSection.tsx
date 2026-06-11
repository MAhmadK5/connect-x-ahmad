"use client";
import { motion } from "framer-motion";
import { FaPenNib, FaCode, FaRobot } from "react-icons/fa";

export default function AboutSection() {
  return (
    <div className="w-full relative z-50">
      
      {/* =========================================
          DARK BANNER SECTION (Featured Project)
          ========================================= */}
      <section className="relative bg-[#151515] text-white py-24 px-8 md:px-16 overflow-hidden border-t border-gray-800">
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:w-[60%]">
          <h2 className="text-xl md:text-2xl font-bold tracking-[0.3em] uppercase mb-6 text-gray-100">
            Latest Project
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-10 pr-4 md:pr-0">
            Recently architected CARTIO, a high-end e-commerce platform featuring interactive shop and checkout system with admin command centers. Built with modern web frameworks to deliver a seamless, premium user experience.
          </p>
          
          {/* Custom Button styling to match design: | READ MORE | */}
          <div className="flex items-center text-xs font-bold tracking-[0.2em] text-gray-300 hover:text-white transition-colors cursor-pointer w-fit">
            <span className="w-[2px] h-4 bg-gray-500 mr-4"></span>
            READ MORE
            <span className="w-[2px] h-4 bg-gray-500 ml-4"></span>
          </div>
        </div>

        {/* Massive Watermark text on the right side */}
        <div className="absolute -right-[5%] top-1/2 -translate-y-1/2 text-[15rem] md:text-[25rem] font-black text-[#1f1f1f] leading-none pointer-events-none transform -rotate-12 select-none">
          VK
        </div>
      </section>

      {/* =========================================
          LIGHT SECTION (About Me & Services)
          ========================================= */}
      <section id="about" className="bg-[#e8e8e8] py-24 md:py-32 px-8 md:px-16 text-black relative">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
          
          {/* Thick Bordered Header */}
          <div className="border-[3px] border-black px-10 py-5 mb-12">
            <h2 className="text-2xl md:text-3xl font-black tracking-[0.4em] uppercase ml-2">
              About Me
            </h2>
          </div>
          
          <p className="text-gray-600 text-sm md:text-base mb-12 max-w-3xl leading-relaxed">
            I am a BS CS student at SZABIST Islamabad with a deep passion for full-stack development. I focus on merging artificial intelligence with sleek, modern web designs to create digital experiences that are not just functional, but visually striking and highly interactive.
          </p>

          {/* Explore Button */}
          <div className="flex items-center text-xs font-bold tracking-[0.2em] mb-16 hover:text-red-600 cursor-pointer transition-colors">
            <span className="w-[2px] h-4 bg-black mr-4"></span>
            EXPLORE
            <span className="w-[2px] h-4 bg-black ml-4"></span>
          </div>

          {/* Decorative Separator */}
          <div className="flex items-center gap-3 mb-20">
            <span className="w-16 h-[2px] bg-black"></span>
            <span className="font-mono text-xl font-black tracking-widest">\\//</span>
            <span className="w-16 h-[2px] bg-black"></span>
          </div>

          {/* Services Layout (2 on top, 1 centered below) */}
          <div className="flex flex-wrap justify-center gap-y-16 gap-x-8 md:gap-x-20 w-full max-w-4xl">
            
            {/* Design */}
            <div className="relative w-full md:w-[40%] text-left pl-6">
              <FaPenNib className="absolute -top-4 -left-2 text-6xl text-gray-300 opacity-50 z-0" />
              <div className="relative z-10">
                <h3 className="font-bold tracking-[0.2em] uppercase mb-4 text-black">Design</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Crafting high-end UI/UX aesthetics with a focus on glassmorphism, clean typography, and interactive modern layouts using tools like Figma.
                </p>
              </div>
            </div>

            {/* Development */}
            <div className="relative w-full md:w-[40%] text-left pl-6">
              <FaCode className="absolute -top-4 -left-2 text-6xl text-gray-300 opacity-50 z-0" />
              <div className="relative z-10">
                <h3 className="font-bold tracking-[0.2em] uppercase mb-4 text-black">Development</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Architecting scalable, responsive web applications utilizing robust frameworks like Next.js, React, and Tailwind CSS.
                </p>
              </div>
            </div>

            {/* AI Integration */}
            <div className="relative w-full md:w-[40%] text-left pl-6 mt-0 md:mt-8">
              <FaRobot className="absolute -top-4 -left-2 text-6xl text-gray-300 opacity-50 z-0" />
              <div className="relative z-10">
                <h3 className="font-bold tracking-[0.2em] uppercase mb-4 text-black">AI Integration</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Leveraging my academic background to integrate smart solutions, automation, and intelligent models into web platforms.
                </p>
              </div>
            </div>

          </div>

          {/* Bottom Decorative Separator */}
          <div className="flex items-center gap-3 mt-24">
            <span className="w-16 h-[2px] bg-black"></span>
            <span className="font-mono text-xl font-black tracking-widest">\\//</span>
            <span className="w-16 h-[2px] bg-black"></span>
          </div>

        </div>
      </section>
    </div>
  );
}