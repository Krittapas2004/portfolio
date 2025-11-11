export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-10 py-6 bg-black/30 backdrop-blur-lg border-b border-white/10">
      <div>
        <h1 className="text-white font-semibold text-lg">
          Krittapas Chinthumrucks
        </h1>
        <p className="text-gray-400 text-sm">Frontend Designer</p>
      </div>
      <nav className="flex gap-6 text-gray-300">
        <button
          onClick={() =>
            document
              .getElementById("work")
              .scrollIntoView({ behavior: "smooth" })
          }
          className="hover:text-white transition-colors"
        >
          Work
        </button>
        <button
          onClick={() =>
            document
              .getElementById("info")
              .scrollIntoView({ behavior: "smooth" })
          }
          className="hover:text-white transition-colors"
        >
          Info
        </button>
      </nav>
    </header>
  );
}
