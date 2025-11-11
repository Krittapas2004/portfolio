import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  SiReact,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiSvelte,
  SiMysql,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

export default function Info() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("krittapas.chinthumrucks@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const icons = [
    { icon: <SiReact />, color: "#61DBFB" },
    { icon: <SiHtml5 />, color: "#E44D26" },
    { icon: <SiCss3 />, color: "#264DE4" },
    { icon: <SiJavascript />, color: "#F7DF1E" },
    { icon: <SiSvelte />, color: "#FF3E00" },
    { icon: <SiMysql />, color: "#00618A" },
    { icon: <FaJava />, color: "#f89820" },
  ];

  return (
    <section className="min-h-screen flex flex-col items-center text-center bg-transparent relative overflow-hidden pt-32 pb-48">
      {/* Subtle animated background */}
      <motion.div
        className="absolute w-[60rem] h-[60rem] bg-gradient-to-r from-purple-600/10 to-pink-500/10 blur-[120px] rounded-full -z-10"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-6xl font-light leading-tight tracking-tight relative z-10 mb-6"
      >
        About{" "}
        <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
          Me
        </span>
      </motion.h2>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 1 }}
        className="max-w-2xl text-gray-400 text-lg md:text-xl leading-relaxed relative z-10 mb-28"
      >
        I’m{" "}
        <span className="text-white font-medium">Krittapas Chinthumrucks</span>{" "}
        — a frontend designer passionate about crafting visually engaging,
        user-friendly, and smooth digital experiences. Skilled in{" "}
        <span className="text-blue-400">React, Java, HTML, Svelte,</span> and{" "}
        <span className="text-blue-400">SQL</span>. I blend creativity with
        precision to build interfaces that look elegant and feel effortless.
      </motion.p>

      {/* 💫 Orbital Skill Layout */}
      <div className="relative flex justify-center items-center mb-32">
        {/* Center glowing orb */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="relative w-36 h-36 rounded-full bg-purple-600/20 border border-purple-500/50 flex items-center justify-center shadow-[0_0_60px_rgba(168,85,247,0.6)]"
        >
          <motion.span
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
          >
            {"</>"}
          </motion.span>
        </motion.div>

        {/* Orbit Animation - icons upright */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 25,
            ease: "linear",
            repeat: Infinity,
          }}
          className="absolute w-[24rem] h-[24rem] flex justify-center items-center"
        >
          {icons.map((item, index, arr) => (
            <div
              key={index}
              className="absolute text-3xl"
              style={{
                transform: `rotate(${
                  index * (360 / arr.length)
                }deg) translate(10rem) rotate(-${
                  index * (360 / arr.length)
                }deg)`,
                color: item.color,
                filter: "drop-shadow(0 0 6px rgba(255,255,255,0.4))",
              }}
            >
              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 25,
                  ease: "linear",
                  repeat: Infinity,
                }}
              >
                {item.icon}
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Email Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="relative z-10 flex flex-col items-center gap-4 bg-white/5 border border-blue-400/20 
             rounded-2xl px-10 py-8 shadow-[0_0_30px_rgba(59,130,246,0.2)] backdrop-blur-md"
      >
        {/* Header */}
        <h3 className="text-xl md:text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
          Contact Details
        </h3>

        {/* Email Row */}
        <motion.div
          className="px-6 py-3 text-lg text-white bg-gradient-to-r from-blue-500/10 to-purple-500/10 
               border border-blue-400/40 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.3)] 
               backdrop-blur-md flex items-center gap-3"
          whileHover={{
            scale: 1.05,
            boxShadow: "0 0 30px rgba(59,130,246,0.6)",
          }}
          transition={{ type: "spring", stiffness: 150, damping: 12 }}
        >
          <span className="text-blue-300 font-mono">
            krittapas.chinthumrucks@gmail.com
          </span>
          <motion.button
            onClick={handleCopy}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="px-3 py-1 text-sm rounded-full border border-blue-400/50 text-blue-300 
                 hover:text-white hover:bg-blue-500/20 transition-all"
          >
            {copied ? "✅ Copied!" : "📋 Copy"}
          </motion.button>
        </motion.div>

        {/* Extra Info */}
        <div className="flex flex-col items-center gap-2 text-gray-400 text-sm mt-2">
          <p>
            📍 Based in <span className="text-blue-300">Bangkok, Thailand</span>
          </p>
          <p>💼 Open for freelance or full-time opportunities</p>
        </div>

        {/* Small helper text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="text-gray-400 text-sm italic mt-3"
        >
          Click the button to copy my email ✉️
        </motion.p>
      </motion.div>
    </section>
  );
}
