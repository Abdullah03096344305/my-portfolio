"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getImgPath } from "@/utils/image";

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  type: "code" | "design";
  link: string;
  description: string;
}

const ProjectsPage = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetch("/data/projects.json")
      .then((res) => res.json())
      .then((data) => setProjects(data.projects || []))
      .catch((err) => console.error("Error loading projects:", err));
  }, []);

  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(p => p.type === filter);

  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-red-900 selection:text-black">
      {/* 1. Cinematic Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-900/20 via-transparent to-transparent" />
        <div className="container mx-auto px-6 relative z-10">
          <Link href="/" className="group flex items-center gap-2 text-zinc-500 hover:text-white transition-colors mb-8 w-fit">
            <span className="text-xl group-hover:-translate-x-1 transition-transform">←</span>
            <span className="text-xs uppercase tracking-[0.3em] font-medium">Index</span>
          </Link>
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase leading-[0.8]">
            Selected<br />
            <span className="text-transparent stroke-text">Works</span>
          </h1>
        </div>
      </section>

      {/* 2. Floating Navigation / Filter */}
      <nav className="sticky top-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
            Project Count / {filteredProjects.length}
          </span>
          <div className="flex gap-8">
            {["all", "code", "design"].map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`text-[10px] uppercase tracking-[0.2em] font-bold transition-all relative py-2 ${
                  filter === t ? "text-red-900" : "text-zinc-500 hover:text-white"
                }`}
              >
                {t}
                {filter === t && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-red-900" />
                )}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* 3. Staggered Cinematic Grid */}
      <section className="container mx-auto px-6 py-24">
        <div className="space-y-40">
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id}
              className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-12 items-center`}
            >
              {/* Image Side */}
              <div className="w-full md:w-7/12 group relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-red-900 to-blue-500 rounded-lg blur opacity-0 group-hover:opacity-20 transition duration-1000" />
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm grayscale group-hover:grayscale-0 transition-all duration-700">
                  <Image 
                    src={getImgPath(project.image)} 
                    alt={project.title} 
                    fill 
                    className="object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
                  />
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full md:w-5/12 space-y-6">
                <div className="space-y-2">
                  <p className="text-red-900 text-xs font-mono uppercase tracking-widest">
                    // 0{index + 1} . {project.category}
                  </p>
                  <h3 className="text-4xl md:text-5xl font-bold tracking-tight">
                    {project.title}
                  </h3>
                </div>
                
                <p className="text-zinc-400 text-lg leading-relaxed font-light">
                  {project.description}
                </p>

                <div className="pt-4">
                  <Link 
                    href={project.link}
                    target="_blank"
                    className="inline-flex items-center gap-4 group"
                  >
                    <span className="h-[1px] w-12 bg-zinc-700 group-hover:w-20 group-hover:bg-red-900 transition-all duration-500" />
                    <span className="text-xs uppercase tracking-widest font-black group-hover:text-red-900 transition-colors">
                      View Project
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Minimalist Footer */}
      <footer className="py-40 bg-zinc-950 border-t border-white/5">
        <div className="container mx-auto px-6 text-center">
          <p className="text-zinc-500 uppercase tracking-[0.5em] text-[10px] mb-12">Available for collaborations</p>
          <Link 
            href="/contact" 
            className="text-5xl md:text-8xl font-black hover:text-red-900 transition-colors duration-500"
          >
            SAY HELLO
          </Link>
        </div>
      </footer>

      {/* Custom Global CSS for Stroke Text */}
      <style jsx>{`
        .stroke-text {
          -webkit-text-stroke: 1px rgba(255,255,255,0.3);
        }
      `}</style>
    </main>
  );
};

export default ProjectsPage;