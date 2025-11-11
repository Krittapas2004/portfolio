import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Info from "./components/Info";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-black via-[#020617] to-[#030712] text-white overflow-x-hidden">
      <Hero />
      <Work />
      <Info />
      <Footer />
    </div>
  );
}
