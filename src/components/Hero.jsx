const badges = [
  {
    icon: '🎨',
    title: 'UI/UX Design',
    sub: 'Figma Expert',
    className: 'top-6 -left-12',
    delay: '0s',
  },
  {
    icon: '📱',
    title: 'Social Media',
    sub: '100K+ Followers',
    className: '-top-4 -right-8',
    delay: '1.5s',
  },
  {
    icon: '⭐',
    title: '5.0 Rating',
    sub: 'Top Creator',
    className: 'bottom-28 -left-14',
    delay: '2s',
  },
  {
    icon: '🚀',
    title: 'Brand Expert',
    sub: '120+ Projects',
    className: 'bottom-10 -right-10',
    delay: '0.8s',
  },
]

const stats = [
  { num: '5+', label: 'Years Exp.' },
  { num: '120+', label: 'Projects' },
  { num: '50+', label: 'Clients' },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-6 md:px-16 pt-28 pb-16"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">

          {/* ── Left Content ── */}
          <div className="flex-1 space-y-7 text-center lg:text-left">
            {/* Availability badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-gray-300">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Available for freelance work
            </div>

            {/* Headline */}
            <div>
              <p className="text-gray-400 text-lg font-medium mb-1">Hi, I am</p>
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-[1.05] tracking-tight">
                <span className="text-gradient">Tulga Erdene</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 font-semibold mt-3">
                Product Designer &amp; Social Influencer
              </p>
            </div>

            {/* Description */}
            <p className="text-gray-500 text-base md:text-lg leading-relaxed max-w-md mx-auto lg:mx-0">
              With 5+ years experience creating digital products, content, and
              personal brand experiences that captivate and convert.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <a
                href="#contact"
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#e8527a] to-[#f97316] text-white font-semibold text-sm tracking-wide shadow-lg shadow-[#e8527a]/30 hover:shadow-xl hover:shadow-[#e8527a]/50 hover:-translate-y-0.5 transition-all duration-300"
              >
                Hire Me ✦
              </a>
              <a
                href="#contact"
                className="px-8 py-3.5 rounded-full border border-white/20 text-white font-semibold text-sm tracking-wide hover:bg-white/5 hover:-translate-y-0.5 transition-all duration-300"
              >
                Contact
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-10 sm:gap-14 pt-2 justify-center lg:justify-start">
              {stats.map(({ num, label }) => (
                <div key={label} className="text-center lg:text-left">
                  <div className="text-3xl font-extrabold text-gradient">{num}</div>
                  <div className="text-xs text-gray-500 mt-1 font-medium">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right — Portrait ── */}
          <div className="flex-1 flex justify-center relative mt-8 lg:mt-0">
            {/* Glow behind portrait */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[360px] h-[360px] rounded-full bg-[#e8527a]/20 blur-[110px]" />
            </div>

            {/* Portrait frame */}
            <div className="relative w-[270px] h-[370px] md:w-[310px] md:h-[420px]">
              <div
                className="w-full h-full rounded-[44px] overflow-hidden"
                style={{
                  boxShadow:
                    '0 0 0 1px rgba(255,255,255,0.08), 0 30px 80px rgba(0,0,0,0.6), 0 0 60px rgba(232,82,122,0.18)',
                }}
              >
                <img
                  src="/hero.png"
                  alt="Tulga Erdene"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating badges */}
              {badges.map((badge) => (
                <div
                  key={badge.title}
                  className={`absolute ${badge.className} glass rounded-2xl px-3 py-2.5 flex items-center gap-2.5 shadow-xl animate-float`}
                  style={{ animationDelay: badge.delay }}
                >
                  <span className="text-xl leading-none">{badge.icon}</span>
                  <div>
                    <div className="text-xs font-bold text-white leading-tight">
                      {badge.title}
                    </div>
                    <div className="text-[10px] text-gray-400 leading-tight">
                      {badge.sub}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
