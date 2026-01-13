{
  "name": "jinesh-portfolio",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "14.1.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "framer-motion": "^10.16.4",
    "lucide-react": "^0.344.0"
  }
}
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0b0f1a",
        card: "#111827"
      }
    }
  },
  plugins: []
};
@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  scroll-behavior: smooth;
}

body {
  background: #0b0f1a;
  color: #e5e7eb;
}
import "./globals.css";

export const metadata = {
  title: "Jinesh Nambiar | Lead Software Engineer"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </>
  );
}
export default function Navbar() {
  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 bg-card/80 backdrop-blur px-6 py-3 rounded-full border border-gray-800 z-50">
      <ul className="flex gap-6 text-sm">
        {["Home", "About", "Projects", "Contact"].map(item => (
          <li key={item} className="hover:text-white cursor-pointer">
            <a href={`#${item.toLowerCase()}`}>{item}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Hi, This is <span className="text-white">Jinesh.</span>
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto">
          Lead Software Engineer · Java · AWS · Microservices · FinTech
        </p>

        <div className="mt-6 flex justify-center gap-4">
          <button className="px-5 py-2 bg-white text-black rounded-md">
            View Projects
          </button>
          <button className="px-5 py-2 border border-gray-700 rounded-md">
            Download Resume
          </button>
        </div>
      </motion.div>
    </section>
  );
}
"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-3xl font-semibold mb-6 text-center"
      >
        About Me
      </motion.h2>

      <p className="text-gray-400 leading-relaxed text-center">
        13+ years of experience designing and building scalable enterprise
        platforms across banking, healthcare, and fintech using Java,
        Microservices, and AWS.
      </p>
    </section>
  );
}
export default function Skills() {
  const skills = [
    "Java", "Spring Boot", "AWS", "Kafka", "Microservices",
    "Docker", "Kubernetes", "React", "SQL"
  ];

  return (
    <section className="py-20 max-w-6xl mx-auto px-6">
      <h2 className="text-3xl font-semibold mb-10 text-center">Skills</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {skills.map(skill => (
          <div key={skill} className="bg-card border border-gray-800 p-4 rounded-xl text-center">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Experience() {
  return (
    <section className="py-20 max-w-6xl mx-auto px-6">
      <h2 className="text-3xl font-semibold mb-10 text-center">Experience</h2>

      <div className="space-y-6">
        <div className="bg-card p-6 rounded-xl border border-gray-800">
          <h3 className="font-semibold">Lead Software Engineer</h3>
          <p className="text-sm text-gray-400">FinTech / Banking</p>
          <p className="text-gray-400 mt-2">
            Architected microservices, AWS cloud platforms, and high-scale systems.
          </p>
        </div>
      </div>
    </section>
  );
}
export default function Projects() {
  return (
    <section id="projects" className="py-24 max-w-6xl mx-auto px-6">
      <h2 className="text-3xl font-semibold mb-10 text-center">My Projects</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {["Banking Platform", "Payment System", "Cloud Migration"].map(p => (
          <div key={p} className="bg-card p-6 rounded-xl border border-gray-800">
            <h3 className="font-semibold">{p}</h3>
            <p className="text-gray-400 mt-2">
              Enterprise-grade solution with measurable business impact.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="py-20 text-center">
      <h2 className="text-3xl font-semibold mb-4">Get in Touch</h2>
      <p className="text-gray-400 mb-6">
        Feel free to reach out for opportunities or collaborations.
      </p>
      <div className="flex justify-center gap-4">
        <button className="px-5 py-2 bg-white text-black rounded-md">Email Me</button>
        <button className="px-5 py-2 border border-gray-700 rounded-md">Call Me</button>
      </div>
    </section>
  );
}


