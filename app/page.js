"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="bg-[#0B0C10] text-white">

      {/* HERO SECTION */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-light tracking-wide mb-6"
        >
          Guitar Rite
        </motion.h1>

        <p className="max-w-2xl text-gray-400 text-lg mb-10">
          A structured path to guitar mastery.  
          Weekly live sessions. Performance-driven curriculum.  
          Designed for serious musicians.
        </p>

        <button className="px-10 py-4 bg-yellow-500 text-black rounded-2xl text-sm tracking-wide hover:opacity-90 transition">
          Begin Your Journey
        </button>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-24 px-6 md:px-20 bg-[#111217]">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-light mb-6">
            Modern Discipline. Real Progress.
          </h2>
          <p className="text-gray-400 leading-relaxed">
            Guitar Rite combines structured curriculum, song-based application,
            theory clarity, and performance training into one cohesive system.
            No random YouTube lessons. No guesswork.
            Just deliberate mastery.
          </p>
        </div>
      </section>

      {/* CURRICULUM SECTION */}
      <section className="py-24 px-6 md:px-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          
          {[
            "Foundations",
            "Intermediate Mastery",
            "Advanced Performance"
          ].map((title) => (
            <div
              key={title}
              className="bg-[#151821] p-8 rounded-2xl hover:scale-105 transition duration-300"
            >
              <h3 className="text-xl mb-4">{title}</h3>
              <p className="text-gray-400 text-sm">
                Structured modules, guided practice plans, backing tracks,
                and weekly live refinement sessions.
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* LIVE SESSION SECTION */}
      <section className="py-24 px-6 md:px-20 bg-[#111217] text-center">
        <h2 className="text-3xl md:text-4xl font-light mb-6">
          Weekly Live Sessions
        </h2>
        <p className="text-gray-400 max-w-3xl mx-auto mb-10">
          Every week, we refine technique, correct mistakes,
          and build performance confidence together.
        </p>
        <div className="inline-block bg-[#151821] px-10 py-6 rounded-2xl">
          <p className="text-lg">Saturday · 7 PM IST</p>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section className="py-32 px-6 text-center">
        <div className="max-w-md mx-auto bg-[#151821] p-12 rounded-3xl shadow-2xl">
          <h2 className="text-2xl mb-4">Pro Membership</h2>
          <p className="text-5xl font-light mb-6">
            ₹6000
            <span className="text-lg text-gray-400"> / month</span>
          </p>

          <ul className="text-gray-400 text-sm space-y-3 mb-8">
            <li>✔ Full Course Access</li>
            <li>✔ Weekly Live Session</li>
            <li>✔ Structured Practice System</li>
            <li>✔ Future Tools Access</li>
          </ul>

          <button className="w-full py-4 bg-yellow-500 text-black rounded-2xl hover:opacity-90 transition">
            Join Guitar Rite
          </button>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 text-center border-t border-gray-800">
        <h2 className="text-3xl md:text-4xl font-light mb-6">
          Mastery Is Not Accidental.
        </h2>
        <p className="text-gray-400 mb-10">
          Join Guitar Rite and commit to real growth.
        </p>
        <button className="px-10 py-4 border border-white rounded-2xl hover:bg-white hover:text-black transition">
          Start Now
        </button>
      </section>

    </main>
  );
}
