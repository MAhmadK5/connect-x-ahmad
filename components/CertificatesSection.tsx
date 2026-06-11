"use client";
import { motion } from "framer-motion";
// Removed FaMeta from here
import { FaGoogle, FaAws, FaAward, FaExternalLinkAlt } from "react-icons/fa"; 
// Added SiMeta here
import { SiCoursera, SiMeta } from "react-icons/si"; 

export default function CertificatesSection() {
  
  // Placeholder Data: Swap these with your actual certificates
  const certificates = [
    {
      title: "DeepLearning.AI TensorFlow Developer",
      issuer: "Coursera / DeepLearning.AI",
      date: "Dec 2025",
      icon: SiCoursera,
      link: "#"
    },
    {
      title: "Google Data Analytics Professional",
      issuer: "Google",
      date: "Oct 2025",
      icon: FaGoogle,
      link: "#"
    },
    {
      title: "Meta Front-End Developer Professional",
      issuer: "Meta",
      date: "Aug 2025",
      icon: SiMeta, // Swapped to SiMeta
      link: "#"
    },
    {
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "Mar 2026",
      icon: FaAws,
      link: "#"
    }
  ];

  return (
    <section id="certificates" className="relative bg-[#0a0a0a] py-32 px-8 md:px-16 text-white overflow-hidden border-t border-white/5">
      
      {/* Background Accent */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-red-900/10 blur-[150px] rounded-full pointer-events-none -translate-y-1/2 z-0"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-end text-right mb-20"
        >
          <div className="border-[3px] border-white px-10 py-4 inline-block mb-6">
            <h2 className="text-xl md:text-2xl font-black tracking-[0.4em] uppercase mr-2 text-white">
              Certifications
            </h2>
          </div>
          <p className="text-gray-400 max-w-xl text-sm md:text-base tracking-wide">
            Official credentials and specialized training bridging the gap between Full-Stack Engineering and Artificial Intelligence.
          </p>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {certificates.map((cert, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-[#111111] border border-white/10 p-8 md:p-10 hover:bg-[#151515] hover:border-red-500/50 transition-all duration-500 flex flex-col md:flex-row items-start md:items-center gap-6"
            >
              
              {/* Icon Container */}
              <div className="w-16 h-16 shrink-0 rounded-full border border-white/10 bg-black flex items-center justify-center text-gray-400 group-hover:text-red-500 group-hover:border-red-500/30 transition-colors duration-500 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                <cert.icon size={28} />
              </div>

              {/* Text Content */}
              <div className="flex-grow">
                <h3 className="text-lg md:text-xl font-bold tracking-wider mb-2 text-white group-hover:text-red-500 transition-colors duration-300">
                  {cert.title}
                </h3>
                <div className="flex flex-wrap items-center gap-4 text-sm font-semibold tracking-widest text-gray-500 uppercase">
                  <span>{cert.issuer}</span>
                  <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                  <span>{cert.date}</span>
                </div>
              </div>

              {/* Verify Button (Slides in on hover) */}
              <a 
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                className="mt-6 md:mt-0 flex items-center justify-center w-12 h-12 rounded-full bg-white/5 border border-white/10 text-white opacity-50 hover:opacity-100 hover:bg-red-600 hover:border-red-600 md:-translate-x-4 md:opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500"
                title="Verify Credential"
              >
                <FaExternalLinkAlt size={14} />
              </a>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}