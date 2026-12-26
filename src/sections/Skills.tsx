import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const skillCategories = [
    {
      title: "Languages",
      skills: ["Java", "JavaScript", "TypeScript", "Python", "SQL"],
    },
    {
      title: "Backend",
      skills: [
        "Node.js",
        "Express.js",
        "Spring Boot",
        "REST APIs",
        "Microservices",
        "API Design",
      ],
    },
    {
      title: "Frontend",
      skills: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
    },
    {
      title: "Databases",
      skills: ["PostgreSQL", "MySQL", "MongoDB"],
    },
    {
      title: "AI / ML",
      skills: [
        "TensorFlow",
        "PyTorch",
        "Scikit-learn",
        "NLP",
        "LLM Fine-Tuning",
        "RAG",
        "LangChain",
        "Generative AI",
      ],
    },
    {
      title: "DevOps & Tools",
      skills: [
        "Git",
        "GitHub",
        "Docker",
        "Linux",
        "AWS",
        "JWT",
        "OAuth 2.0",
        "Postman",
      ],
    },
    {
      title: "Core CS",
      fullWidth: true,
      skills: [
        "Data Structures & Algorithms",
        "OOP",
        "DBMS",
        "Operating Systems",
        "Computer Networks",
        "System Design",
      ],
    },
  ];

  return (
    <section
      ref={ref}
      id="skills"
      className="w-full relative text-white py-14 sm:py-20 px-5 sm:px-10 lg:px-20 xl:px-32 bg-gradient-to-b from-black/20 to-black/60"
    >
      <div className="max-w-7xl mx-auto">
        {/* Animated Section Title */}
        <motion.div
          className="text-center mb-10 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2
            className="text-3xl sm:text-5xl md:text-6xl font-black mb-3 sm:mb-4
                       bg-gradient-to-r from-white via-purple-400/90 to-blue-400/90 bg-clip-text text-transparent drop-shadow-2xl"
          >
            Skills
          </h2>
          <p className="text-white/70 text-sm sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Technologies and fundamentals behind my backend systems, full-stack
            apps, and AI/ML engineering work.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{
                duration: 0.5,
                delay: Math.min(index * 0.06, 0.35),
                ease: "easeOut",
              }}
              className={`group relative bg-white/5 backdrop-blur-md border border-white/10 
                         rounded-2xl p-4 sm:p-6 md:p-8 hover:bg-white/[0.08] hover:border-purple-400/40 
                         hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 overflow-hidden ${
                           category.fullWidth ? "md:col-span-2 lg:col-span-3" : ""
                         }`}
            >
              {/* Subtle hover accent glow */}
              <div className="pointer-events-none absolute -top-20 -right-20 w-40 h-40 rounded-full bg-purple-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Category Header */}
              <div className="flex items-center justify-between gap-3 mb-3.5 sm:mb-5 relative z-10">
                <h3
                  className="flex items-center gap-2.5 text-lg sm:text-xl md:text-2xl font-bold
                             bg-gradient-to-r from-purple-300 via-blue-300 to-purple-400 
                             bg-clip-text text-transparent drop-shadow-lg"
                >
                  <span className="w-1.5 h-4 sm:h-5 rounded-full bg-gradient-to-b from-purple-400 to-blue-400 flex-shrink-0" />
                  {category.title}
                </h3>
                <span className="text-xs font-medium text-white/40 bg-white/5 border border-white/10 rounded-full px-2.5 py-0.5">
                  {category.skills.length}
                </span>
              </div>

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-2 md:gap-2.5 relative z-10">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 sm:px-3.5 sm:py-2 bg-white/[0.07] border border-white/15 rounded-full 
                               text-white/90 text-xs sm:text-sm font-medium
                               backdrop-blur-sm hover:bg-gradient-to-r hover:from-purple-500/30 
                               hover:to-blue-500/30 hover:border-purple-400/50 hover:text-white
                               hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
