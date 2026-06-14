const socials = [
  {
    label: 'Instagram',
    href: 'https://instagram.com/tulgaerdene',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/tulgaerdene',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'Behance',
    href: 'https://behance.net/tulgaerdene',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 1.2.836 1.884 2.102 1.884.98 0 1.53-.47 1.735-1.155zM15.973 14h4.952c-.07-1.548-.73-2.326-2.294-2.326-1.422 0-2.404.782-2.658 2.326zM6.178 12.178c.79-.35 1.379-.974 1.379-1.97 0-1.66-1.218-2.703-3.226-2.703H0v9.99h4.457c2.196 0 3.543-1.057 3.543-2.944 0-1.254-.624-2.044-1.822-2.373zm-4.23-3.104h2.31c.767 0 1.237.356 1.237 1.01 0 .688-.47 1.068-1.237 1.068H1.948v-2.078zm2.557 5.668H1.948v-2.283H4.5c.844 0 1.337.393 1.337 1.135 0 .754-.49 1.148-1.332 1.148z" />
      </svg>
    ),
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6 md:px-16">
      <div className="max-w-4xl mx-auto">
        {/* Glass card */}
        <div className="glass rounded-[44px] p-10 md:p-16 text-center relative overflow-hidden">
          {/* Decorative glows inside card */}
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#e8527a]/20 blur-[80px] pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-purple-700/20 blur-[80px] pointer-events-none" />

          <div className="relative space-y-8">
            {/* Header */}
            <div className="space-y-4">
              <p className="text-[#e8527a] font-semibold text-sm tracking-widest uppercase">
                Get In Touch
              </p>
              <h2 className="text-4xl md:text-5xl font-extrabold">
                Let&apos;s <span className="text-gradient">Collaborate</span>
              </h2>
              <p className="text-gray-500 text-base md:text-lg max-w-lg mx-auto leading-relaxed">
                Have a project in mind? I&apos;d love to bring your vision to
                life. Whether it&apos;s brand design, product UI, or content
                creation — let&apos;s talk.
              </p>
            </div>

            {/* Email */}
            <a
              href="mailto:hello@tulgaerdene.com"
              className="inline-flex items-center gap-3 text-base font-semibold text-white hover:text-[#e8527a] transition-colors duration-300 group"
            >
              <span className="w-10 h-10 rounded-full glass flex items-center justify-center text-lg group-hover:bg-[#e8527a]/20 transition-colors duration-300">
                ✉
              </span>
              hello@tulgaerdene.com
            </a>

            {/* Social icons */}
            <div className="flex items-center justify-center gap-3">
              {socials.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-12 h-12 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#e8527a]/20 hover:border-[#e8527a]/40 hover:-translate-y-0.5 transition-all duration-300"
                >
                  {icon}
                </a>
              ))}
            </div>

            {/* CTA button */}
            <div>
              <a
                href="mailto:hello@tulgaerdene.com"
                className="inline-flex items-center gap-3 px-10 py-4 rounded-full bg-gradient-to-r from-[#e8527a] to-[#f97316] text-white font-bold text-base shadow-lg shadow-[#e8527a]/30 hover:shadow-xl hover:shadow-[#e8527a]/50 hover:-translate-y-1 transition-all duration-300"
              >
                Start a Project ✦
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-600 text-sm mt-10">
          © 2024 Tulga Erdene · Crafted with passion ✦
        </p>
      </div>
    </section>
  )
}
