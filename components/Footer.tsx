import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black/90 border-t border-neon-blue/30 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold neon-text text-neon-blue mb-4">SOULTECH</h3>
            <p className="text-gray-400 text-sm">
              Pioneering the future of gaming experiences with cutting-edge technology and innovation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-neon-blue transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-neon-blue transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-neon-blue transition-colors text-sm">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-neon-blue transition-colors text-sm">
                  Privacy & Data
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-400">
                <a href="mailto:irfan@soultech.live" className="hover:text-neon-blue transition-colors">
                  📧 irfan@soultech.live
                </a>
              </li>
              <li className="text-gray-400">
                <a href="tel:+923084999555" className="hover:text-neon-blue transition-colors">
                  📞 +923084999555
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-neon-blue/20 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} SOULTECH. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}




