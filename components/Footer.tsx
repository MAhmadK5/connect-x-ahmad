"use client";
import { FaEnvelope, FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#050505] border-t border-white/10 py-10 px-8 md:px-16 flex flex-col md:flex-row items-center justify-between z-50">
      
      {/* Left Side: Brand & Copyright */}
      <div className="flex flex-col items-center md:items-start mb-6 md:mb-0 text-center md:text-left">
        <span className="text-white text-lg font-black italic mb-1 tracking-widest">AK</span>
        <span className="text-gray-600 text-[10px] font-mono tracking-[0.2em] uppercase">
          © {new Date().getFullYear()} Ahmad Khalid. All rights reserved.
        </span>
      </div>

      {/* Right Side: Social Links */}
      <div className="flex gap-4">
        {[
          { icon: FaGithub, href: "#" },
          { icon: FaLinkedinIn, href: "#" },
          { icon: FaTwitter, href: "#" },
          { icon: FaEnvelope, href: "#contact" }
        ].map((item, i) => (
          <a 
            key={i} 
            href={item.href} 
            className="flex items-center justify-center w-10 h-10 rounded-md bg-[#111] border border-white/10 text-gray-400 hover:text-white hover:bg-red-600 hover:border-red-600 hover:-translate-y-1 transition-all duration-300 shadow-lg"
          >
            <item.icon size={16} />
          </a>
        ))}
      </div>

    </footer>
  );
}