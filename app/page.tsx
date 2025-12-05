import Link from 'next/link';

const projects = [
  {
    id: 1,
    title: "Neon Arena",
    description: "A fast-paced multiplayer shooter with cutting-edge graphics and immersive gameplay.",
    category: "FPS",
    image: "🎮",
  },
  {
    id: 2,
    title: "Cyber Quest",
    description: "An open-world RPG set in a dystopian cyberpunk future with deep storytelling.",
    category: "RPG",
    image: "⚔️",
  },
  {
    id: 3,
    title: "Velocity Racing",
    description: "High-speed racing game with realistic physics and stunning visual effects.",
    category: "Racing",
    image: "🏎️",
  },
  {
    id: 4,
    title: "Battle Royale Legends",
    description: "Epic battle royale experience with 100 players competing for victory.",
    category: "Battle Royale",
    image: "🔫",
  },
  {
    id: 5,
    title: "Mystic Realms",
    description: "Fantasy MMORPG with vast worlds to explore and endless adventures.",
    category: "MMORPG",
    image: "🗡️",
  },
  {
    id: 6,
    title: "Space Command",
    description: "Strategic space combat game with fleet management and epic battles.",
    category: "Strategy",
    image: "🚀",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-b from-neon-blue/10 via-transparent to-black"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 neon-text">
              SOULTECH
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Pioneering the future of gaming experiences with cutting-edge technology and innovation
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/about"
                className="px-8 py-3 bg-neon-blue text-black font-semibold rounded-lg hover:bg-neon-cyan transition-all duration-300 glow-effect"
              >
                Learn More
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 neon-border text-neon-blue font-semibold rounded-lg hover:bg-neon-blue/10 transition-all duration-300"
              >
                Get In Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 neon-text">
              Our Gaming Projects
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Explore our portfolio of innovative gaming experiences that push the boundaries of what&apos;s possible
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group relative bg-gradient-to-br from-gray-900 to-black p-6 rounded-lg border border-neon-blue/30 hover:border-neon-blue transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,240,255,0.3)]"
              >
                <div className="text-6xl mb-4 text-center animate-float">{project.image}</div>
                <div className="mb-2">
                  <span className="text-xs text-neon-blue font-semibold uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-neon-blue transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="mt-4 pt-4 border-t border-neon-blue/20">
                  <span className="text-neon-blue text-sm font-semibold group-hover:underline cursor-pointer">
                    View Details →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-neon-blue/10 via-neon-purple/10 to-neon-pink/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Experience the Future?
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Join us in revolutionizing the gaming industry with innovative technology and unforgettable experiences.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-neon-blue text-black font-semibold rounded-lg hover:bg-neon-cyan transition-all duration-300 glow-effect"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
}




