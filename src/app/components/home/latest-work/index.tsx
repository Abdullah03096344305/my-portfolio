"use client";
import { getDataPath, getImgPath } from "@/utils/image";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

// Updated Interface to match your new JSON structure
interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  type: "code" | "design";
  link: string;
  description: string;
}

const LatestWork = () => {
  const [workData, setWorkData] = useState<Project[] | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Updated path to your new projects storage
        const res = await fetch(getDataPath("/data/projects.json"));
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        
        // Take only the first 4 projects for the homepage "Latest" view
        setWorkData(data?.projects?.slice(0, 4) || []);
      } catch (error) {
        console.error("Error fetching work data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <section id="projects" className="bg-[#f8f8f8]">
      <div className="container mx-auto px-4">
        <div className="py-16 xl:py-32">
          
          {/* Section Header */}
          <div className="flex items-center justify-between gap-2 border-b border-gray-300 pb-7 mb-9 md:mb-16">
            <h2 className="text-4xl font-bold text-black uppercase tracking-tight">Latest Works</h2>
            <p className="text-xl text-[#7f1d1d] font-bold tracking-widest">
              ( 0{workData?.length || 0} )
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10 xl:gap-y-16">
            {workData?.map((project) => (
              <div key={project.id} className="group flex flex-col gap-5">
                
                {/* Image Container with Maroon Overlay */}
                <div className="relative overflow-hidden rounded-xl shadow-sm aspect-video">
                  <Image
                    src={getImgPath(project.image)}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Dynamic Link: Routes to Github/Dribbble based on type */}
                  <Link
                    href={project.link}
                    target="_blank"
                    className="absolute inset-0 bg-[#7f1d1d]/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm"
                  >
                    <div className="bg-white px-6 py-3 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-xl flex items-center gap-2">
                      <span className="text-[#7f1d1d] font-bold text-sm uppercase">
                        View {project.type === "code" ? "Code" : "Design"}
                      </span>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7f1d1d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7"></line>
                        <polyline points="7 7 17 7 17 17"></polyline>
                      </svg>
                    </div>
                  </Link>
                </div>

                {/* Project Details */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-black group-hover:text-[#7f1d1d] transition-colors">
                      {project.title}
                    </h3>
                    <div className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-200 group-hover:border-[#7f1d1d] group-hover:bg-[#7f1d1d] transition-all">
                      <Image
                        src={getImgPath("/images/icon/right-arrow-icon.svg")}
                        alt="arrow"
                        width={20}
                        height={20}
                        className="group-hover:invert transition-all"
                      />
                    </div>
                  </div>
                  
                  <p className="text-gray-500 font-medium text-sm">
                    <span className="text-[#7f1d1d] mr-2 uppercase text-xs tracking-widest font-bold">
                      {project.category}
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* NEW: Navigation Button to the Full Projects Page */}
          <div className="mt-16 flex justify-center">
            <Link 
              href="/projects" 
              className="group relative inline-flex items-center gap-3 py-4 px-10 border-2 border-black rounded-full overflow-hidden transition-all duration-300 hover:border-[#7f1d1d]"
            >
              <span className="relative z-10 font-bold text-black group-hover:text-white transition-colors duration-300">
                VIEW ALL PROJECTS
              </span>
              <div className="absolute inset-0 bg-[#7f1d1d] transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></div>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LatestWork;