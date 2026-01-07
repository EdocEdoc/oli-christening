import { motion } from "motion/react";
import backgroundImg from "./assets/background.png";
import flowerImg from "./assets/flower.png";
import sideFlowerImg from "./assets/side-flower.png";
import starsImg from "./assets/stars.png";
import ShinyText from "./components/ShinyText";

function App() {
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

  return (
    <div className="relative overflow-hidden" style={{ minHeight: "100svh" }}>
      {/* Watercolor Background Image */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImg})` }}
        initial={{ scale: 1.02 }}
        animate={{ scale: [1.02, 1.06, 1.02], x: [0, -12, 0], y: [0, 10, 0] }}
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
          animate={{ opacity: 1, x: 0, y: [0, 8, 0], rotate: [0, 2, -2, 0] }}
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
          animate={{ opacity: 1, x: 0, y: [0, 8, 0], rotate: [0, 2, -2, 0] }}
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
        <div className="container mx-auto w-full px-4 pt-4 pb-2 md:pt-6 md:pb-4 h-full ">
          <div className="max-w-2xl mx-auto md:scale-[0.95] lg:scale-[0.9] h-full">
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
              <h2 className="text-[clamp(1.25rem,2.8vw,1.9rem)] font-bold text-gray-800 mt-2 tracking-wide">
                BAPTISM OF OUR DAUGHTER
              </h2>
            </motion.div>

            {/* Photo Section with Gold Frame */}
            <motion.div
              className="relative mx-auto mb-6 md:mb-8"
              style={{ maxWidth: "300px" }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
              transition={{
                opacity: { delay: 0.4, duration: 0.8 },
                scale: { delay: 0.4, duration: 0.8 },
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
                <div className="absolute inset-6 rounded-full bg-gradient-to-br from-pink-200 to-pink-300 overflow-hidden flex items-center justify-center">
                  <div className="text-center text-gray-500 px-4">
                    <svg
                      className="w-16 h-16 mx-auto mb-2 opacity-50"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <p className="text-sm">Photo of Olivia</p>
                  </div>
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
              <h2 className="text-[clamp(5rem,8.5vw,10rem)] font-script font-[1000] -mb-10 -bt-5">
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
                <div className="h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent my-4"></div>
                <p className="text-[clamp(0.9rem,2.6vw,1.15rem)] text-gray-700 font-medium">
                  NATURES PARK LAMACAN, ARGAO
                </p>
              </div>
            </motion.div>

            {/* Closing Message */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: 0,
                filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.12))",
              }}
              transition={{ delay: 1.0, duration: 0.8 }}
            >
              <p className="text-lg md:text-xl text-gray-700 font-light italic">
                We appreciate your presence!
              </p>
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
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
