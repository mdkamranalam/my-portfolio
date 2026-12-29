import { useEffect, useRef } from "react";

import FinComplianceImg from "../assets/projects/fincompliance-ai.png";
import CredixaImg from "../assets/projects/credixa_img.jpeg";
import HemoRelayImg from "../assets/projects/hemorelay.jpeg";
import BachatVoiceImg from "../assets/projects/bachat-voice.jpeg";

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        }
      },
      { threshold: 0.1 },
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: "Credixa",
      description:
        "Next-Gen Education Buy Now, Pay Later (BNPL) ecosystem featuring autonomous AI underwriting, OCR document digitization, and transparent student credit evaluation.",
      tech: ["React", "NodeJS", "PostgreSQL", "FastAPI", "Tailwind", "Docker"],
      live: "https://credixa-8wlw.onrender.com/",
      github: "https://github.com/mdkamranalam/credixa",
      image: CredixaImg,
    },
    {
      title: "Bachat Voice",
      description:
        "Voice-first multilingual personal finance assistant powered by 5 Sarvam AI products (Saaras v4, Sarvam 105B, Document AI, Mayura & Bulbul v4 Flash). Speak expenses, scan bills, and hear deterministic budget insights across 11 Indian languages.",
      tech: [
        "React",
        "TypeScript",
        "Tailwind",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Prisma",
        "Zod",
        "Sarvam AI",
        "Vercel",
        "Render",
      ],
      live: "https://bachat-voice.vercel.app/",
      github: "https://github.com/mdkamranalam/bachat-voice",
      image: BachatVoiceImg,
    },
    {
      title: "HemoRelay",
      description:
        "Inter-Blood-Bank Inventory Matching, Expiry-First Rescue & Atomic Transfer Platform on AWS",
      tech: [
        "React",
        "TypeScript",
        "AWS",
        "DynamoDB",
        "FastAPI",
        "API Gateway",
        "S3",
        "Amplify",
        "EventBridge",
        "SNS",
        "Cognito",
        "Mangum",
        "Lambda",
      ],
      live: "https://hemorelay.amplify.app/",
      github: "https://github.com/mdkamranalam/hemorelay",
      image: HemoRelayImg,
    },
    {
      title: "FinCompliance-AI",
      description:
        "AI-powered RegTech solution designed to automate the detection and reporting of suspicious transactions in full compliance with RBI/PMLA guidelines in India. The system simulates real-time transaction monitoring, applies hybrid risk scoring, and generates FIU-IND compliant Suspicious Transaction Reports (STRs) in XML format with detailed narratives. The project demonstrates a complete end-to-end compliance workflow for banks, NBFCs, and fintechs, reducing manual STR filing time from hours to seconds while ensuring regulatory traceability and explainability.",
      tech: ["Next.js", "FastAPI", "Gemini", "PostgreSQL", "Tailwind"],
      live: "https://fin-compliance-ai.vercel.app",
      github: "https://github.com/mdkamranalam/FinCompliance-AI",
      image: FinComplianceImg,
    },
    // {
    //   title: "EcoAI",
    //   description:
    //     "EcoAI is an interactive web platform developed for the FutureStack GenAI hackathon (Sept 29 - Oct 5, 2025). It empowers users to reduce their carbon footprint through AI-driven insights, personalized sustainability plans, and real-time \"what-if\" simulations. Built with Next.js, Node.js/Express, Meta's Llama 3.1, Cerebras, and Docker, ecoAI combines cutting-edge AI with a polished UX to make climate action accessible.",
    //   tech: ["React", "Node.js", "Llama 3.1", "FastAPI"],
    //   live: "https://ecoai-app.vercel.app",
    //   github: "https://github.com/mdkamranalam/EcoAI",
    //     image: EcoAIImg,
    // },
    // {
    //   title: "Hackathon Winner Project",
    //   description:
    //     "Real-time collaborative platform (or your actual winning project). Secured 1st place by solving [problem] with scalable architecture and clean UX.",
    //   tech: ["React", "Firebase", "Tailwind", "Vercel"],
    //   live: "#",
    //   github: "#",
    //   image: HackathonImg,
    // },
  ];

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="w-full relative text-white py-14 sm:py-20 px-5 sm:px-10 lg:px-20 xl:px-32 bg-gradient-to-b from-black/40 to-black"
    >
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div
          className="text-center mb-10 sm:mb-16 opacity-0 translate-y-8 transition-all duration-1000 ease-out
                     [.in-view_&]:opacity-100 [.in-view_&]:translate-y-0"
        >
          <h2
            className="text-3xl sm:text-5xl md:text-6xl font-black mb-3 sm:mb-4
                       bg-gradient-to-r from-white via-purple-300 to-blue-300 
                       bg-clip-text text-transparent drop-shadow-2xl"
          >
            Projects
          </h2>
          <p className="text-white/70 text-sm sm:text-lg md:text-xl max-w-2xl mx-auto">
            Featured Projects: Showcasing Full-Stack Expertise and AI Innovation
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden
                         opacity-0 translate-y-12 transition-all duration-700 ease-out will-change-transform
                         hover:bg-white/10 hover:border-purple-400/40 md:hover:-translate-y-4
                         hover:shadow-2xl hover:shadow-purple-500/30
                         [.in-view_&]:opacity-100 [.in-view_&]:translate-y-0"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 sm:h-56 md:h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6 md:p-8">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">
                  {project.title}
                </h3>
                <p className="text-white/80 text-sm sm:text-base mb-4 sm:mb-6 leading-relaxed line-clamp-4 sm:line-clamp-none">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5 sm:mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 sm:px-3 bg-white/10 border border-white/15 sm:border-white/20 rounded-full text-white/90 text-xs sm:text-sm
                                 transition-all duration-300 group-hover:bg-purple-500/20 group-hover:border-purple-400/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="grid grid-cols-2 sm:flex gap-3 sm:gap-4">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center sm:justify-start py-2.5 sm:py-0 px-3 sm:px-0 rounded-xl sm:rounded-none bg-purple-600/25 sm:bg-transparent border border-purple-400/40 sm:border-0 text-sm sm:text-base text-purple-200 sm:text-purple-300 hover:text-purple-100 transition-colors font-medium"
                  >
                    Live Demo →
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center sm:justify-start py-2.5 sm:py-0 px-3 sm:px-0 rounded-xl sm:rounded-none bg-white/10 sm:bg-transparent border border-white/20 sm:border-0 text-sm sm:text-base text-blue-200 sm:text-blue-300 hover:text-blue-100 transition-colors font-medium"
                  >
                    Source Code →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center mt-8 text-sm sm:text-base text-white/60 font-medium">
          More projects in the pipeline — stay tuned!
        </p>
      </div>
    </section>
  );
};

export default Projects;
