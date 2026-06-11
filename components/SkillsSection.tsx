"use client";
import { 
  SiHtml5, SiCss, SiJavascript, SiTypescript, SiReact, 
  SiNextdotjs, SiTailwindcss, SiNodedotjs, SiFirebase, SiSupabase, 
  SiPython, SiMongodb, SiMysql, SiGooglecloud, SiCplusplus, 
  SiC, SiCanva, SiFigma, SiGit, SiGithub, SiVercel
} from "react-icons/si";
import { FaRobot, FaRocket, FaVideo, FaFileWord, FaFileExcel, FaFilePowerpoint, FaChartPie } from "react-icons/fa";

export default function SkillsSection() {
  
  // Categorized Skills Data
  const usingNow = [
    { name: "HTML5", icon: SiHtml5, color: "text-[#E34F26]" },
    // FIXED: Changed SiCss3 to SiCss
    { name: "CSS3", icon: SiCss, color: "text-[#1572B6]" }, 
    { name: "JavaScript", icon: SiJavascript, color: "text-[#F7DF1E]" },
    { name: "TypeScript", icon: SiTypescript, color: "text-[#3178C6]" },
    { name: "React", icon: SiReact, color: "text-[#61DAFB]" },
    { name: "Next.js", icon: SiNextdotjs, color: "text-black" },
    { name: "Tailwind", icon: SiTailwindcss, color: "text-[#06B6D4]" },
    { name: "Node.js", icon: SiNodedotjs, color: "text-[#339933]" },
    { name: "Git", icon: SiGit, color: "text-[#F05032]" },
    { name: "GitHub", icon: SiGithub, color: "text-black" },
    { name: "Figma", icon: SiFigma, color: "text-[#F24E1E]" },
    { name: "Vercel", icon: SiVercel, color: "text-black" },
  ];

  const learning = [
    { name: "Python", icon: SiPython, color: "text-[#3776AB]" },
    { name: "Data Science", icon: FaChartPie, color: "text-[#FF6F00]" },
    { name: "MongoDB", icon: SiMongodb, color: "text-[#47A248]" },
    { name: "MySQL", icon: SiMysql, color: "text-[#4479A1]" },
    { name: "Firebase", icon: SiFirebase, color: "text-[#FFCA28]" },
    { name: "Supabase", icon: SiSupabase, color: "text-[#3ECF8E]" },
    { name: "Google Cloud", icon: SiGooglecloud, color: "text-[#4285F4]" },
    { name: "AI Studio / Flow", icon: FaRobot, color: "text-[#0F9D58]" },
  ];

  const otherSkills = [
    { name: "C++", icon: SiCplusplus, color: "text-[#00599C]" },
    { name: "C", icon: SiC, color: "text-[#A8B9CC]" },
    { name: "Canva", icon: SiCanva, color: "text-[#00C4CC]" },
    { name: "Capcut", icon: FaVideo, color: "text-black" },
    { name: "Word", icon: FaFileWord, color: "text-[#2B579A]" },
    { name: "Excel", icon: FaFileExcel, color: "text-[#217346]" },
    { name: "PowerPoint", icon: FaFilePowerpoint, color: "text-[#B7472A]" },
    { name: "Antigravity", icon: FaRocket, color: "text-red-500" },
  ];

  return (
    <section id="skills" className="bg-[#e8e8e8] py-24 px-8 md:px-16 text-black relative z-50">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        
        {/* Header */}
        <div className="border-[3px] border-black px-12 py-5 mb-24">
          <h2 className="text-xl md:text-2xl font-black tracking-[0.4em] uppercase ml-2">
            Skills
          </h2>
        </div>

        {/* --- USING NOW --- */}
        <div className="w-full mb-20">
          <h3 className="text-sm md:text-base font-bold tracking-[0.2em] uppercase mb-12 text-center md:text-left">
            Using Now:
          </h3>
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-y-12 gap-x-8">
            {usingNow.map((skill, index) => (
              <div key={index} className="flex flex-col items-center justify-center group">
                <skill.icon className={`text-5xl md:text-6xl mb-4 transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-110 ${skill.color}`} />
                <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-gray-600 group-hover:text-black transition-colors text-center">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* --- LEARNING / EXPLORING --- */}
        <div className="w-full mb-20">
          <h3 className="text-sm md:text-base font-bold tracking-[0.2em] uppercase mb-12 text-center md:text-left">
            Learning / Exploring:
          </h3>
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-y-12 gap-x-8">
            {learning.map((skill, index) => (
              <div key={index} className="flex flex-col items-center justify-center group">
                <skill.icon className={`text-5xl md:text-6xl mb-4 transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-110 ${skill.color}`} />
                <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-gray-600 group-hover:text-black transition-colors text-center">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* --- OTHER SKILLS --- */}
        <div className="w-full">
          <h3 className="text-sm md:text-base font-bold tracking-[0.2em] uppercase mb-12 text-center md:text-left">
            Other Skills:
          </h3>
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-y-12 gap-x-8">
            {otherSkills.map((skill, index) => (
              <div key={index} className="flex flex-col items-center justify-center group">
                <skill.icon className={`text-5xl md:text-6xl mb-4 transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-110 ${skill.color}`} />
                <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-gray-600 group-hover:text-black transition-colors text-center">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}