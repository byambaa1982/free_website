const projects = [
  {
    id: 1,
    title: 'Brand Campaign',
    category: 'Branding',
    image: '/coffee.png',
    tags: ['Brand Identity', 'Strategy'],
    wide: true,
  },
  {
    id: 2,
    title: 'App Design',
    category: 'UI/UX',
    image: '/tokyo.png',
    tags: ['Mobile App', 'Figma'],
    wide: false,
  },
  {
    id: 3,
    title: 'Lifestyle Content',
    category: 'Content',
    image: '/lake.png',
    tags: ['Photography', 'Reels'],
    wide: false,
  },
  {
    id: 4,
    title: 'Product Review',
    category: 'Influencer',
    image: '/airport.png',
    tags: ['Review', 'Social Media'],
    wide: false,
  },
  {
    id: 5,
    title: 'Travel Story',
    category: 'Lifestyle',
    image: '/italy.png',
    tags: ['Travel', 'Vlog'],
    wide: true,
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 space-y-3">
          <p className="text-[#e8527a] font-semibold text-sm tracking-widest uppercase">
            Portfolio
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold">
            My Latest <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-gray-500 max-w-md mx-auto leading-relaxed">
            A curated selection of brand strategy, product design, and content
            creation work.
          </p>
        </div>

        {/* Mosaic grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[320px]">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`group relative overflow-hidden rounded-3xl cursor-pointer ${
                project.wide ? 'md:col-span-2' : 'md:col-span-1'
              }`}
            >
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

              {/* Category pill */}
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#e8527a]/90 text-white text-xs font-semibold backdrop-blur-sm shadow-lg">
                {project.category}
              </div>

              {/* Content bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-xl font-bold text-white mb-2">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-full bg-white/15 text-gray-200 backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Border glow on hover */}
              <div className="absolute inset-0 rounded-3xl border border-transparent group-hover:border-[#e8527a]/40 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
