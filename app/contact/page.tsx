'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to a backend
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 neon-text">
            Contact Us
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Have a question or want to work with us? We&apos;d love to hear from you. 
            Send us a message and we&apos;ll respond as soon as possible.
          </p>
          <div className="w-24 h-1 bg-neon-blue mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-bold mb-8 text-neon-blue">Get In Touch</h2>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="text-3xl">📧</div>
                <div>
                  <h3 className="text-lg font-semibold mb-1 text-white">Email</h3>
                  <a 
                    href="mailto:irfan@soultech.live" 
                    className="text-gray-300 hover:text-neon-blue transition-colors"
                  >
                    irfan@soultech.live
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="text-3xl">📞</div>
                <div>
                  <h3 className="text-lg font-semibold mb-1 text-white">Phone</h3>
                  <a 
                    href="tel:+923084999555" 
                    className="text-gray-300 hover:text-neon-blue transition-colors"
                  >
                    +923084999555
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-lg border border-neon-blue/30">
              <h3 className="text-xl font-semibold mb-4 text-neon-cyan">Business Hours</h3>
              <p className="text-gray-300 mb-2">Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p className="text-gray-300 mb-2">Saturday: 10:00 AM - 4:00 PM</p>
              <p className="text-gray-300">Sunday: Closed</p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-bold mb-8 text-neon-blue">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2 text-gray-300">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-900 border border-neon-blue/30 rounded-lg focus:outline-none focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/50 text-white"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2 text-gray-300">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-900 border border-neon-blue/30 rounded-lg focus:outline-none focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/50 text-white"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2 text-gray-300">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-900 border border-neon-blue/30 rounded-lg focus:outline-none focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/50 text-white"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2 text-gray-300">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-gray-900 border border-neon-blue/30 rounded-lg focus:outline-none focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/50 text-white resize-none"
                  placeholder="Your message here..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-3 bg-neon-blue text-black font-semibold rounded-lg hover:bg-neon-cyan transition-all duration-300 glow-effect"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}




