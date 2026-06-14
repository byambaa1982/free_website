const services = [
  {
    emoji: '🎯',
    step: '01',
    title: 'Brand Strategy',
    description:
      'Building compelling visual identities and brand narratives that resonate deeply with your audience and create lasting market presence.',
    tags: ['Identity Design', 'Positioning', 'Storytelling'],
  },
  {
    emoji: '💎',
    step: '02',
    title: 'Product Design',
    description:
      'Creating intuitive, beautiful digital experiences — from early wireframes and interactive prototypes to pixel-perfect UI ready for handoff.',
    tags: ['UI/UX', 'Figma', 'Prototyping'],
  },
  {
    emoji: '📸',
    step: '03',
    title: 'Content Creation',
    description:
      'Producing premium visual content and campaigns that build your personal brand and cultivate an engaged, loyal community across platforms.',
    tags: ['Photography', 'Reels', 'Campaigns'],
  },
]

export default function Services() {
  return (
    <section id="services" className="py-28 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 space-y-3">
          <p className="text-[#e8527a] font-semibold text-sm tracking-widest uppercase">
            What I Do
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold">
            How We <span className="text-gradient">Work</span>
          </h2>
          <p className="text-gray-500 max-w-md mx-auto leading-relaxed">
            A clear, collaborative process designed to deliver premium results
            that elevate your brand.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group glass rounded-3xl p-8 hover:glass-hover transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#e8527a]/10 cursor-pointer"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#e8527a]/20 to-purple-700/20 border border-white/10 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 group-hover:from-[#e8527a]/30 transition-all duration-300">
                {service.emoji}
              </div>

              {/* Step */}
              <span className="text-xs font-mono text-gray-600 tracking-widest">
                {service.step}
              </span>

              <h3 className="text-xl font-bold text-white mt-2 mb-3 group-hover:text-[#e8527a] transition-colors duration-300">
                {service.title}
              </h3>

              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Hover arrow */}
              <div className="mt-6 flex items-center gap-1.5 text-[#e8527a] text-sm font-semibold opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                Learn more <span className="text-base">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
