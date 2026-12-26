import { motion } from "framer-motion";

const ExperienceLearning = () => {
  const experiences = [
    {
      role: "AI/ML Engineering Lead",
      company: "Efficentrix (Founding Team)",
      period: "Aug 2026 – Present",
      location: "Remote",
      highlight: true,
      points: [
        "Lead AI/ML engineering initiatives, contributing to technical direction and implementation of AI-powered product solutions.",
        "Translate AI/ML capabilities into practical applications aligned with product requirements and business objectives.",
        "Coordinate technical execution and engineering collaboration across the founding team.",
      ],
    },
    {
      role: "Backend AI Engineer Intern",
      company: "FlyRank AI",
      period: "Jul 2026 – Sept 2026",
      location: "Remote",
      points: [
        "Designed API contracts covering endpoints, request/response payloads, status states, and error handling for AI-backed backend services.",
        "Developed retrieval- and grounding-based answer workflows, focusing on source attribution, structured outputs, and evidence validation.",
        "Worked on evaluation methodologies, failure-mode documentation, and audit logging for AI-powered backend systems.",
      ],
    },
    {
      role: "AI Intern",
      company: "All India Council for Technical Education (AICTE)",
      period: "Jan 2025 – Feb 2025",
      location: "Remote",
      points: [
        "Developed an AI-powered Healthcare Assistant Chatbot using fine-tuned Hugging Face Transformer models and healthcare datasets.",
        "Applied Natural Language Processing and machine learning techniques to build a domain-specific conversational AI application.",
      ],
    },
  ];

  const achievements = [
    {
      badge: "Bronze Medal · Top 8%",
      title: "HackerRank Orchestrate: September 2026 Edition",
      year: "2026",
      stat: "#241 / 3,062 participants",
      points: [
        "Ranked #241 out of 3,062 participants, placing in the Top 8% and earning a Bronze Medal.",
        "Built an AI agent for a real-world financial decision-making challenge.",
      ],
    },
    {
      badge: "Finalist · Top 2.6%",
      title: "Meta PyTorch OpenEnv Hackathon × Scaler School of Technology",
      year: "2026",
      stat: "Top 800 / 31,000+ teams",
      points: [
        "Selected among the top 800 teams from 31,000+ registered teams, placing in the top 2.6%.",
        "Advanced to the final round in Bangalore, competing in an AI-focused hackathon centered on PyTorch OpenEnv.",
      ],
    },
  ];

  const certifications = [
    { name: "Google Cybersecurity Certificate", issuer: "Coursera" },
    { name: "Claude 101", issuer: "Anthropic" },
    { name: "Code in Place", issuer: "Stanford University" },
    { name: "Aspire Leadership Program 2025", issuer: "Aspire Institute" },
    { name: "Programming Mobile Devices", issuer: "Certification" },
    { name: "Web Development Training", issuer: "Certification" },
  ];

  return (
    <section
      id="experience"
      className="w-full relative text-white py-14 sm:py-20 px-5 sm:px-10 lg:px-20 xl:px-32 bg-gradient-to-b from-black/40 to-black"
    >
      <div className="max-w-7xl mx-auto space-y-16 sm:space-y-24">
        {/* Section Title */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2
            className="text-3xl sm:text-5xl md:text-6xl font-black mb-3 sm:mb-4
                       bg-gradient-to-r from-white via-purple-300 to-blue-300 
                       bg-clip-text text-transparent drop-shadow-2xl"
          >
            Experience & Achievements
          </h2>
          <p className="text-white/70 text-sm sm:text-lg md:text-xl max-w-2xl mx-auto">
            Roles, hackathon milestones, and certifications across AI/ML and
            full-stack engineering.
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div>
          <h3 className="flex items-center gap-3 text-xl sm:text-2xl md:text-3xl font-bold text-white mb-6 sm:mb-8">
            <span className="w-1.5 h-6 rounded-full bg-gradient-to-b from-purple-400 to-blue-400 flex-shrink-0" />
            Experience
          </h3>

          <div className="relative space-y-5 sm:space-y-7 before:absolute before:left-[7px] sm:before:left-[9px] before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-purple-400/60 before:via-white/20 before:to-transparent">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
                className="relative pl-7 sm:pl-10"
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-0 top-6 w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 border-black ${
                    exp.highlight
                      ? "bg-purple-400 shadow-lg shadow-purple-500/60"
                      : "bg-white/40"
                  }`}
                />

                <div
                  className={`group relative bg-white/5 backdrop-blur-md border ${
                    exp.highlight ? "border-purple-500/50" : "border-white/10"
                  } rounded-2xl p-5 sm:p-7 hover:bg-white/[0.08] hover:border-purple-400/60 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300`}
                >
                  {exp.highlight && (
                    <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-500" />
                  )}

                  <div className="relative flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-3 sm:mb-4">
                    <div className="min-w-0">
                      <h4 className="text-lg sm:text-2xl font-bold text-white leading-snug">
                        {exp.role}
                      </h4>
                      <p className="text-purple-300 text-sm sm:text-base font-medium mt-0.5">
                        {exp.company}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-white/70 flex-shrink-0">
                      <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15">
                        {exp.period}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10">
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="relative space-y-2 text-white/80 text-sm sm:text-base leading-relaxed">
                    {exp.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-purple-400/80 flex-shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Hackathons & Competitions */}
        <div>
          <h3 className="flex items-center gap-3 text-xl sm:text-2xl md:text-3xl font-bold text-white mb-6 sm:mb-8">
            <span className="w-1.5 h-6 rounded-full bg-gradient-to-b from-purple-400 to-blue-400 flex-shrink-0" />
            Hackathons & Competitions
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8">
            {achievements.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
                className="group relative bg-gradient-to-br from-purple-500/10 via-white/5 to-blue-500/10 backdrop-blur-md border border-purple-400/40 rounded-2xl p-5 sm:p-8 hover:border-purple-300/70 hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 overflow-hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/25 border border-purple-400/50 text-purple-200 text-xs sm:text-sm font-semibold">
                    {item.badge}
                  </span>
                  <span className="text-xs sm:text-sm text-white/60 font-medium">
                    {item.year}
                  </span>
                </div>

                <h4 className="text-lg sm:text-2xl font-bold text-white mb-2 leading-snug">
                  {item.title}
                </h4>
                <p className="text-blue-300 text-sm sm:text-base font-medium mb-3 sm:mb-4">
                  {item.stat}
                </p>

                <ul className="space-y-2 text-white/80 text-sm sm:text-base leading-relaxed">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-400/80 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="flex items-center gap-3 text-xl sm:text-2xl md:text-3xl font-bold text-white mb-6 sm:mb-8">
            <span className="w-1.5 h-6 rounded-full bg-gradient-to-b from-purple-400 to-blue-400 flex-shrink-0" />
            Certifications
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: "easeOut",
                }}
                className="flex items-start gap-3.5 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 sm:p-5 hover:bg-white/[0.08] hover:border-purple-400/40 transition-all duration-300"
              >
                <div className="mt-0.5 w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500/25 to-blue-500/25 border border-purple-400/30 flex items-center justify-center flex-shrink-0 text-purple-200">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm sm:text-base font-semibold text-white leading-snug">
                    {cert.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-white/60 mt-0.5">
                    {cert.issuer}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceLearning;
