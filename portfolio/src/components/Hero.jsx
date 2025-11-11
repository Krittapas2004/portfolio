import React from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center bg-transparent relative overflow-hidden">
      {/* 🔮 Animated background gradient blobs */}
      <motion.div
        className="absolute w-[50rem] h-[50rem] bg-gradient-to-r from-purple-600/30 to-blue-500/30 blur-[120px] rounded-full -z-10"
        animate={{ x: [0, 40, -40, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[40rem] h-[40rem] bg-gradient-to-r from-pink-400/20 to-purple-400/20 blur-[100px] rounded-full -z-10 top-40 right-0"
        animate={{ x: [0, -50, 50, 0], y: [0, 30, -20, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Text */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10"
      >
        <h2 className="text-5xl md:text-6xl font-light leading-tight text-center">
          I specialize in{" "}
          <span className="font-semibold text-blue-400">
            <Typewriter
              words={[
                "problem solving",
                "creative thinking",
                "time management",
                "team collaboration",
                "adaptability",
                "continuous learning",
              ]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={100}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </span>
        </h2>

        <motion.p
          className="mt-8 text-gray-400 text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Designer & Developer based in Thailand.
          <br />
          Passionate about creative design, user experience, and smooth
          interfaces.
        </motion.p>
      </motion.div>

      {/* Floating Down Arrow */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-16 text-gray-400 animate-bounce text-2xl"
      >
        ↓
      </motion.div>
    </section>
  );
}
