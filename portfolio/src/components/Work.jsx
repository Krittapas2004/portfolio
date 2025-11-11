import React from "react";
import { motion } from "framer-motion";
import exampleImg from "../assets/exmaple.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.3, duration: 0.8, ease: "easeOut" },
  }),
};

export default function Work() {
  const projects = [
    {
      title: "Spotify Visualizer",
      description:
        "A web app for visualizing personalized Spotify data. View your top artists, recently played tracks, and create playlists based on your listening patterns.",
      image: exampleImg,
      featured: true,
    },
    {
      title: "Portfolio Redesign",
      description:
        "A modern portfolio website built with React, Framer Motion, and Tailwind CSS — designed for smooth transitions, gradients, and futuristic aesthetics.",
      image: exampleImg,
    },
    {
      title: "E-commerce Concept",
      description:
        "An interactive shopping experience with advanced filters, motion effects, and an adaptive layout for all devices.",
      image: exampleImg,
    },
  ];

  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center bg-transparent relative overflow-hidden px-6 py-24">
      {/* Floating light background */}
      <motion.div
        className="absolute w-[60rem] h-[60rem] bg-gradient-to-r from-blue-600/20 to-purple-400/20 blur-[120px] rounded-full -z-10 top-0 left-0"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      {/* Header */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-6xl font-light mb-20 text-center relative z-10"
      >
        <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white">
          Featured
        </span>{" "}
        Projects
      </motion.h2>

      {/* Projects */}
      <div className="flex flex-col gap-40 max-w-6xl w-full relative z-10">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            custom={i}
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            className={`flex flex-col md:flex-row items-center gap-10 ${
              i % 2 === 1 ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* Image */}
            <motion.div
              className="relative w-full md:w-1/2 group"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
            >
              <motion.img
                src={project.image}
                alt={project.title}
                className="rounded-xl w-full shadow-[0_0_40px_rgba(168,85,247,0.3)] border border-purple-500/20 group-hover:shadow-[0_0_80px_rgba(147,51,234,0.5)] transition-all duration-500"
              />
            </motion.div>

            {/* Text */}
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="md:w-1/2 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 text-left shadow-[0_0_50px_rgba(147,51,234,0.2)] hover:shadow-[0_0_60px_rgba(147,51,234,0.4)] transition-all"
            >
              <p className="text-sm text-blue-300 mb-2 tracking-widest uppercase">
                Featured Project
              </p>
              <h3 className="text-2xl md:text-3xl font-semibold text-white mb-4">
                {project.title}
              </h3>
              <p className="text-gray-400 leading-relaxed text-base">
                {project.description}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
