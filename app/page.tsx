import Image from "next/image"
import ScrollReveal from "../components/ScrollReveal"
import AchievementPhoto from "../components/AchievementPhoto"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-950 relative">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-950/80 backdrop-blur-md border-b border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          <a href="/" className="text-2xl font-bold text-white">rafifernanda</a>
          <ul className="flex items-center gap-6">
            <li>
              <a href="/#about" className="text-gray-300 hover:text-white transition-colors" role="button">About</a>
            </li>
            <li>
              <a href="/#projects" className="text-gray-300 hover:text-white transition-colors" role="button">Projects</a>
            </li>
            <li>
              <a href="/#skills" className="text-gray-300 hover:text-white transition-colors" role="button">Skills</a>
            </li>
            <li>
              <a href="/#contact" className="text-gray-300 hover:text-white transition-colors" role="button">Contact</a>
            </li>
          </ul>
        </div>
      </nav>

      <div className="mt-20 flex flex-col items-center justify-center">
        <p className="eyebrow">CREATIVE ENTREPRENEUR · DIGITAL EXPLORER</p>
        <h1 className="mt-6 text-5xl font-bold text-white tracking-tighter">
          Illustrating
          <span className="text-primary-400">Digital Experiences</span>
        </h1>
        <p className="hero-description mt-6 text-lg text-gray-400">
          I create digital experiences that blend thoughtful
design, creative technology, and a little bit of magic.
        </p>
      </div>
    </main>
  )
}
