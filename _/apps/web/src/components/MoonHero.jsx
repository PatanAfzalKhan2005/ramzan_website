import React, { useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "motion/react";
import { Sparkles } from "lucide-react";

const MOON_IMAGE =
  "https://raw.createusercontent.com/b0c488a7-bbe8-4e0e-8b15-9609f56b67f5/";

export default function MoonHero() {
  const [animationStarted, setAnimationStarted] = useState(false);
  const [currentPhase, setCurrentPhase] = useState(5); // Start at full moon (phase 5)
  const [showCelebration, setShowCelebration] = useState(false);
  const [moonScale, setMoonScale] = useState(1);

  // Smooth animation for shadow position
  const shadowX = useMotionValue(320); // Start with no shadow (full moon)
  const smoothShadowX = useSpring(shadowX, {
    stiffness: 60,
    damping: 25,
    mass: 0.8,
  });

  // Handle the reveal button click
  const handleRevealClick = () => {
    if (animationStarted) return;

    setAnimationStarted(true);

    // Step 1: Moon comes forward (scale up)
    setTimeout(() => {
      setMoonScale(1.4);
    }, 300);

    // Step 2: Start phase transitions after moon comes forward
    setTimeout(() => {
      animatePhases();
    }, 1500);
  };

  // Animate through all moon phases
  const animatePhases = () => {
    const phases = [5, 4, 3, 2, 1, 0]; // full moon to thin crescent
    const phaseDuration = 800; // ms per phase

    phases.forEach((phase, index) => {
      setTimeout(() => {
        setCurrentPhase(phase);
        updateShadowPosition(phase);

        // Trigger celebration at the end
        if (phase === 0) {
          setTimeout(() => {
            setShowCelebration(true);
          }, 600);
        }
      }, index * phaseDuration);
    });
  };

  // Calculate shadow position for each phase
  const updateShadowPosition = (phaseIndex) => {
    const positions = [
      -220, // Phase 0: Thin Ramadan crescent
      -100, // Phase 1: Crescent
      10, // Phase 2: Half moon
      130, // Phase 3: Gibbous
      220, // Phase 4: Nearly full
      320, // Phase 5: Full moon (shadow off-screen)
    ];
    shadowX.set(positions[phaseIndex]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#000814] via-[#001d3d] to-[#000814] relative overflow-hidden">
      <div className="h-screen w-full flex items-center justify-center relative">
        {/* Twinkling Stars Background */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(250)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-white rounded-full"
              initial={{
                opacity: Math.random() * 0.8,
                scale: Math.random() * 1.3 + 0.4,
              }}
              animate={{
                opacity: [
                  Math.random() * 0.2,
                  Math.random() * 0.95 + 0.05,
                  Math.random() * 0.2,
                ],
              }}
              transition={{
                duration: Math.random() * 5 + 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 3,
              }}
              style={{
                width:
                  Math.random() > 0.85
                    ? "4px"
                    : Math.random() > 0.7
                      ? "3px"
                      : "2px",
                height:
                  Math.random() > 0.85
                    ? "4px"
                    : Math.random() > 0.7
                      ? "3px"
                      : "2px",
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                filter: "blur(0.5px)",
              }}
            />
          ))}
        </div>

        {/* The Moon - With 3D Forward Motion */}
        <motion.div
          className="relative z-10"
          animate={{
            scale: moonScale,
            z: moonScale > 1 ? 100 : 0,
          }}
          transition={{
            duration: 1.2,
            ease: [0.25, 0.46, 0.45, 0.94],
            type: "spring",
            stiffness: 60,
            damping: 20,
          }}
        >
          {/* Moon Container - Fixed base size */}
          <div className="relative w-[450px] h-[450px] md:w-[550px] md:h-[550px]">
            {/* Outer Glow - Intensifies when coming forward */}
            <motion.div
              className="absolute inset-0 rounded-full blur-3xl pointer-events-none"
              animate={{
                opacity: moonScale > 1 ? 0.4 : 0.2,
                scale: moonScale > 1 ? 1.3 : 1,
              }}
              transition={{ duration: 1 }}
              style={{
                background:
                  "radial-gradient(circle, rgba(255, 255, 220, 0.6) 0%, rgba(255, 230, 150, 0.3) 40%, transparent 70%)",
              }}
            />

            {/* Moon with SVG Mask for Phase Effect */}
            <div className="relative w-full h-full">
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 550 550"
                className="absolute inset-0"
                style={{
                  filter:
                    moonScale > 1
                      ? "brightness(1.15) contrast(1.08)"
                      : "brightness(1.1) contrast(1.05)",
                }}
              >
                <defs>
                  {/* Enhanced moon glow */}
                  <radialGradient id="moonGlow">
                    <stop offset="0%" stopColor="rgba(255, 255, 240, 0.15)" />
                    <stop offset="70%" stopColor="rgba(255, 240, 200, 0.05)" />
                    <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
                  </radialGradient>

                  {/* Curved shadow mask for realistic phases */}
                  <mask id="moonPhaseMask">
                    <circle cx="275" cy="275" r="275" fill="white" />
                    <motion.ellipse
                      cx={smoothShadowX}
                      cy="275"
                      rx="310"
                      ry="275"
                      fill="black"
                    />
                  </mask>

                  {/* Clip to keep everything circular */}
                  <clipPath id="circleClip">
                    <circle cx="275" cy="275" r="275" />
                  </clipPath>
                </defs>

                {/* Base Moon Image with realistic texture */}
                <image
                  href={MOON_IMAGE}
                  width="550"
                  height="550"
                  clipPath="url(#circleClip)"
                  mask="url(#moonPhaseMask)"
                />

                {/* Subtle rim lighting effect */}
                <circle
                  cx="275"
                  cy="275"
                  r="275"
                  fill="url(#moonGlow)"
                  clipPath="url(#circleClip)"
                  style={{ pointerEvents: "none" }}
                />

                {/* Moon edge highlight */}
                <circle
                  cx="275"
                  cy="275"
                  r="273"
                  fill="none"
                  stroke="rgba(255, 255, 240, 0.08)"
                  strokeWidth="3"
                />
              </svg>

              {/* Enhanced depth shadow */}
              <motion.div
                className="absolute inset-0 rounded-full pointer-events-none"
                animate={{
                  boxShadow:
                    moonScale > 1
                      ? "inset 0 0 60px rgba(0, 0, 0, 0.4), 0 0 120px 25px rgba(255, 255, 200, 0.35)"
                      : "inset 0 0 40px rgba(0, 0, 0, 0.3), 0 0 100px 20px rgba(255, 255, 200, 0.25)",
                }}
                transition={{ duration: 1 }}
              />
            </div>
          </div>
        </motion.div>

        {/* Reveal Switch Button - Bottom Right */}
        {!animationStarted && (
          <motion.button
            onClick={handleRevealClick}
            className="absolute bottom-12 right-12 group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="relative">
              {/* Button glow */}
              <div className="absolute inset-0 bg-[#D4AF37] rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity" />

              {/* Button body */}
              <div className="relative bg-gradient-to-br from-[#D4AF37] to-[#FFD700] px-8 py-4 rounded-full shadow-2xl border border-[#FFD700]/30">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-white" />
                  <span className="text-white font-medium tracking-wide">
                    Reveal Ramadan Moon
                  </span>
                </div>
              </div>

              {/* Animated ring around button */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-[#FFD700]/50"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
            </div>
          </motion.button>
        )}

        {/* Celebration Overlay */}
        <AnimatePresence>
          {showCelebration && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 flex flex-col items-center justify-center z-30 bg-black/40 backdrop-blur-md"
            >
              {/* Floating Confetti */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(100)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute"
                    initial={{
                      top: "-10%",
                      left: `${Math.random() * 100}%`,
                      rotate: Math.random() * 360,
                    }}
                    animate={{
                      top: "120%",
                      left: `${Math.random() * 100}%`,
                      rotate: [Math.random() * 360, Math.random() * 720 + 360],
                      x: [0, (Math.random() - 0.5) * 100],
                    }}
                    transition={{
                      duration: Math.random() * 4 + 3,
                      repeat: Infinity,
                      ease: "linear",
                      delay: Math.random() * 2,
                    }}
                  >
                    <div
                      className="rounded-sm"
                      style={{
                        width: Math.random() > 0.5 ? "12px" : "8px",
                        height: Math.random() > 0.5 ? "12px" : "8px",
                        backgroundColor: [
                          "#D4AF37",
                          "#FFD700",
                          "#FFFFFF",
                          "#FFA500",
                          "#F0E68C",
                        ][Math.floor(Math.random() * 5)],
                        opacity: Math.random() * 0.5 + 0.5,
                      }}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Glowing Particles */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(40)].map((_, i) => (
                  <motion.div
                    key={`particle-${i}`}
                    className="absolute w-2 h-2 rounded-full bg-[#FFD700]"
                    initial={{
                      x: "50vw",
                      y: "50vh",
                      scale: 0,
                      opacity: 0,
                    }}
                    animate={{
                      x: `${Math.random() * 100}vw`,
                      y: `${Math.random() * 100}vh`,
                      scale: [0, Math.random() + 0.5, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: Math.random() * 3 + 2,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                      ease: "easeOut",
                    }}
                    style={{
                      filter: "blur(1px)",
                      boxShadow: "0 0 10px #FFD700",
                    }}
                  />
                ))}
              </div>

              {/* Islamic Geometric Pattern */}
              <div
                className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 0L80 40L40 80L0 40z M40 20L20 40L40 60L60 40z' fill='%23D4AF37' fill-opacity='0.6'/%3E%3C/svg%3E")`,
                  backgroundSize: "40px 40px",
                }}
              />

              {/* Main Celebration Content */}
              <motion.div
                initial={{ scale: 0.7, y: 40, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                transition={{
                  delay: 0.4,
                  type: "spring",
                  stiffness: 120,
                  damping: 15,
                }}
                className="text-center relative z-40"
              >
                {/* Arabic Calligraphy */}
                <motion.h1
                  className="text-8xl md:text-[10rem] font-arabic text-[#D4AF37] mb-8 drop-shadow-2xl"
                  animate={{
                    textShadow: [
                      "0 0 30px rgba(212, 175, 55, 0.6), 0 0 60px rgba(255, 215, 0, 0.4)",
                      "0 0 50px rgba(212, 175, 55, 0.9), 0 0 80px rgba(255, 215, 0, 0.6)",
                      "0 0 30px rgba(212, 175, 55, 0.6), 0 0 60px rgba(255, 215, 0, 0.4)",
                    ],
                  }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                >
                  رمضان مبارك
                </motion.h1>

                {/* English Text */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="text-3xl md:text-5xl text-white font-serif tracking-[0.35em] uppercase mb-6"
                  style={{
                    textShadow: "0 0 20px rgba(255, 255, 255, 0.5)",
                  }}
                >
                  Ramadan Mubarak
                </motion.p>

                {/* Decorative line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1, duration: 1 }}
                  className="w-80 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto"
                />

                {/* Subtitle */}
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  className="text-white/70 text-lg mt-6 font-light tracking-wider"
                >
                  May this blessed month bring peace and prosperity
                </motion.p>
              </motion.div>

              {/* Radiating light beams */}
              {[...Array(16)].map((_, i) => (
                <motion.div
                  key={`beam-${i}`}
                  className="absolute w-1 bg-gradient-to-t from-[#D4AF37]/0 via-[#D4AF37]/30 to-[#D4AF37]/0"
                  style={{
                    height: "40vh",
                    left: "50%",
                    top: "50%",
                    transformOrigin: "center top",
                    transform: `rotate(${(i / 16) * 360}deg)`,
                  }}
                  animate={{
                    opacity: [0, 0.6, 0],
                    scaleY: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.1,
                    ease: "easeInOut",
                  }}
                />
              ))}

              {/* Glowing orbs around text */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={`orb-${i}`}
                  className="absolute w-4 h-4 rounded-full bg-[#D4AF37]"
                  animate={{
                    x: [0, Math.cos((i / 8) * Math.PI * 2) * 250],
                    y: [0, Math.sin((i / 8) * Math.PI * 2) * 250],
                    opacity: [0, 0.8, 0],
                    scale: [0, 2, 0],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    delay: i * 0.15,
                    ease: "easeOut",
                  }}
                  style={{
                    left: "50%",
                    top: "50%",
                    filter: "blur(2px)",
                    boxShadow: "0 0 20px #D4AF37",
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Playfair+Display:wght@300;400&display=swap');
        
        .font-arabic {
          font-family: 'Amiri', serif;
          font-weight: 700;
          line-height: 1.2;
        }
        
        body {
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }
      `}</style>
    </div>
  );
}
