import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Settings } from "lucide-react";

const PHASES = [
  { key: "full", src: "/moon-full.png" },
  { key: "half-light", src: "/moon-half.png" },
  { key: "half-dark", src: "/moon-dark.png" },
  { key: "crescent", src: "/moon-crescent.png" },
];

const INTRO_SEQUENCE = [
  {
    key: "intro-grow",
    src: "/moon-full.png",
    duration: 9000,
    fromScale: 0.7,
    toScale: 1.6,
    fromZ: -100,
    toZ: 220,
    durationAnim: 9,
  },
  {
    key: "intro-2",
    src: "/moon-half.png",
    duration: 9000,
    fromScale: 0.78,
    toScale: 1.52,
    fromZ: -40,
    toZ: 220,
    durationAnim: 9,
  },
  {
    key: "intro-3",
    src: "/moon-dark.png",
    duration: 9000,
    fromScale: 0.85,
    toScale: 1.7,
    fromZ: -40,
    toZ: 240,
    durationAnim: 9,
  },
  {
    key: "intro-4",
    src: "/moon-crescent.png",
    duration: 9000,
    fromScale: 0.8,
    toScale: 1.6,
    fromZ: -40,
    toZ: 220,
    durationAnim: 9,
  },
];

const SPARKLE_COUNT = 42;

export default function MoonHero() {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [celebrate, setCelebrate] = useState(false);
  const [moonTap, setMoonTap] = useState(false);
  const [gearActive, setGearActive] = useState(false);
  const [toast, setToast] = useState(false);
  const [introStep, setIntroStep] = useState(0);
  const [introActive, setIntroActive] = useState(true);

  const sparkles = useMemo(
    () =>
      Array.from({ length: SPARKLE_COUNT }, (_, index) => {
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const delay = Math.random() * 3;
        const duration = 4 + Math.random() * 6;
        const size = 2 + Math.random() * 3.5;
        return {
          id: index,
          left,
          top,
          delay,
          duration,
          size,
        };
      }),
    []
  );

  useEffect(() => {
    setCelebrate(phaseIndex === 3);
  }, [phaseIndex]);

  useEffect(() => {
    if (!introActive) return;
    const step = INTRO_SEQUENCE[introStep];
    const timeout = window.setTimeout(() => {
      if (introStep < INTRO_SEQUENCE.length - 1) {
        setIntroStep((current) => current + 1);
      } else {
        setIntroActive(false);
        setPhaseIndex(PHASES.length - 1);
      }
    }, step.duration);
    return () => window.clearTimeout(timeout);
  }, [introActive, introStep]);

  const handleClick = () => {
    if (introActive) return;
    setMoonTap(true);
    window.setTimeout(() => setMoonTap(false), 280);
    setPhaseIndex((current) => {
      let next = current + direction;
      if (next > PHASES.length - 1) {
        setDirection(-1);
        next = current - 1;
      } else if (next < 0) {
        setDirection(1);
        next = current + 1;
      }
      return Math.max(0, Math.min(PHASES.length - 1, next));
    });
  };

  const activePhase = PHASES[phaseIndex];
  const isCrescent = activePhase.key === "crescent";
  const introPhase = INTRO_SEQUENCE[introStep];
  const handleGearClick = () => {
    setGearActive(true);
    window.setTimeout(() => setGearActive(false), 500);
    if (phaseIndex !== 0) {
      setPhaseIndex(0);
      setDirection(1);
    }
    setToast(true);
    window.setTimeout(() => setToast(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#000814] via-[#00182f] to-[#000814] relative overflow-hidden">
      <div className="h-screen w-full flex items-center justify-center relative [perspective:1200px]">
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(260)].map((_, i) => (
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
                filter: "blur(0.6px)",
              }}
            />
          ))}
        </div>

        <motion.div
          className={`relative ${isCrescent ? "z-30" : "z-10"}`}
          animate={{
            y: [0, -8, 0],
            scale: [1, 1.02, 1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className="relative w-[70vw] h-[70vw] max-w-[420px] max-h-[420px] md:w-[540px] md:h-[540px] md:max-w-none md:max-h-none cursor-pointer"
            onClick={handleClick}
            onTouchStart={handleClick}
            role="button"
            aria-label="Change Moon Phase"
          >
            <motion.div
              className="absolute inset-0 rounded-full blur-3xl"
              animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.08, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              style={{
                background:
                  "radial-gradient(circle, rgba(255, 240, 200, 0.75) 0%, rgba(255, 225, 170, 0.3) 40%, transparent 70%)",
              }}
            />

            <div className="relative w-full h-full">
              <AnimatePresence mode="wait">
                {introActive ? (
                  <>
                    {introPhase.key === "intro-3" && (
                      <motion.div
                        className="absolute inset-0 rounded-full"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.7 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        style={{
                          background:
                            "radial-gradient(circle, rgba(255,244,210,0.45) 0%, rgba(255,232,170,0.15) 50%, transparent 70%)",
                          filter: "blur(10px)",
                        }}
                      />
                    )}
                    <motion.img
                      key={introPhase.key}
                      src={introPhase.src}
                      alt="Moon phase intro"
                      className="absolute inset-0 w-full h-full object-cover rounded-full"
                      initial={{
                        opacity: 0,
                        scale: introPhase.fromScale,
                        z: introPhase.fromZ,
                      }}
                    animate={{
                      opacity: [0, 1, 1, 0],
                      scale: [
                        introPhase.fromScale,
                        introPhase.toScale,
                        introPhase.fromScale,
                      ],
                      z: [introPhase.fromZ, introPhase.toZ, introPhase.fromZ],
                    }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{
                      duration: introPhase.durationAnim,
                      ease: "easeInOut",
                      times: [0, 0.35, 0.85, 1],
                    }}
                      style={{
                        transformStyle: "preserve-3d",
                        filter:
                          introPhase.key === "intro-3"
                            ? "brightness(1.55) contrast(1.18)"
                            : "brightness(1.22) contrast(1.08)",
                      }}
                    />
                  </>
                ) : (
                  <motion.img
                    key={activePhase.key}
                    src={activePhase.src}
                    alt="Moon phase"
                    className="absolute inset-0 w-full h-full object-cover rounded-full"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{
                      opacity: 1,
                      scale: isCrescent ? 1.06 : 1,
                      rotateX: isCrescent ? 6 : 0,
                      rotateY: isCrescent ? -8 : 0,
                      z: isCrescent ? 60 : 0,
                    }}
                    whileTap={{ scale: isCrescent ? 1.09 : 1.03 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                    style={{
                      filter: isCrescent
                        ? moonTap
                          ? "brightness(1.35) contrast(1.12)"
                          : "brightness(1.22) contrast(1.08)"
                        : moonTap
                          ? "brightness(1.2) contrast(1.08)"
                          : "brightness(1.08) contrast(1.05)",
                      transformStyle: "preserve-3d",
                    }}
                  />
                )}
              </AnimatePresence>

              <div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  boxShadow: isCrescent
                    ? "inset 0 0 35px rgba(0, 0, 0, 0.2), 0 0 140px 24px rgba(255, 240, 200, 0.55)"
                    : "inset 0 0 60px rgba(0, 0, 0, 0.45), 0 0 120px 20px rgba(255, 240, 200, 0.4)",
                }}
              />
            </div>
          </div>
        </motion.div>


        <AnimatePresence>
          {celebrate && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 z-20 flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-[#01061c] via-[#050b2b] to-[#01040f] opacity-60" />
              <div className="absolute inset-0 pointer-events-none">
                {sparkles.map((sparkle) => (
                  <motion.span
                    key={sparkle.id}
                    className="absolute rounded-full bg-white/80"
                    initial={{ opacity: 0.2, scale: 0.6 }}
                    animate={{ opacity: [0.15, 0.9, 0.2], scale: [0.5, 1, 0.7] }}
                    transition={{
                      duration: sparkle.duration,
                      delay: sparkle.delay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    style={{
                      left: `${sparkle.left}%`,
                      top: `${sparkle.top}%`,
                      width: `${sparkle.size}px`,
                      height: `${sparkle.size}px`,
                      boxShadow: "0 0 10px rgba(255,255,255,0.55)",
                    }}
                  />
                ))}
              </div>

              <div className="absolute inset-0 pointer-events-none">
                {sparkles.map((paper) => (
                  <motion.span
                    key={`paper-${paper.id}`}
                    className="absolute rounded-md bg-[#f5d36c]"
                    initial={{ opacity: 0, y: -40 }}
                    animate={{ opacity: [0.2, 0.7, 0.2], y: [0, 120, 260] }}
                    transition={{
                      duration: 6 + (paper.id % 5),
                      delay: paper.delay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    style={{
                      left: `${paper.left}%`,
                      top: `-10%`,
                      width: `${6 + (paper.id % 4)}px`,
                      height: `${10 + (paper.id % 6)}px`,
                      boxShadow: "0 0 12px rgba(245,211,108,0.6)",
                      transform: `rotate(${(paper.id % 8) * 12}deg)`,
                    }}
                  />
                ))}
              </div>

              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute right-[12%] top-[14%] w-40 h-40 md:w-52 md:h-52">
                  <div className="absolute inset-0 rounded-full bg-[#f7e7b7]/70 blur-[1px] opacity-75 shadow-[0_0_40px_rgba(246,230,176,0.35)]" />
                  <div className="absolute left-4 top-2 w-[85%] h-[85%] rounded-full bg-[#030824] opacity-90 blur-[1px]" />
                </div>
              </div>

              <motion.div
                initial={{ y: -120, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 2.8, ease: "easeOut" }}
                className="relative z-50 flex items-center justify-end w-full max-w-5xl px-6"
              >
                <div className="relative flex flex-col items-center">
                  <motion.span
                    className="absolute -top-36 h-36 w-[2px] origin-bottom rounded-full bg-gradient-to-b from-[#e7d9a3] via-[#caa24a] to-[#7a5b1a] opacity-80"
                    animate={{ rotate: [-2, 2, -2] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.div
                    initial={{ y: -12, scale: 0.98 }}
                    animate={{ y: [0, -6, 0], scale: [1, 1.03, 1] }}
                    transition={{
                      duration: 7,
                      repeat: Infinity,
                      ease: "easeInOut",
                      type: "spring",
                      bounce: 0.25,
                    }}
                    className="relative px-6 py-4"
                  >
                    <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,236,190,0.5),rgba(210,160,60,0.08),transparent_70%)] blur-2xl" />
                    <div className="relative font-arabic eid-shimmer text-5xl md:text-7xl lg:text-8xl tracking-wide text-center drop-shadow-[0_0_50px_rgba(255,230,170,0.95)]">
                      <div>عيد</div>
                      <div>مبارك</div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              <motion.button
                type="button"
                aria-label="Settings"
                onClick={handleGearClick}
                className="absolute bottom-6 right-6 z-50"
                whileTap={{ scale: 0.95 }}
              >
                <div
                  className={`relative rounded-full border border-[#f5d36c]/50 bg-black/40 p-3 shadow-[0_0_20px_rgba(245,211,108,0.35)] ${
                    gearActive ? "gear-glow" : ""
                  }`}
                >
                  <Settings className="h-5 w-5 text-[#f5d36c] gear-rotate" />
                </div>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 left-6 z-[120] rounded-full border border-[#f5d36c]/30 bg-black/60 px-4 py-2 text-xs uppercase tracking-[0.3em] text-[#f9e5b3] shadow-[0_0_20px_rgba(245,211,108,0.25)]"
          >
            Gear option clicked
          </motion.div>
        )}
      </AnimatePresence>
      <style>{`
        .eid-shimmer {
          color: #f5d36c;
          background: linear-gradient(110deg, #c9912b, #fff2c2, #f5d36c, #c9912b);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: eidShimmer 7s ease-in-out infinite;
        }
        @keyframes eidShimmer {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        .ramadan-shimmer {
          color: #f5d36c;
          background: linear-gradient(110deg, #c9912b, #fff2c2, #f5d36c, #c9912b);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: ramadanShimmer 7s ease-in-out infinite;
        }
        .gear-rotate {
          animation: gearSpin 9s linear infinite;
          box-shadow: 0 0 18px rgba(245, 211, 108, 0.15);
        }
        .gear-glow {
          box-shadow: 0 0 30px rgba(245, 211, 108, 0.75);
          transform: scale(1.08);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        @keyframes gearSpin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        @keyframes ramadanShimmer {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </div>
  );
}
