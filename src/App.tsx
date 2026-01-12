import { motion } from "motion/react";
import { useEffect, useState } from "react";
import backgroundImg from "./assets/background.png";
import flowerImg from "./assets/flower.png";
import sideFlowerImg from "./assets/side-flower.png";
import starsImg from "./assets/stars.png";
import bbOliPic from "./assets/bb-oli-pic.png";
import ShinyText from "./components/ShinyText";

function App() {
  const [showFullPage, setShowFullPage] = useState(false);
  const [showRsvpInput, setShowRsvpInput] = useState(false);
  const [email, setEmail] = useState("");
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
  const easeInOut: [number, number, number, number] = [0.42, 0, 0.58, 1];
  const floatTransition = { duration: 6, repeat: Infinity, ease: easeInOut };
  const slowFloatTransition = {
    duration: 10,
    repeat: Infinity,
    ease: easeInOut,
  };
  const driftTransition = {
    duration: 24,
    repeat: Infinity,
    ease: easeInOut,
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowFullPage(true);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    let timeoutId: number;
    if (rsvpSubmitted) {
      timeoutId = window.setTimeout(() => {
        setRsvpSubmitted(false);
        setShowRsvpInput(false);
        setEmail("");
      }, 30000);
    }
    return () => window.clearTimeout(timeoutId);
  }, [rsvpSubmitted]);

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setRsvpSubmitted(true);
    }
  };

  return (
    <div className="paper-layout">
      <div className="letter-only">
        <div className="flex h-full w-full items-center justify-center">
          <div className="relative h-44 w-44 sm:h-48 sm:w-48">
            <div className="absolute inset-0 rounded-full border-[6px] border-yellow-500 shadow-lg"></div>
            <div className="absolute inset-2 rounded-full border-[3px] border-yellow-400"></div>
            <div className="absolute inset-5 rounded-full overflow-hidden">
              <img
                src={bbOliPic}
                alt="Photo of Olivia"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-28 h-16">
              <img
                src={flowerImg}
                alt="Floral decoration"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {showFullPage ? (
        <div
          className="full-page relative overflow-hidden"
          style={{ minHeight: "100svh" }}
        >
          <div className="paper-overlay" aria-hidden="true" />
          {/* Watercolor Background Image */}
          <motion.div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${backgroundImg})` }}
            initial={{ scale: 1.02 }}
            animate={{
              scale: [1.02, 1.06, 1.02],
              x: [0, -12, 0],
              y: [0, 10, 0],
            }}
            transition={driftTransition}
          ></motion.div>

          {/* Decorative Stars */}
          <div className="absolute top-10 right-8 md:right-16">
            <motion.img
              src={starsImg}
              alt="Decorative stars"
              className="w-12 h-12 md:w-20 md:h-20"
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -8, 0],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                opacity: { delay: 0.5, duration: 0.6 },
                scale: { delay: 0.5, duration: 0.6 },
                y: floatTransition,
                rotate: { duration: 8, repeat: Infinity, ease: easeInOut },
              }}
            />
          </div>

          <div className="absolute bottom-70 left-6">
            <motion.img
              src={starsImg}
              alt="Decorative stars"
              className="w-10 h-10 md:w-16 md:h-16"
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -10, 0],
                rotate: [0, -6, 6, 0],
              }}
              transition={{
                opacity: { delay: 0.7, duration: 0.6 },
                scale: { delay: 0.7, duration: 0.6 },
                y: { ...floatTransition, duration: 7 },
                rotate: { duration: 9, repeat: Infinity, ease: easeInOut },
              }}
            />
          </div>

          <div className="absolute top-56 right-12 md:right-24">
            <motion.img
              src={starsImg}
              alt="Decorative stars"
              className="w-10 h-10 md:w-16 md:h-16"
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -6, 0],
                rotate: [0, 4, -4, 0],
              }}
              transition={{
                opacity: { delay: 0.9, duration: 0.6 },
                scale: { delay: 0.9, duration: 0.6 },
                y: { ...floatTransition, duration: 6.5 },
                rotate: { duration: 8.5, repeat: Infinity, ease: easeInOut },
              }}
            />
          </div>

          {/* Floral Decorations - Top Right */}
          <div className="absolute -bottom-4 -left-2 w-52 h-52 md:w-80 md:h-80">
            <motion.img
              src={sideFlowerImg}
              alt="Floral decoration"
              className="w-full h-full object-contain"
              initial={{ opacity: 0, x: 50 }}
              animate={{
                opacity: 1,
                x: 0,
                y: [0, 8, 0],
                rotate: [0, 2, -2, 0],
              }}
              transition={{
                opacity: { delay: 0.3, duration: 0.8 },
                x: { delay: 0.3, duration: 0.8 },
                y: slowFloatTransition,
                rotate: { duration: 12, repeat: Infinity, ease: easeInOut },
              }}
            />
          </div>

          <div className="absolute -top-4 -right-2 w-52 h-52 md:w-80 md:h-80 rotate-180">
            <motion.img
              src={sideFlowerImg}
              alt="Floral decoration"
              className="w-full h-full object-contain"
              initial={{ opacity: 0, x: 50 }}
              animate={{
                opacity: 1,
                x: 0,
                y: [0, 8, 0],
                rotate: [0, 2, -2, 0],
              }}
              transition={{
                opacity: { delay: 0.3, duration: 0.8 },
                x: { delay: 0.3, duration: 0.8 },
                y: slowFloatTransition,
                rotate: { duration: 12, repeat: Infinity, ease: easeInOut },
              }}
            />
          </div>

          {/* Main Content Container */}
          <div className="relative z-10 flex h-[100svh] items-start">
            <div className="container mx-auto w-full px-4 h-full">
              {!rsvpSubmitted ? (
                <motion.div
                  className="max-w-2xl mx-auto h-full overflow-y-auto pt-4 pb-24 md:pt-6"
                  animate={{ opacity: rsvpSubmitted ? 0 : 1 }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Hero Section - Opening Invitation */}
                  <motion.div
                    className="text-center mb-6 md:mb-8 mt-10 md:mt-0"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                  >
                    <h1 className="text-[clamp(0.95rem,2.2vw,1.4rem)] font-bold text-gray-700 tracking-wide">
                      PLEASE JOIN US FOR THE
                    </h1>
                    <h2 className="text-[clamp(1.25rem,2.8vw,1.9rem)] font-bold text-gray-800 tracking-wide">
                      BAPTISM OF OUR DAUGHTER
                    </h2>
                  </motion.div>

                  {/* Photo Section with Gold Frame */}
                  <motion.div
                    className="relative mx-auto mb-6 md:mb-8 md:-mt-5"
                    style={{ maxWidth: "300px" }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{
                      opacity: rsvpSubmitted ? 0 : 1,
                      scale: rsvpSubmitted ? 0.8 : 1,
                      y: rsvpSubmitted ? 0 : [0, -6, 0],
                    }}
                    transition={{
                      opacity: rsvpSubmitted
                        ? { duration: 0.3 }
                        : { delay: 0.4, duration: 0.8 },
                      scale: rsvpSubmitted
                        ? { duration: 0.3 }
                        : { delay: 0.4, duration: 0.8 },
                      y: slowFloatTransition,
                    }}
                  >
                    {/* Gold Circle Frame */}
                    <div className="relative aspect-square max-w-[220px] sm:max-w-[240px] md:max-w-[240px] mx-auto">
                      {/* Outer gold ring */}
                      <div className="absolute inset-0 rounded-full border-8 border-yellow-500 shadow-lg"></div>
                      {/* Inner gold ring */}
                      <div className="absolute inset-2 rounded-full border-4 border-yellow-400"></div>

                      {/* Photo placeholder with pink background */}
                      <div className="absolute inset-6 rounded-full overflow-hidden">
                        <img
                          src={bbOliPic}
                          alt="Photo of Olivia"
                          className="h-full w-full object-cover"
                        />
                      </div>

                      {/* Floral decoration at bottom of frame */}
                      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-40 h-20 md:w-48 md:h-24">
                        <motion.img
                          src={flowerImg}
                          alt="Floral decoration"
                          className="w-full h-full object-contain"
                          animate={{ y: [0, 6, 0], rotate: [0, 1.5, -1.5, 0] }}
                          transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: easeInOut,
                          }}
                        />
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    className="text-center relative z-[60]"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                  >
                    <h2 className="text-[clamp(5rem,8.5vw,10rem)] font-script font-[1000] -mb-10 -mt-10 md:-mb-16 md:-mt-16">
                      <ShinyText
                        text="Olivia Lewis"
                        className="text-[clamp(5rem,8.5vw,10rem)] font-script font-[1000]"
                        color="#d14c7b"
                        shineColor="#ffffff"
                      />
                    </h2>
                  </motion.div>

                  {/* Event Details */}
                  <motion.div
                    className="text-center mb-6 md:mb-8 bg-white/40 backdrop-blur-sm rounded-2xl p-4 md:p-6 shadow-lg"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      boxShadow: "0 25px 60px -35px rgba(120, 84, 64, 0.45)",
                    }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                  >
                    <div className="space-y-3">
                      <p className="text-[clamp(1rem,3vw,1.45rem)] font-semibold text-amber-900 tracking-wider">
                        SUNDAY | JANUARY 25 | 12:00 NOON
                      </p>
                      <p className="text-[clamp(0.9rem,2.6vw,1.15rem)] text-gray-700 font-medium -mt-5">
                        Leony's Apartment Labangon, Argao Cebu
                      </p>
                      <div className="h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent my-2"></div>
                      <div className="mt-1 mb-1">
                        <ShinyText
                          text="Ninong & Ninang"
                          className="text-[clamp(1.5rem,4vw,2rem)] font-extrabold tracking-widest uppercase"
                          color="#ec4899"
                          shineColor="#ffffff"
                        />
                      </div>
                    </div>
                  </motion.div>

                  {/* RSVP Section */}
                  <motion.div
                    className="text-center relative z-[70]"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.12))",
                    }}
                    transition={{ delay: 1.0, duration: 0.8 }}
                  >
                    {!showRsvpInput ? (
                      <motion.button
                        onClick={() => setShowRsvpInput(true)}
                        style={{
                          background:
                            "linear-gradient(to right, rgb(251, 113, 133), rgb(236, 72, 153))",
                        }}
                        className="px-8 py-3 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        RSVP Now
                      </motion.button>
                    ) : (
                      <motion.form
                        onSubmit={handleRsvpSubmit}
                        className="max-w-md mx-auto"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                      >
                        <motion.div
                          initial={{ y: -20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.2, duration: 0.4 }}
                          className="space-y-4"
                        >
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                            className="w-full px-6 py-3 rounded-full border-2 border-rose-300 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-200 transition-all duration-300 text-center bg-white/80 backdrop-blur-sm"
                          />
                          <div className="grid grid-cols-3 gap-3 w-full">
                            <motion.button
                              type="button"
                              onClick={() => {
                                setShowRsvpInput(false);
                                setEmail("");
                              }}
                              className="col-span-1 w-full px-2 sm:px-4 py-3 bg-white/90 backdrop-blur-sm border-2 border-rose-200 text-rose-500 font-semibold rounded-full shadow-sm hover:shadow-md hover:bg-white hover:border-rose-300 transition-all duration-300 text-xs sm:text-sm whitespace-nowrap"
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                            >
                              Can't Make It
                            </motion.button>
                            <motion.button
                              type="submit"
                              style={{
                                background:
                                  "linear-gradient(to right, rgb(251, 113, 133), rgb(236, 72, 153))",
                              }}
                              className="col-span-2 w-full px-8 py-3 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                            >
                              Confirm RSVP
                            </motion.button>
                          </div>
                        </motion.div>
                      </motion.form>
                    )}
                  </motion.div>

                  {/* Bottom Floral Decoration */}
                  <motion.div
                    className="mt-6 md:mt-8 flex justify-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
                    transition={{
                      opacity: { delay: 1.2, duration: 0.8 },
                      scale: { delay: 1.2, duration: 0.8 },
                      y: slowFloatTransition,
                    }}
                  >
                    <img
                      src={flowerImg}
                      alt="Floral decoration"
                      className="w-24 h-24 md:w-32 md:h-32 object-contain opacity-80"
                    />
                  </motion.div>
                </motion.div>
              ) : (
                <div className="relative w-full h-full overflow-y-auto overflow-x-hidden">
                  <div className="min-h-full flex flex-col items-center pt-4 pb-[600px] px-4 relative -mt-10 bd:-mt-20">
                    {/* Olivia's Picture - Animated to top center */}
                    <motion.div
                      className="absolute left-1/2 "
                      style={{
                        x: "-50%",
                      }}
                      initial={{
                        top: "50%",
                        y: "-50%",
                        scale: 1,
                        opacity: 0,
                      }}
                      animate={{
                        top: "2rem",
                        y: "0%",
                        scale: 0.4,
                        opacity: 1,
                      }}
                      transition={{
                        duration: 0.8,
                        ease: [0.4, 0, 0.2, 1],
                        opacity: { delay: 0.3, duration: 0.5 },
                      }}
                    >
                      <div className="relative aspect-square w-[220px] sm:w-[240px]">
                        {/* Outer gold ring */}
                        <div className="absolute inset-0 rounded-full border-8 border-yellow-500 shadow-lg"></div>
                        {/* Inner gold ring */}
                        <div className="absolute inset-2 rounded-full border-4 border-yellow-400"></div>

                        {/* Photo */}
                        <div className="absolute inset-6 rounded-full overflow-hidden">
                          <img
                            src={bbOliPic}
                            alt="Photo of Olivia"
                            className="h-full w-full object-cover"
                          />
                        </div>

                        {/* Floral decoration at bottom of frame */}
                        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-40 h-20">
                          <img
                            src={flowerImg}
                            alt="Floral decoration"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </div>
                    </motion.div>

                    {/* Confirmation Text */}
                    <motion.div
                      className="absolute top-[180px] left-1/2 -translate-x-1/2 text-center w-full px-4"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6, duration: 0.6 }}
                    >
                      <h2 className="text-3xl md:text-4xl font-script text-pink-600">
                        Olivia Christening
                      </h2>
                      <p className="text-base md:text-lg text-gray-700 font-light -mt-2">
                        Thank you for confirming
                      </p>
                    </motion.div>

                    {/* Location Information */}
                    <motion.div
                      className="absolute top-[280px] left-1/2 -translate-x-1/2 w-full max-w-md px-4 -mb-10"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8, duration: 0.6 }}
                    >
                      <div className="space-y-4">
                        {/* Ninong and Ninang */}
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-md">
                          <h3 className="text-lg font-semibold text-amber-900 mb-3">
                            For Ninong and Ninang
                          </h3>
                          <div className="rounded-xl overflow-hidden mb-2">
                            <iframe
                              src="https://www.google.com/maps?q=VJJ5+P6W,+Argao,+Cebu&output=embed"
                              width="100%"
                              height="200"
                              style={{ border: 0 }}
                              allowFullScreen
                              loading="lazy"
                              referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                          </div>
                          <p className="text-gray-700 font-medium text-sm">
                            St. Michael the Archangel Parish Church, Argao, Cebu
                          </p>
                          <p className="text-gray-600 text-sm mt-1">
                            10:00 AM | January 25, 2026
                          </p>
                        </div>

                        {/* Guests */}
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-md mb-10">
                          <h3 className="text-lg font-semibold text-amber-900 mb-3">
                            For Guests | Reception
                          </h3>
                          <div className="rounded-xl overflow-hidden mb-2">
                            <iframe
                              src="https://www.google.com/maps?q=VHCQ+887,+Argao,+Cebu&output=embed"
                              width="100%"
                              height="200"
                              style={{ border: 0 }}
                              allowFullScreen
                              loading="lazy"
                              referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                          </div>
                          <p className="text-gray-700 font-medium text-sm">
                            Leony's Apartment, Labangon, Argao, Cebu
                          </p>
                          <p className="text-gray-600 text-sm mt-1">
                            12:00 PM | January 25, 2026
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default App;
