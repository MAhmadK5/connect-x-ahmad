"use client";
import { motion } from "framer-motion";
import { FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa";

export default function ContactSection() {
  return (
    <section id="contact" className="relative bg-[#0a0a0a] py-32 px-8 md:px-16 text-white overflow-hidden border-t border-white/5">
      
      {/* Background Flare */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-red-900/10 blur-[150px] rounded-full pointer-events-none translate-x-1/3 translate-y-1/3 z-0"></div>

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row gap-16 md:gap-24">

        {/* =========================================
            LEFT SIDE: COMM LINKS
            ========================================= */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-5/12 flex flex-col"
        >
          {/* Header */}
          <div className="border-[3px] border-white px-10 py-4 inline-block mb-8 w-fit">
            <h2 className="text-xl md:text-2xl font-black tracking-[0.4em] uppercase text-white">
              Initiate
            </h2>
          </div>

          <h3 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-6 leading-none">
            Let's Build <br /> <span className="text-red-500">Something.</span>
          </h3>

          <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-12">
            Whether you're looking to build a high-end web application, integrate AI into your startup, or just want to connect, my inbox is always open.
          </p>

          {/* Contact Details */}
          <div className="flex flex-col gap-6 mb-12">
            <div className="flex items-center gap-6 text-gray-300 group">
              <div className="w-14 h-14 bg-[#111] border border-white/10 flex items-center justify-center text-gray-500 group-hover:text-red-500 group-hover:border-red-500/50 transition-all duration-300">
                <FaEnvelope size={20} />
              </div>
              <span className="font-mono text-sm tracking-wider group-hover:text-white transition-colors">
                connectahmadkhalid@gmail.com
              </span>
            </div>
            
            <div className="flex items-center gap-6 text-gray-300 group">
              <div className="w-14 h-14 bg-[#111] border border-white/10 flex items-center justify-center text-gray-500 group-hover:text-red-500 group-hover:border-red-500/50 transition-all duration-300">
                <FaMapMarkerAlt size={20} />
              </div>
              <span className="font-mono text-sm tracking-wider uppercase group-hover:text-white transition-colors">
                Islamabad, Pakistan
              </span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            {[FaGithub, FaLinkedinIn, FaTwitter].map((Icon, i) => (
              <a 
                key={i} 
                href="#" 
                className="w-14 h-14 bg-[#111] border border-white/10 flex items-center justify-center text-white hover:bg-red-600 hover:border-red-600 hover:-translate-y-1 transition-all duration-300"
              >
                <Icon size={22} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* =========================================
            RIGHT SIDE: COMMAND CENTER FORM
            ========================================= */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full md:w-7/12"
        >
          <form className="flex flex-col gap-6 bg-[#111] border border-white/10 p-8 md:p-12 shadow-2xl relative">
            
            {/* Corner Accents (Cyberpunk vibe) */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-red-500"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-red-500"></div>

            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex flex-col gap-3 w-full">
                <label className="text-[10px] font-black tracking-[0.3em] text-gray-500 uppercase">Name</label>
                <input 
                  type="text" 
                  className="w-full bg-black/50 border border-white/10 px-4 py-4 text-white focus:outline-none focus:border-red-500 focus:bg-black transition-all font-mono text-sm placeholder:text-gray-700" 
                  placeholder="ENTER IDENTIFIER" 
                />
              </div>
              <div className="flex flex-col gap-3 w-full">
                <label className="text-[10px] font-black tracking-[0.3em] text-gray-500 uppercase">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-black/50 border border-white/10 px-4 py-4 text-white focus:outline-none focus:border-red-500 focus:bg-black transition-all font-mono text-sm placeholder:text-gray-700" 
                  placeholder="ENTER COMMS LINK" 
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 w-full mt-2">
              <label className="text-[10px] font-black tracking-[0.3em] text-gray-500 uppercase">Message</label>
              <textarea 
                rows={5} 
                className="w-full bg-black/50 border border-white/10 px-4 py-4 text-white focus:outline-none focus:border-red-500 focus:bg-black transition-all font-mono text-sm resize-none placeholder:text-gray-700" 
                placeholder="TRANSMIT DATA..."
              ></textarea>
            </div>

            <button 
              type="button" 
              className="mt-6 flex items-center justify-center gap-4 w-full bg-white text-black font-black text-sm tracking-[0.3em] uppercase py-5 hover:bg-red-600 hover:text-white transition-all duration-300 shadow-[6px_6px_0px_rgba(255,0,0,0.3)] hover:shadow-none translate-x-0 hover:translate-x-[6px] hover:translate-y-[6px]"
            >
              Transmit <FaPaperPlane />
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}