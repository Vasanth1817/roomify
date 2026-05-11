import React from "react";

export default function App() {
  const furniture = [
    {
      id: 1,
      name: "Modern Sofa",
      price: "₹25,000",
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Wooden Chair",
      price: "₹8,000",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "Luxury Bed",
      price: "₹40,000",
      image:
        "https://images.unsplash.com/photo-1505693530688-79b2d9092e0f?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-5 border-b border-gray-800">
        <h1 className="text-3xl font-bold text-cyan-400">ROOMIFY</h1>

        <div className="flex gap-8">
          <a href="#home" className="hover:text-cyan-400">
            Home
          </a>
          <a href="#features" className="hover:text-cyan-400">
            Features
          </a>
          <a href="#furniture" className="hover:text-cyan-400">
            Furniture
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="grid md:grid-cols-2 gap-10 items-center px-10 py-20"
      >
        <div>
          <h1 className="text-6xl font-extrabold leading-tight">
            AI + AR
            <span className="text-cyan-400"> Interior </span>
            Planning
          </h1>

          <p className="mt-6 text-gray-300 text-lg leading-8">
            ROOMIFY helps users visualize furniture inside rooms before buying.
            Design your dream room using AI recommendations and immersive 3D
            visualization.
          </p>

          <div className="flex gap-5 mt-8">
            <button className="bg-cyan-400 text-black px-6 py-3 rounded-2xl font-bold hover:scale-105 transition">
              Start Designing
            </button>

            <button className="border border-cyan-400 text-cyan-400 px-6 py-3 rounded-2xl hover:bg-cyan-400 hover:text-black transition">
              Explore Demo
            </button>
          </div>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop"
            alt="Room"
            className="rounded-3xl border border-cyan-500 shadow-2xl"
          />
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="px-10 py-20 bg-zinc-950 text-center"
      >
        <h2 className="text-4xl font-bold text-cyan-400 mb-14">
          Smart Features
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-zinc-900 p-8 rounded-3xl border border-gray-700 hover:border-cyan-400 transition">
            <h3 className="text-2xl font-bold mb-4">AR Visualization</h3>
            <p className="text-gray-300">
              Place furniture virtually inside your room using augmented
              reality.
            </p>
          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl border border-gray-700 hover:border-cyan-400 transition">
            <h3 className="text-2xl font-bold mb-4">AI Suggestions</h3>
            <p className="text-gray-300">
              Get smart furniture recommendations based on room dimensions.
            </p>
          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl border border-gray-700 hover:border-cyan-400 transition">
            <h3 className="text-2xl font-bold mb-4">Budget Estimation</h3>
            <p className="text-gray-300">
              Calculate total furnishing cost automatically.
            </p>
          </div>
        </div>
      </section>

      {/* Furniture Section */}
      <section id="furniture" className="px-10 py-20">
        <h2 className="text-4xl font-bold text-center text-cyan-400 mb-14">
          Furniture Collection
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {furniture.map((item) => (
            <div
              key={item.id}
              className="bg-zinc-900 rounded-3xl overflow-hidden border border-gray-800 hover:border-cyan-400 hover:scale-105 transition"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-64 object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold">{item.name}</h3>

                <p className="text-cyan-400 text-lg mt-2">{item.price}</p>

                <button className="w-full mt-5 bg-cyan-400 text-black py-3 rounded-2xl font-bold hover:bg-cyan-300 transition">
                  View in AR
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Upload Room */}
      <section className="px-10 py-20 bg-zinc-950 text-center">
        <h2 className="text-4xl font-bold text-cyan-400 mb-8">
          Upload Your Room
        </h2>

        <p className="text-gray-300 mb-8">
          Upload a room image and start planning instantly.
        </p>

        <input
          type="file"
          className="bg-zinc-900 border border-cyan-400 p-4 rounded-2xl"
        />
      </section>

      {/* Footer */}
      <footer className="text-center py-8 border-t border-gray-800 text-gray-400">
        © 2026 ROOMIFY — AI Powered Interior Planning
      </footer>
    </div>
  );
}