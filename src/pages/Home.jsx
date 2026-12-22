import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import doctorImg from "../assets/doctor_no_bg.png";
import VisionHeart from "../components/VisionHeart";

const Home = ({ appState }) => {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [videoEnded, setVideoEnded] = useState(false);

  useEffect(() => {
    if (appState === "complete" && videoRef.current && !videoEnded) {
      videoRef.current.play().catch(() => {});
    }
  }, [appState, videoEnded]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const textX = useTransform(scrollYProgress, [0, 0.18, 0.3], [0, 0, 450], {
    clamp: true,
  });
  const imageX = useTransform(scrollYProgress, [0, 0.18, 0.3], [0, 0, -450], {
    clamp: true,
  });
  const heroOpacity = useTransform(
    scrollYProgress,
    [0, 0.18, 0.28],
    [1, 1, 0],
    {
      clamp: true,
    },
  );
  const heroScale = useTransform(
    scrollYProgress,
    [0, 0.18, 0.28],
    [1, 1, 0.94],
    {
      clamp: true,
    },
  );
  const heroPointerEvents = useTransform(
    scrollYProgress,
    [0.18, 0.24],
    ["auto", "none"],
    { clamp: true },
  );
  const heroVisibility = useTransform(
    scrollYProgress,
    [0.28, 0.29],
    ["visible", "hidden"],
    { clamp: true },
  );

  const visionOpacity = useTransform(
    scrollYProgress,
    [0.28, 0.38, 0.58, 0.66],
    [0, 1, 1, 0],
    { clamp: true },
  );
  const visionY = useTransform(
    scrollYProgress,
    [0.28, 0.38, 0.58, 0.66],
    [60, 0, 0, -60],
    { clamp: true },
  );
  const visionScale = useTransform(
    scrollYProgress,
    [0.28, 0.38, 0.58, 0.66],
    [0.95, 1, 1, 0.95],
    { clamp: true },
  );
  const visionPointerEvents = useTransform(
    scrollYProgress,
    [0.32, 0.38, 0.58, 0.64],
    ["none", "auto", "auto", "none"],
    { clamp: true },
  );
  const visionVisibility = useTransform(
    scrollYProgress,
    [0.27, 0.28, 0.66, 0.67],
    ["hidden", "visible", "visible", "hidden"],
    { clamp: true },
  );

  const servicesY = useTransform(scrollYProgress, [0.64, 0.76], [80, 0], {
    clamp: true,
  });
  const servicesOpacity = useTransform(scrollYProgress, [0.64, 0.76], [0, 1], {
    clamp: true,
  });
  const servicesScale = useTransform(scrollYProgress, [0.64, 0.76], [0.95, 1], {
    clamp: true,
  });
  const servicesPointerEvents = useTransform(
    scrollYProgress,
    [0.66, 0.72],
    ["none", "auto"],
    { clamp: true },
  );
  const servicesVisibility = useTransform(
    scrollYProgress,
    [0.63, 0.64],
    ["hidden", "visible"],
    { clamp: true },
  );

  return (
    <div
      ref={containerRef}
      className={`w-full h-[360vh] transition-opacity duration-700 delay-300 ${
        appState === "complete" ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="sticky top-[80px] h-[calc(100vh-80px)] w-full overflow-hidden flex items-center justify-center">
        <motion.section
          style={{
            opacity: heroOpacity,
            scale: heroScale,
            pointerEvents: heroPointerEvents,
            visibility: heroVisibility,
          }}
          className="absolute inset-0 flex items-center w-full"
        >
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col items-center text-center relative z-10">
            <motion.div style={{ x: textX }}>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-2 leading-tight animate-slide-down">
                Nice To Meet You! I'm
              </h1>
              <p
                className="text-4xl sm:text-6xl font-bold tracking-tight text-[#80ced7] mb-8 leading-tight animate-slide-down"
                style={{ fontFamily: '"Cookie", cursive' }}
              >
                Dr. Saad Asghar
              </p>
            </motion.div>

            <motion.div className="relative mt-4" style={{ x: imageX }}>
              <style>{`
                @keyframes slideUpImage {
                  0% { transform: translateY(100%); opacity: 0; }
                  100% { transform: translateY(0); opacity: 1; }
                }
                .animate-slide-up {
                  transform: translateY(100%);
                  opacity: 0;
                  animation: slideUpImage 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
                  animation-delay: 1s;
                }
                @keyframes slideDownText {
                  0% { transform: translateY(-30px); opacity: 0; }
                  100% { transform: translateY(0); opacity: 1; }
                }
                .animate-slide-down {
                  opacity: 0;
                  animation: slideDownText 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
                }
                @keyframes popInBubble {
                  0% { transform: scale(0.8) translateY(20px); opacity: 0; }
                  100% { transform: scale(1) translateY(0); opacity: 1; }
                }
                .animate-pop-bubble {
                  opacity: 0;
                  animation: popInBubble 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
                  animation-delay: 1.6s;
                }
              `}</style>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#80ced7]/40 blur-3xl rounded-full -z-10"></div>

              <div
                className={`w-72 h-72 sm:w-125 sm:h-125 ${
                  videoEnded ? "bg-[#1A365D]" : "bg-black"
                } border-8 border-white shadow-2xl rounded-full flex flex-col items-center justify-center relative overflow-hidden`}
              >
                {!videoEnded ? (
                  <video
                    ref={videoRef}
                    src="/videos/doctor_hi.mov"
                    autoPlay
                    muted
                    playsInline
                    onEnded={() => setVideoEnded(true)}
                    onError={() => setVideoEnded(true)}
                    className="absolute -bottom-10 sm:-bottom-37 w-180 h-180 object-contain object-bottom animate-slide-up"
                  />
                ) : (
                  <img
                    src={doctorImg}
                    alt="Dr. Saad Asghar"
                    className="absolute -bottom-10 sm:-bottom-40 w-full object-contain object-bottom"
                  />
                )}
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* =========================================
            STAGE 2: VISION & CLINICAL PASSION SECTION (SIDE-BY-SIDE)
        ========================================= */}
        <motion.section
          style={{
            opacity: visionOpacity,
            y: visionY,
            scale: visionScale,
            pointerEvents: visionPointerEvents,
            visibility: visionVisibility,
          }}
          className="absolute inset-0 flex items-center w-full justify-center overflow-y-auto py-6"
        >
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
                <VisionHeart />
                <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/70 backdrop-blur-md border border-[#80ced7]/30 text-gray-500 text-xs font-medium shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#80ced7] animate-pulse" />
                  Interactive 3D Heart • Drag to rotate
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col text-left">
                <h2 className="text-[#80ced7] font-bold tracking-wider uppercase text-sm mb-3">
                  Clinical Philosophy & Future Horizons
                </h2>

                <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1A365D] tracking-tight mb-4 leading-tight">
                  At the{" "}
                  <span className="bg-red-900 bg-clip-text text-transparent">
                    Heart
                  </span>{" "}
                  of Precision Medicine
                </h3>

                <div className="space-y-3.5 text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
                  <p>
                    True diagnostic excellence requires seeing beyond isolated
                    symptoms. Grounded in a deep passion for cardiovascular
                    physiology and systemic diagnostics, my clinical focus is
                    centered on mapping the intricate connections across bodily
                    systems—identifying silent precursors, evaluating
                    hemodynamics, and delivering early, decisive intervention.
                  </p>
                  <p>
                    Looking toward the future of healthcare, my vision is to
                    champion proactive longevity and preventative cardiology. By
                    pairing rigorous evidence-based protocols with empathetic
                    patient collaboration, we transform modern healthcare from
                    reactive disease treatment into a lifelong strategy for
                    vitality and wellness.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-6">
                  <div className="group bg-white/80 backdrop-blur-md rounded-2xl p-3.5 border border-gray-100/90 hover:border-[#80ced7]/50 shadow-xs hover:shadow-md transition-all duration-300">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-7 h-7 rounded-lg bg-[#1A365D] text-[#80ced7] flex items-center justify-center shrink-0">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                          />
                        </svg>
                      </div>
                      <h3 className="text-xs sm:text-sm font-bold text-[#1A365D] group-hover:text-[#80ced7] transition-colors">
                        Cardiovascular Focus
                      </h3>
                    </div>
                    <p className="text-gray-500 text-xs leading-snug">
                      Hemodynamic profiling and early cardiac risk scoring.
                    </p>
                  </div>

                  {/* Pillar 2 */}
                  <div className="group bg-white/80 backdrop-blur-md rounded-2xl p-3.5 border border-gray-100/90 hover:border-[#63C7B2]/50 shadow-xs hover:shadow-md transition-all duration-300">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-7 h-7 rounded-lg bg-[#1A365D] text-[#63C7B2] flex items-center justify-center shrink-0">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M13 10V3L4 14h7v7l9-11h-7z"
                          />
                        </svg>
                      </div>
                      <h3 className="text-xs sm:text-sm font-bold text-[#1A365D] group-hover:text-[#63C7B2] transition-colors">
                        Evidence-Led Care
                      </h3>
                    </div>
                    <p className="text-gray-500 text-xs leading-snug">
                      Translating modern clinical research into treatment.
                    </p>
                  </div>

                  {/* Pillar 3 */}
                  <div className="group bg-white/80 backdrop-blur-md rounded-2xl p-3.5 border border-gray-100/90 hover:border-[#1A365D]/40 shadow-xs hover:shadow-md transition-all duration-300">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-7 h-7 rounded-lg bg-[#1A365D] text-[#CCDBDC] flex items-center justify-center shrink-0">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                          />
                        </svg>
                      </div>
                      <h3 className="text-xs sm:text-sm font-bold text-[#1A365D] group-hover:text-[#80ced7] transition-colors">
                        Future Longevity
                      </h3>
                    </div>
                    <p className="text-gray-500 text-xs leading-snug">
                      Preventative lifestyle plans and patient advocacy.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
        <motion.section
          style={{
            opacity: servicesOpacity,
            y: servicesY,
            scale: servicesScale,
            pointerEvents: servicesPointerEvents,
            visibility: servicesVisibility,
          }}
          className="absolute inset-0 flex items-center w-full"
        >
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-20">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-[#80ced7] font-bold tracking-wider uppercase text-sm mb-3">
                What I Offer
              </h2>
              <h3 className="text-3xl md:text-4xl font-bold text-[#1A365D] mb-6">
                Comprehensive Clinical Services
              </h3>
              <p className="text-gray-600 text-lg">
                Combining a strong clinical diagnostic acumen with the ability
                to make rapid, accurate assessments for better care and better
                value.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="group bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#80ced7]/30 hover:-translate-y-2">
                <div className="w-14 h-14 rounded-2xl bg-[#CCDBDC]/50 flex items-center justify-center mb-6 group-hover:bg-[#80ced7] group-hover:text-white transition-colors duration-300 text-[#1A365D]">
                  <svg
                    className="w-7 h-7"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    ></path>
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-[#1A365D] mb-3">
                  Holistic Diagnosis
                </h4>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Expert clinical evaluations across all bodily systems. I
                  connect the dots between complex symptoms to provide a
                  complete and accurate assessment, rather than focusing on just
                  a single specific system.
                </p>
                <a
                  href="#"
                  className="inline-flex items-center text-[#63C7B2] font-bold hover:text-[#1A365D] transition-colors"
                >
                  Learn more
                  <svg
                    className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    ></path>
                  </svg>
                </a>
              </div>

              {/* Card 2 */}
              <div className="group bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#80ced7]/30 hover:-translate-y-2">
                <div className="w-14 h-14 rounded-2xl bg-[#CCDBDC]/50 flex items-center justify-center mb-6 group-hover:bg-[#80ced7] group-hover:text-white transition-colors duration-300 text-[#1A365D]">
                  <svg
                    className="w-7 h-7"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    ></path>
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-[#1A365D] mb-3">
                  Precision Diagnostics
                </h4>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Exceptional clinical talent and strong diagnostic acumen to
                  rapidly identify and accurately assess a wide variety of
                  complex diseases.
                </p>
                <a
                  href="#"
                  className="inline-flex items-center text-[#63C7B2] font-bold hover:text-[#1A365D] transition-colors"
                >
                  Learn more
                  <svg
                    className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    ></path>
                  </svg>
                </a>
              </div>

              {/* Card 3 */}
              <div className="group bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#80ced7]/30 hover:-translate-y-2">
                <div className="w-14 h-14 rounded-2xl bg-[#CCDBDC]/50 flex items-center justify-center mb-6 group-hover:bg-[#80ced7] group-hover:text-white transition-colors duration-300 text-[#1A365D]">
                  <svg
                    className="w-7 h-7"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    ></path>
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-[#1A365D] mb-3">
                  Preventative Care
                </h4>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Proactive health planning and management to ensure quality
                  without compromise, for long-term well-being.
                </p>
                <a
                  href="#"
                  className="inline-flex items-center text-[#63C7B2] font-bold hover:text-[#1A365D] transition-colors"
                >
                  Learn more
                  <svg
                    className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    ></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Home;
