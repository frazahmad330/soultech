export default function About() {
  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 neon-text">
            About SOULTECH
          </h1>
          <div className="w-24 h-1 bg-neon-blue mx-auto"></div>
        </div>

        {/* Mission Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6 text-neon-blue">Our Mission</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-4">
            At SOULTECH, we are dedicated to pushing the boundaries of gaming technology and creating 
            immersive experiences that captivate players worldwide. Our mission is to revolutionize 
            the gaming industry through innovation, creativity, and cutting-edge technology.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            We believe that gaming is not just entertainment—it&apos;s an art form that brings people together, 
            tells compelling stories, and creates unforgettable memories. Every project we undertake is 
            crafted with passion, precision, and a vision for the future.
          </p>
        </section>

        {/* Vision Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6 text-neon-blue">Our Vision</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-4">
            We envision a future where gaming experiences are seamlessly integrated into our daily lives, 
            where virtual and augmented realities blend with the physical world, and where technology 
            enables new forms of storytelling and interaction.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            Our goal is to be at the forefront of this transformation, creating games and platforms that 
            not only entertain but also inspire, educate, and connect people across the globe.
          </p>
        </section>

        {/* Values Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6 text-neon-blue">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-900/50 p-6 rounded-lg border border-neon-blue/30">
              <h3 className="text-xl font-semibold mb-3 text-neon-cyan">Innovation</h3>
              <p className="text-gray-400">
                We constantly explore new technologies and methodologies to stay ahead of the curve.
              </p>
            </div>
            <div className="bg-gray-900/50 p-6 rounded-lg border border-neon-blue/30">
              <h3 className="text-xl font-semibold mb-3 text-neon-cyan">Quality</h3>
              <p className="text-gray-400">
                Every detail matters. We strive for excellence in every aspect of our work.
              </p>
            </div>
            <div className="bg-gray-900/50 p-6 rounded-lg border border-neon-blue/30">
              <h3 className="text-xl font-semibold mb-3 text-neon-cyan">Community</h3>
              <p className="text-gray-400">
                Our players are at the heart of everything we do. We build games for and with our community.
              </p>
            </div>
            <div className="bg-gray-900/50 p-6 rounded-lg border border-neon-blue/30">
              <h3 className="text-xl font-semibold mb-3 text-neon-cyan">Integrity</h3>
              <p className="text-gray-400">
                We conduct our business with transparency, honesty, and respect for all stakeholders.
              </p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6 text-neon-blue">Our Team</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-4">
            SOULTECH is powered by a diverse team of talented developers, designers, artists, and visionaries 
            who share a common passion for gaming. Our team brings together years of experience in game 
            development, cutting-edge technology, and creative storytelling.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            We foster a collaborative environment where creativity flourishes, ideas are valued, and innovation 
            is encouraged. Together, we&apos;re building the future of gaming, one project at a time.
          </p>
        </section>

        {/* CTA */}
        <section className="text-center mt-16 p-8 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 rounded-lg border border-neon-blue/30">
          <h2 className="text-2xl font-bold mb-4">Want to Know More?</h2>
          <p className="text-gray-300 mb-6">
            Get in touch with us to learn more about our projects and how we can work together.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-neon-blue text-black font-semibold rounded-lg hover:bg-neon-cyan transition-all duration-300 glow-effect"
          >
            Contact Us
          </a>
        </section>
      </div>
    </div>
  );
}




