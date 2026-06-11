"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { SiNextdotjs, SiTailwindcss, SiFirebase, SiFigma, SiReact, SiNodedotjs } from "react-icons/si";

export default function ProjectsSection() {
  
  // Your actual project data!
  const projects = [
    {
      title: "Vroomly",
      description: "A high-end car rental platform featuring interactive showrooms, car comparisons, and a robust admin command center.",
      image: "/vroomly-bg.jpg", // Add a placeholder image in public folder
      tech: [SiNextdotjs, SiTailwindcss, SiFirebase],
      link: "#"
    },
    {
      title: "Frequenzzzy",
      description: "Custom music streaming application integrating YouTube/Music APIs with granular audio controls and a sleek modern UI.",
      image: "/frequenzzzy-bg.jpg",
      tech: [SiNextdotjs, SiReact, SiNodedotjs],
      link: "#"
    },
    {
      title: "ZabDesk Redesign",
      description: "A complete UX/UI overhaul of the SZABIST student portal based on Nielsen's usability heuristics for a frictionless experience.",
      image: "/zabdesk-bg.png",
      tech: [SiFigma, SiNextdotjs, SiTailwindcss],
      link: "#"
    },
    {
      title: "VINTA",
      description: "E-commerce startup platform for a high-end bag brand, focused on 'sexy', minimalist aesthetics and high-performance load times.",
      image: "/vinta-bg.png",
      tech: [SiNextdotjs, SiTailwindcss, SiFigma],
      link: "#"
    },
    {
      title: "Khuda Hafiz",
      description: "A specialized digital platform streamlining funeral services and tech support, built from the ground up for maximum accessibility.",
      image: "/khuda-bg.png",
      tech: [SiReact, SiTailwindcss, SiFirebase],
      link: "#"
    }
  ];

  return (
    <section id="portfolio" className="relative bg-[#0a0a0a] py-32 px-8 md:px-16 text-white overflow-hidden border-t border-white/10">
      
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] bg-red-900/20 blur-[120px] rounded-full pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-20"
        >
          <div className="border-[3px] border-white px-10 py-4 inline-block mb-6">
            <h2 className="text-xl md:text-2xl font-black tracking-[0.4em] uppercase ml-2 text-white">
              Selected Works
            </h2>
          </div>
          <p className="text-gray-400 max-w-2xl text-sm md:text-base tracking-wide">
            A showcase of my recent full-stack applications, startup platforms, and UI/UX engineering. Hover to explore the tech stack.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col bg-white/[0.03] border border-white/10 overflow-hidden hover:bg-white/[0.05] transition-colors duration-500"
            >
              
              {/* Image Container with Hover Scale */}
              <div className="relative w-full h-[250px] overflow-hidden bg-black/50">
                {/* 
                  NOTE: You need to add images to your public folder matching these names! 
                  Until then, they will just show the dark background.
                */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent z-10 opacity-80 group-hover:opacity-40 transition-opacity duration-500"></div>
                <Image 
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover scale-105 group-hover:scale-110 transition-transform duration-700 ease-out grayscale-[50%] group-hover:grayscale-0"
                />
                
                {/* Floating Tech Stack Badges (Revealed on hover) */}
                <div className="absolute top-4 right-4 z-20 flex gap-2 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
                  {project.tech.map((Icon, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
                      <Icon size={14} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Content Area */}
              <div className="p-8 flex flex-col flex-grow relative z-20 -mt-8 bg-gradient-to-b from-transparent to-[#0a0a0a]">
                <h3 className="text-2xl font-black uppercase tracking-wider mb-3 text-white group-hover:text-red-500 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-grow">
                  {project.description}
                </p>
                
                <a 
                  href={project.link}
                  className="flex items-center text-xs font-bold tracking-[0.2em] text-white hover:text-red-500 transition-colors w-fit group-hover:translate-x-2 duration-300"
                >
                  VIEW PROJECT
                  <span className="w-8 h-[1px] bg-current ml-4"></span>
                </a>
              </div>
              
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}