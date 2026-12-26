import { useState } from "react";

const Footer = () => {
  const [copied, setCopied] = useState(false);

  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/mdkamranalam",
      icon: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/md-kamran-alam-47b6ab230/",
      icon: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
    },
    {
      name: "X (Twitter)",
      href: "https://x.com/mdkamranalam000",
      icon: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
    },
    // Add more (Email, Resume, etc.)
  ];

  const copyEmail = () => {
    navigator.clipboard.writeText("work.mdkamranalam@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      id="contacts"
      className="w-full bg-black text-white bg-gradient-to-t from-black to-black/80"
    >
      {/* Contact Section */}
      <div className="py-14 sm:py-20 px-5 sm:px-10 lg:px-20 xl:px-32">
        <div className="max-w-7xl mx-auto text-center">
          <h2
            className="text-3xl sm:text-5xl md:text-6xl font-black mb-4 sm:mb-8
                         bg-gradient-to-r from-white via-purple-300 to-blue-300 
                         bg-clip-text text-transparent drop-shadow-2xl"
          >
            Get in Touch
          </h2>
          <p className="text-white/70 text-sm sm:text-lg md:text-xl mb-8 sm:mb-12 max-w-2xl mx-auto">
            Open to full-time opportunities, freelance projects, or just a chat
            about AI, fintech, or building cool stuff.
          </p>

          {/* Email CTA */}
          <div className="mb-5 sm:mb-12">
            <button
              onClick={copyEmail}
              className="group relative inline-flex items-center justify-center gap-2.5 
               px-5 sm:px-8 py-3 sm:py-4 
               max-w-full mx-auto
               bg-white/10 backdrop-blur-md 
               border border-white/20 rounded-full 
               text-white text-sm sm:text-lg font-medium
               hover:bg-purple-500/20 hover:border-purple-400/50 
               hover:shadow-2xl hover:shadow-purple-500/30 
               transition-all duration-500"
            >
              <span className="truncate">
                {copied ? "Email copied!" : "work.mdkamranalam@gmail.com"}
              </span>
              {copied ? (
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 text-purple-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              ) : (
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* Resume Button in Contact */}
          <div className="mb-8 sm:mb-12">
            <a
              href="/Md_Kamran_Alam_Resume.pdf"
              download="Md_Kamran_Alam_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-5 py-2.5 sm:px-6 sm:py-3 
               bg-purple-600/20 sm:bg-white/10 backdrop-blur-md border border-purple-400/40 sm:border-white/20 rounded-full 
               text-white text-sm sm:text-base font-medium
               hover:bg-purple-500/20 hover:border-purple-400/50 
               hover:shadow-2xl hover:shadow-purple-500/30 
               transition-all duration-500"
            >
              <span>Download Resume</span>
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-4 sm:gap-8">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-3.5 sm:p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl
                           hover:bg-purple-500/20 hover:border-purple-400/50 hover:shadow-xl 
                           hover:shadow-purple-500/30 hover:-translate-y-2 transition-all duration-500"
                aria-label={link.name}
              >
                <svg
                  className="w-6 h-6 sm:w-8 sm:h-8 text-white/80 group-hover:text-purple-300 transition-colors"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d={link.icon} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 xl:px-32 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/60 text-sm">
          <p>© 2025 Md. Kamran Alam. All rights reserved.</p>
          <a
            href="#home"
            className="group flex items-center gap-2 hover:text-purple-300 transition-colors"
          >
            Back to Top
            <svg
              className="w-5 h-5 group-hover:-translate-y-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 10l7-7m0 0l7 7m-7-7v18"
              />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
