import { useEffect, useRef } from "react";
import ProfileImg from "../assets/me.jpg";

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Single observer to add 'in-view' class on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -100px 0px" }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="w-full relative text-white py-14 sm:py-20 px-5 sm:px-10 lg:px-20 xl:px-32 bg-gradient-to-b from-black/40 to-black"
    >
      {/* Title */}
      <h1
        className="text-3xl sm:text-5xl md:text-6xl text-center mb-8 sm:mb-12 font-black
                       opacity-0 translate-y-8 transition-all duration-1000 delay-200 ease-out
                       [.in-view_&]:opacity-100 [.in-view_&]:translate-y-0
                       bg-gradient-to-r from-white via-purple-300 to-blue-300 
                       bg-clip-text text-transparent drop-shadow-2xl"
      >
        About Me
      </h1>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8 sm:gap-12 lg:gap-20">
        {/* Profile Image - Slide in from left */}
        <div
          className="opacity-0 -translate-x-12 transition-all duration-1000 ease-out
                     [.in-view_&]:opacity-100 [.in-view_&]:translate-x-0"
        >
          <div className="p-1 rounded-3xl bg-gradient-to-br from-purple-400/60 via-blue-400/40 to-white/10 shadow-2xl shadow-purple-500/20">
            <img
              src={ProfileImg}
              alt="Md. Kamran Alam"
              className="w-56 h-56 sm:w-80 sm:h-80 md:w-96 md:h-96 object-cover rounded-[1.35rem]
                         hover:scale-[1.03] transition-all duration-300"
              loading="lazy"
            />
          </div>
        </div>

        {/* Text Content - Fade in + slide up */}
        <div className="flex-1 text-left">
          {/* Paragraphs - Staggered fade-in */}
          <div className="space-y-4 sm:space-y-6 text-[15px] sm:text-lg md:text-xl text-white/90 leading-relaxed">
            <p
              className="opacity-0 translate-y-6 transition-all duration-700 delay-300 ease-out
                         [.in-view_&]:opacity-100 [.in-view_&]:translate-y-0"
            >
              As a Computer Science student and passionate Full-Stack Developer, I specialize in creating end-to-end applications—from database design and API development to intuitive, responsive UIs
            </p>
            <p
              className="opacity-0 translate-y-6 transition-all duration-700 delay-500 ease-out
                         [.in-view_&]:opacity-100 [.in-view_&]:translate-y-0"
            >
              I thrive on tackling challenging problems in fintech, compliance automation, secure authentication, and AI-driven platforms, turning ideas into robust solutions.
            </p>
            <p
              className="opacity-0 translate-y-6 transition-all duration-700 delay-700 ease-out
                         [.in-view_&]:opacity-100 [.in-view_&]:translate-y-0"
            >
              I'm committed to clean, maintainable code and industry best practices, ensuring every project is scalable and efficient.
            </p>
            <p
                className="opacity-0 translate-y-6 transition-all duration-700 delay-700 ease-out
                         [.in-view_&]:opacity-100 [.in-view_&]:translate-y-0"
            >
              Through academic pursuits and hackathons, I've led architecture, backend implementation, and deployments, delivering production-ready systems under tight deadlines.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
