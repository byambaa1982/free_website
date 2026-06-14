import { LangProvider } from './LangContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Projects from './components/Projects'
import Contact from './components/Contact'

export default function App() {
  return (
    <LangProvider>
    <div className="min-h-screen bg-[#080811] text-white overflow-x-hidden">
      {/* Ambient background orbs — fixed so they persist across all sections */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-60 -left-40 w-[750px] h-[750px] rounded-full bg-pink-600/20 blur-[160px]" />
        <div className="absolute top-1/3 -right-32 w-[650px] h-[650px] rounded-full bg-purple-800/25 blur-[160px]" />
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] rounded-full bg-rose-500/15 blur-[130px]" />
      </div>

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Services />
        <Projects />
        <Contact />
      </div>
    </div>
    </LangProvider>
  )
}
