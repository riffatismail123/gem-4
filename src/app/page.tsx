"use client";

import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-linear-to-br from-black via-slate-900 to-black text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/40 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="font-bold text-xl tracking-wide">riffat.ai dev</span>
          <div className="hidden md:flex gap-8 text-sm">
            <a href="#about" className="hover:text-cyan-400">About</a>
            <a href="#skills" className="hover:text-cyan-400">Skills</a>
            <a href="#projects" className="hover:text-cyan-400">Projects</a>
            <a href="#contact" className="hover:text-cyan-400">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center pt-32">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Riffat Ismail
            </h1>
             <p className="text-1xl md:text-2xl font-extrabold leading-tight">
              AI & Automation <br /> Developer
            </p>
            <p className="mt-6 text-slate-300 max-w-xl">
              I design intelligent systems, build generative AI products, and automate real-world workflows using modern AI stacks.
            </p>
            <div className="mt-8 flex gap-4">
              <a href="#projects" className="px-6 py-3 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400">
                View Projects
              </a>
              <a href="#contact" className="px-6 py-3 rounded-xl border border-white/20 hover:border-cyan-400">
                Contact Me
              </a>
            </div>
            <div className="mt-8 flex gap-5 text-slate-300">
              <Link href="https://github.com" target="_blank"><Github /></Link>
              <Link href="https://linkedin.com" target="_blank"><Linkedin /></Link>
              <Link href="mailto:you@email.com"><Mail /></Link>
              <Link href="https://twitter.com" target="_blank"><Twitter /></Link>
            </div>
          </div>

          <div className="relative w-full h-95  rounded-full overflow-hidden shadow-2xl bg-black/20">
            <Image
              src="/rift.jpeg"
              alt="AI Developer"
              fill
              className="object-contain"
               priority
            />
          </div>

        </div>
      </section>

      {/* About */}
      <section id="about" className="py-28 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold">About Me</h2>
          <p className="mt-6 text-slate-300">
            I am an AI developer focused on building scalable, secure, and production-ready AI systems. My work blends machine learning, generative AI, and modern web technologies to create impactful solutions.
          </p>
        </div>
      </section>

      {/* Skills */}
      {/* Skills Section - The Tech Matrix */}
<section id="skills" className="py-28 relative overflow-hidden border-t border-white/10">
  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-cyan-500/5 blur-[120px] rounded-full -z-10" />
  
  <div className="max-w-6xl mx-auto px-6">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-black tracking-tighter italic uppercase">The Intelligence Stack</h2>
      <p className="text-slate-400 mt-4">Advanced tools powering modern AI automation.</p>
    </div>

    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {[
        { name: "Generative AI", icon: "✨" },
        { name: "LLMs & RAG", icon: "🧠" },
        { name: "LangChain", icon: "🔗" },
        { name: "Python", icon: "🐍" },
        { name: "TypeScript", icon: "📘" },
        { name: "Next.js", icon: "▲" },
        { name: "Vector DBs", icon: "📂" },
        { name: "AutoGPT", icon: "🤖" },
        { name: "Cloud GPU", icon: "☁️" },
        { name: "API Design", icon: "🔌" },
      ].map((skill) => (
        <div key={skill.name} className="group relative p-4 rounded-2xl bg-white/3 border border-white/5 hover:border-cyan-500/50 hover:bg-white/[0.07] transition-all duration-300">
          <div className="flex flex-col items-center gap-3">
            <span className="text-2xl group-hover:scale-125 transition-transform">{skill.icon}</span>
            <span className="text-xs font-bold tracking-widest uppercase opacity-70 group-hover:opacity-100">{skill.name}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>       {/* Projects */}
    

{/* Projects Section - Visual Showcases */}
<section id="projects" className="py-28 bg-[#030303]">
  <div className="max-w-7xl mx-auto px-6">
    <h2 className="text-4xl font-black text-center mb-20 tracking-tighter text-white">SELECTED DEPLOYMENTS</h2>
    
    <div className="grid lg:grid-cols-2 gap-10">
      
      {/* Project Card 1 */}
      <div className="group relative rounded-[2.5rem] bg-slate-900/40 border border-white/10 overflow-hidden hover:border-cyan-400/40 transition-all">
        <div className="aspect-video relative overflow-hidden">
          {/* Main Project Image */}
          <Image 
            src="/sa-1.jpg" 
            alt="DocuMind AI Interface"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Gradient Overlay to blend text */}
          <div className="absolute inset-0 bg-linear-to-t from-[#030303] via-transparent to-transparent z-10" />
        </div>
        
        <div className="p-10 relative z-20 -mt-10">
          <div className="flex gap-2 mb-4">
            <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-[10px] text-cyan-400 font-bold uppercase tracking-widest">Enterprise RAG</span>
          </div>
          <h3 className="text-3xl font-bold mb-4 text-white">DocuMind AI</h3>
          <p className="text-slate-400 mb-6 leading-relaxed">
            High-speed document intelligence system that queries 10k+ PDFs with 99.2% retrieval accuracy using Pinecone.
          </p>
          <div className="flex gap-6 border-t border-white/5 pt-6">
            <div><p className="text-[10px] text-slate-500 uppercase font-bold">Latency</p><p className="font-mono text-cyan-400 text-lg">420ms</p></div>
            <div><p className="text-[10px] text-slate-500 uppercase font-bold">Model</p><p className="font-mono text-cyan-400 text-lg">GPT-4o</p></div>
          </div>
        </div>
      </div>

      {/* Project Card 2 */}
      <div className="group relative rounded-[2.5rem] bg-slate-900/40 border border-white/10 overflow-hidden hover:border-purple-400/40 transition-all">
        <div className="aspect-video relative overflow-hidden">
          {/* Main Project Image */}
          <Image 
            src="/sa-2.jpg" 
            alt="Sentinel Agents Dashboard"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Gradient Overlay to blend text */}
          <div className="absolute inset-0 bg-linear-to-t from-[#030303] via-transparent to-transparent z-10" />
        </div>
        
        <div className="p-10 relative z-20 -mt-10">
          <div className="flex gap-2 mb-4">
            <span className="px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full text-[10px] text-purple-400 font-bold uppercase tracking-widest">Automation</span>
          </div>
          <h3 className="text-3xl font-bold mb-4 text-white">Sentinel Agents</h3>
          <p className="text-slate-400 mb-6 leading-relaxed">
            Autonomous web agents that monitor competitor pricing and automatically update e-commerce catalogs via hooks.
          </p>
          <div className="flex gap-6 border-t border-white/5 pt-6">
            <div><p className="text-[10px] text-slate-500 uppercase font-bold">Success Rate</p><p className="font-mono text-purple-400 text-lg">94.5%</p></div>
            <div><p className="text-[10px] text-slate-500 uppercase font-bold">Tools</p><p className="font-mono text-purple-400 text-lg">LangGraph</p></div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
     
          {/* Contact */}
      <section id="contact" className="py-28 bg-white/5 border-t border-white/10">
        <div className="max-w-xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold">Contact</h2>
          <p className="mt-4 text-slate-300">
            Want to collaborate or build something impactful with AI?
          </p>
          <a
            href="mailto:you@email.com"
            className="mt-8 inline-block px-8 py-4 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400"
          >
            Get In Touch
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-slate-400 border-t border-white/10">
        © {new Date().getFullYear()} AI Dev riffat Portfolio
      </footer>
    </main>
  );
}
