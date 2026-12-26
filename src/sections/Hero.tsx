import { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

import MobileVideo from "../assets/cute_computer_animation.webm";
import DesktopVideo from "../assets/cute_computer_animation_for_desktop.mp4";

const Hero = () => {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  // Touch + Orientation Parallax for mobile & tablets
  useEffect(() => {
    if (!isMobile || !textContainerRef.current) return;

    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (!e.gamma || !e.beta) return;
      targetX = (e.gamma / 90) * 20;
      targetY = (e.beta / 90) * 20;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      targetX = ((touch.clientX - centerX) / centerX) * 20;
      targetY = ((touch.clientY - centerY) / centerY) * 20;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;
      if (textContainerRef.current) {
        gsap.set(textContainerRef.current, {
          x: currentX,
          y: currentY,
          rotationY: currentX * 0.25,
          rotationX: -currentY * 0.25,
        });
      }
      rafId = requestAnimationFrame(animate);
    };

    let rafId = 0;

    // iOS 13+ permission
    const orientationEvent = DeviceOrientationEvent as typeof DeviceOrientationEvent & {
      requestPermission?: () => Promise<string>;
    };
    if (typeof orientationEvent.requestPermission === "function") {
      const requestPermission = () => {
        orientationEvent
            .requestPermission!()
            .then((response: string) => {
              if (response === "granted") {
                window.addEventListener("deviceorientation", handleOrientation);
              }
            })
            .catch(console.error);
      };
      window.addEventListener("touchstart", requestPermission, { once: true });
    } else {
      window.addEventListener("deviceorientation", handleOrientation);
    }

    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("deviceorientation", handleOrientation);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, [isMobile]);

  // Desktop Mouse Parallax (unchanged)
  useEffect(() => {
    if (isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!textContainerRef.current) return;
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 20;
      const y = (clientY / window.innerHeight - 0.5) * 20;
      gsap.to(textContainerRef.current, {
        x,
        y,
        rotationY: x * 0.3,
        rotationX: -y * 0.3,
        ease: "power2.out",
        duration: 0.6,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isMobile]);

  useGSAP(
      () => {
        // Trigger GSAP text animation immediately on mount.
        const tl = gsap.timeline();
        tl.from(".hi-text", {
          opacity: 0,
          y: 40,
          duration: 1,
          ease: "power3.out",
        })
            .from(
                ".name-text",
                { opacity: 0, y: 60, duration: 1.2, ease: "power4.out" },
                "-=0.6"
            )
            .from(
                ".title-text",
                { opacity: 0, y: 40, duration: 1, ease: "power3.out" },
                "-=0.8"
            )
            .from(
                ".resume-btn",
                { opacity: 0, y: 30, duration: 0.8, ease: "power3.out" },
                "-=0.6"
            );

        gsap.to(textContainerRef.current, {
          y: "30vh",
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      },
      { scope: containerRef } 
  );

  return (
      <section
          id="home"
          ref={containerRef}
          className="relative w-full h-[100svh] sm:h-screen bg-black overflow-hidden"
      >
        {/* Responsive Background Video */}
        <div className="absolute inset-0 z-0">
          <video
              key={isMobile ? "mobile-video" : "desktop-video"}
              src={isMobile ? MobileVideo : DesktopVideo}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="w-full h-full object-cover object-center opacity-70 sm:opacity-75"
              controls={false}
              disablePictureInPicture
              disableRemotePlayback
          />
        </div>

        {/* Vignette */}
        <div className="absolute inset-0 pointer-events-none z-10">
          {/* Mobile bottom-to-top gradient scrim for crisp readability over video */}
          <div className="sm:hidden absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/35" />
          {/* Desktop side vignettes */}
          <div className="hidden sm:block absolute left-0 top-0 bottom-0 w-[65%] lg:w-[55%] bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
          <div className="hidden sm:block absolute right-0 top-0 bottom-0 w-[35%] lg:w-[45%] bg-gradient-to-l from-black/80 to-transparent" />
          {/* Subtle global dimming overlay */}
          <div className="absolute inset-0 bg-black/15 sm:bg-black/20" />
        </div>

        {/* Text */}
        <div
            ref={textContainerRef}
            className="absolute inset-0 z-20 flex flex-col justify-end pb-20 sm:pb-0 sm:justify-center pointer-events-none px-5 sm:px-10 md:px-16 lg:px-24 xl:px-32"
        >
          <div className="max-w-3xl pointer-events-auto">
            <h2 className="hi-text text-lg sm:text-3xl md:text-4xl font-normal text-white/90 mb-1.5 sm:mb-2 md:mb-4 drop-shadow-md">
              Hello, I'm
            </h2>

            <div className="name-text mb-2.5 sm:mb-4 md:mb-6">
              <h1 className="text-[2.5rem] leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black sm:leading-tight
                     text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-purple-200 to-red-200 pb-1 sm:pb-2 drop-shadow-lg">
                Md. Kamran Alam
              </h1>
            </div>

            <div className="title-text mb-4 sm:mb-8 md:mb-12">
              <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold
                     bg-gradient-to-r from-purple-300 to-blue-300 bg-clip-text text-transparent">
                Full-Stack Developer & AI Engineer
              </h2>
            </div>

            <p className="text-sm sm:text-lg md:text-xl text-white/90 font-normal sm:font-medium leading-relaxed max-w-2xl mb-7 sm:mb-10 md:mb-12 drop-shadow-xl">
              Building scalable, intelligent applications that solve real-world problems in fintech, sustainability, and beyond.
            </p>

            <div className="resume-btn flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                  href="/Md_Kamran_Alam_Resume.pdf"
                  download="Md_Kamran_Alam_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2.5 px-5 py-3 sm:px-8 sm:py-4
                 bg-purple-600/30 sm:bg-purple-600/20 backdrop-blur-md border border-purple-400/60 sm:border-purple-400/50
                 rounded-full text-white font-medium text-sm sm:text-lg
                 hover:bg-purple-600/40 hover:border-purple-300
                 shadow-lg shadow-purple-500/20 hover:shadow-2xl hover:shadow-purple-500/30
                 transition-all duration-500"
              >
                Download Resume
                <svg className="w-4 h-4 sm:w-6 sm:h-6 group-hover:translate-x-1 sm:group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </a>
              <a
                  href="#projects"
                  className="sm:hidden inline-flex items-center justify-center gap-2 px-5 py-3
                 bg-white/10 backdrop-blur-md border border-white/25
                 rounded-full text-white font-medium text-sm
                 active:bg-white/20 transition-all duration-300"
              >
                View Projects
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Scroll Cue */}
        <a
            href="#about"
            aria-label="Scroll to About section"
            className="sm:hidden absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-white/60 animate-bounce"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </a>
      </section>
  );
};

export default Hero;