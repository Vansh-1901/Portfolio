import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import { Mail, Phone, MapPin, GraduationCap, Code, Server, Wrench, FileText, Award, Briefcase } from "lucide-react";

export default function Home() {
  return (
    <main className="relative bg-black w-full text-white">
      {/* Scroll Animation Container */}
      <div className="relative h-[400vh] w-full">
        <ScrollyCanvas />
        <Overlay />
      </div>

      {/* Content Below Animation */}
      <div className="relative z-20 bg-black w-full border-t border-white/10 shadow-[0_-20px_50px_rgba(0,0,0,0.8)] pb-16">
        
        {/* About Section */}
        <section id="about" className="py-24 px-6 md:px-12 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 flex items-center justify-center gap-3">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-blue-500">About Me</span>
          </h2>
          <p className="text-xl text-neutral-300 font-light leading-relaxed mb-6">
            I am a motivated Computer Science student specializing in Artificial Intelligence and Machine Learning. Skilled in machine learning, web development, and problem solving. Passionate about building intelligent systems and impactful real-world solutions.
          </p>
        </section>

        {/* Education & Experience Flex/Grid Container */}
        <section className="py-16 px-6 md:px-12 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Education */}
            <div className="glass p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition duration-500" />
              <div className="relative z-10">
                <h3 className="text-3xl font-semibold mb-6 flex items-center gap-3 text-white">
                  <GraduationCap className="text-blue-400" size={28} /> Education
                </h3>
                <div className="border-l border-white/10 pl-6 ml-3">
                  <h4 className="text-xl font-medium text-white mb-1">C.V. Raman Global University</h4>
                  <p className="text-blue-400 text-sm mb-3">Aug 2024 – June 2028</p>
                  <p className="text-neutral-300 mb-2">B.Tech in Computer Science and Engineering (AI & ML)</p>
                  <span className="px-3 py-1 bg-white/10 rounded-full text-sm text-neutral-200">CGPA: 8.19</span>
                </div>
              </div>
            </div>

            {/* Experience */}
            <div className="glass p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition duration-500" />
              <div className="relative z-10">
                <h3 className="text-3xl font-semibold mb-6 flex items-center gap-3 text-white">
                  <Briefcase className="text-emerald-400" size={28} /> Experience
                </h3>
                <div className="border-l border-white/10 pl-6 ml-3">
                  <h4 className="text-xl font-medium text-white mb-1">Full Stack Web Development Intern</h4>
                  <p className="text-emerald-400 text-sm mb-3">Labmentix Pvt. Ltd. — Bengaluru | June 2025 – Dec 2025</p>
                  <ul className="list-disc list-inside text-neutral-300 text-sm space-y-2">
                    <li>Developed responsive web apps using HTML, CSS, JavaScript</li>
                    <li>Worked with React and frontend UI development</li>
                    <li>Integrated backend services and databases (MySQL, MongoDB)</li>
                    <li>Contributed to debugging, testing, and feature implementation</li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Technical Skills Section */}
        <section className="py-24 px-6 md:px-12 max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-white">
            Technical Arsenal
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Programming */}
            <div className="glass p-6 rounded-2xl hover:-translate-y-1 transition duration-300">
              <Code className="text-blue-400 mb-4" size={32} />
              <h4 className="text-lg font-semibold mb-4 text-white">Programming</h4>
              <div className="flex flex-wrap gap-2">
                {["Python", "C", "Java", "JavaScript"].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-sm text-neutral-300">{skill}</span>
                ))}
              </div>
            </div>

            {/* Content / Web */}
            <div className="glass p-6 rounded-2xl hover:-translate-y-1 transition duration-300">
              <Server className="text-purple-400 mb-4" size={32} />
              <h4 className="text-lg font-semibold mb-4 text-white">Web Dev</h4>
              <div className="flex flex-wrap gap-2">
                {["HTML", "CSS", "React"].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-sm text-neutral-300">{skill}</span>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div className="glass p-6 rounded-2xl hover:-translate-y-1 transition duration-300">
              <Wrench className="text-emerald-400 mb-4" size={32} />
              <h4 className="text-lg font-semibold mb-4 text-white">Technologies</h4>
              <div className="flex flex-wrap gap-2">
                {["Linux", "MongoDB", "MySQL", "n8n (AI Automation)"].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-sm text-neutral-300">{skill}</span>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div className="glass p-6 rounded-2xl hover:-translate-y-1 transition duration-300">
              <FileText className="text-orange-400 mb-4" size={32} />
              <h4 className="text-lg font-semibold mb-4 text-white">Tools</h4>
              <div className="flex flex-wrap gap-2">
                {["VS Code", "Jupyter Note...", "GitHub"].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-sm text-neutral-300">{skill}</span>
                ))}
              </div>
            </div>

          </div>
          
          {/* Coursework Marquee */}
          <div className="mt-12 py-6 border-y border-white/10 bg-white/[0.02] flex flex-wrap justify-center gap-6 px-4">
            <span className="text-neutral-500 uppercase tracking-widest text-sm font-bold w-full text-center mb-2">Core Coursework</span>
            {["Data Structures", "Algorithm Analysis", "Machine Learning", "OOPs", "Database Management", "Operating Systems"].map(course => (
              <span key={course} className="text-neutral-400 text-sm font-medium">{course}</span>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <Projects />

        {/* Achievements Section */}
        <section className="py-16 px-6 md:px-12 max-w-4xl mx-auto text-center">
            <Award className="mx-auto text-yellow-400 mb-6" size={48} />
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white">Achievements & Certifications</h2>
            <div className="space-y-4 text-neutral-300">
              <p className="glass inline-block px-6 py-3 rounded-full">🏆 Winner – Austellung Idea Pitching Event (Tech Fest 2025)</p>
              <br/>
              <p className="glass inline-block px-6 py-3 rounded-full">💼 Selected as Web Development Intern – Labmentix Pvt. Ltd.</p>
              <br/>
              <p className="glass inline-block px-6 py-3 rounded-full">🎓 Certification – Full Stack Web Development</p>
            </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6 text-center max-w-3xl mx-auto mt-12 bg-gradient-to-b from-transparent to-blue-900/10 rounded-[3rem]">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight text-white">Let&apos;s talk.</h2>
          <p className="text-xl text-neutral-400 mb-12">
            Reach out to collaborate on innovative AI projects or discuss tech opportunities.
          </p>
          
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-12">
            <a href="mailto:gvansh518@gmail.com" className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl transition text-neutral-200">
              <Mail className="text-blue-400" /> gvansh518@gmail.com
            </a>
            <a href="tel:+919471155873" className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl transition text-neutral-200">
              <Phone className="text-emerald-400" /> +91 9471155873
            </a>
            <div className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-neutral-200">
              <MapPin className="text-purple-400" /> Bhubaneswar, India
            </div>
          </div>

          <div className="flex justify-center gap-4">
             {/* Note: User did not provide explicit links for LinkedIn and GitHub, just asked to add them */}
             <a href="#" className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 active:scale-95 transition-transform duration-200">
               LinkedIn
             </a>
             <a href="#" className="px-8 py-4 bg-transparent border border-white text-white font-semibold rounded-full hover:bg-white/5 active:scale-95 transition-all duration-200">
               GitHub
             </a>
          </div>
        </section>

        <footer className="mt-12 py-8 text-center text-sm text-neutral-600 border-t border-white/10">
          <p>© {new Date().getFullYear()} Vansh Gupta. All rights reserved.</p>
        </footer>
      </div>
    </main>
  );
}
