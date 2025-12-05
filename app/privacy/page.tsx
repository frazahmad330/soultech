export default function Privacy() {
  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 neon-text">
            Privacy Policy & User Data
          </h1>
          <p className="text-gray-300 text-lg">
            Last Updated: {new Date().toLocaleDateString()}
          </p>
          <div className="w-24 h-1 bg-neon-blue mx-auto mt-6"></div>
        </div>

        {/* Introduction */}
        <section className="mb-12">
          <p className="text-gray-300 text-lg leading-relaxed">
            At SOULTECH, we are committed to protecting your privacy and ensuring the security of your personal 
            information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
            when you use our gaming services, websites, and applications.
          </p>
        </section>

        {/* Information We Collect */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-neon-blue">Information We Collect</h2>
          
          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-3 text-neon-cyan">Personal Information</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              We may collect personal information that you provide directly to us, including:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
              <li>Name and contact information (email address, phone number)</li>
              <li>Account credentials (username, password)</li>
              <li>Payment information (processed securely through third-party payment processors)</li>
              <li>Profile information and preferences</li>
              <li>Communication records when you contact our support team</li>
            </ul>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-3 text-neon-cyan">Gameplay Data</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              To enhance your gaming experience, we collect gameplay-related information:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
              <li>Game progress, achievements, and statistics</li>
              <li>In-game purchases and transactions</li>
              <li>Player interactions and communications within games</li>
              <li>Device information and technical data</li>
            </ul>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-3 text-neon-cyan">Automatically Collected Information</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              When you use our services, we automatically collect certain information:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
              <li>IP address and location data</li>
              <li>Device type, operating system, and browser information</li>
              <li>Usage patterns and game analytics</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>
          </div>
        </section>

        {/* How We Use Information */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-neon-blue">How We Use Your Information</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            We use the collected information for various purposes:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
            <li>To provide, maintain, and improve our gaming services</li>
            <li>To process transactions and manage your account</li>
            <li>To personalize your gaming experience and recommend content</li>
            <li>To communicate with you about updates, promotions, and support</li>
            <li>To detect and prevent fraud, abuse, and security issues</li>
            <li>To comply with legal obligations and enforce our terms of service</li>
            <li>To conduct research and analytics to improve our services</li>
          </ul>
        </section>

        {/* Data Sharing */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-neon-blue">Data Sharing and Disclosure</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            We do not sell your personal information. We may share your information in the following circumstances:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
            <li>With service providers who assist us in operating our services (under strict confidentiality agreements)</li>
            <li>With other players in multiplayer games (as necessary for gameplay)</li>
            <li>When required by law or to protect our rights and safety</li>
            <li>In connection with a business transfer or merger (with notice to users)</li>
            <li>With your explicit consent</li>
          </ul>
        </section>

        {/* Data Security */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-neon-blue">Data Security</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            We implement industry-standard security measures to protect your information:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
            <li>Encryption of sensitive data in transit and at rest</li>
            <li>Regular security audits and vulnerability assessments</li>
            <li>Access controls and authentication mechanisms</li>
            <li>Secure payment processing through certified providers</li>
            <li>Employee training on data protection and privacy</li>
          </ul>
          <p className="text-gray-300 leading-relaxed mt-4">
            However, no method of transmission over the internet or electronic storage is 100% secure. 
            While we strive to protect your information, we cannot guarantee absolute security.
          </p>
        </section>

        {/* User Rights */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-neon-blue">Your Rights and Choices</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            You have the following rights regarding your personal information:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
            <li><strong>Access:</strong> Request access to your personal data</li>
            <li><strong>Correction:</strong> Request correction of inaccurate information</li>
            <li><strong>Deletion:</strong> Request deletion of your personal data (subject to legal requirements)</li>
            <li><strong>Portability:</strong> Request transfer of your data to another service</li>
            <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
            <li><strong>Account Settings:</strong> Manage your privacy preferences in your account settings</li>
          </ul>
        </section>

        {/* Children's Privacy */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-neon-blue">Children&apos;s Privacy</h2>
          <p className="text-gray-300 leading-relaxed">
            Our services are not intended for children under the age of 13. We do not knowingly collect 
            personal information from children under 13. If we become aware that we have collected 
            information from a child under 13, we will take steps to delete such information promptly. 
            If you believe we have collected information from a child under 13, please contact us immediately.
          </p>
        </section>

        {/* Cookies */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-neon-blue">Cookies and Tracking Technologies</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            We use cookies and similar technologies to enhance your experience, analyze usage patterns, 
            and provide personalized content. You can control cookie preferences through your browser settings, 
            though this may affect certain features of our services.
          </p>
        </section>

        {/* International Transfers */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-neon-blue">International Data Transfers</h2>
          <p className="text-gray-300 leading-relaxed">
            Your information may be transferred to and processed in countries other than your country of 
            residence. These countries may have data protection laws that differ from those in your country. 
            We take appropriate safeguards to ensure your data is protected in accordance with this Privacy Policy.
          </p>
        </section>

        {/* Changes to Policy */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-neon-blue">Changes to This Privacy Policy</h2>
          <p className="text-gray-300 leading-relaxed">
            We may update this Privacy Policy from time to time. We will notify you of any material changes 
            by posting the new Privacy Policy on this page and updating the &quot;Last Updated&quot; date. We encourage 
            you to review this Privacy Policy periodically.
          </p>
        </section>

        {/* Contact */}
        <section className="mb-12 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 p-8 rounded-lg border border-neon-blue/30">
          <h2 className="text-3xl font-bold mb-6 text-neon-blue">Contact Us</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, 
            please contact us:
          </p>
          <div className="space-y-2 text-gray-300">
            <p><strong>Email:</strong> <a href="mailto:irfan@soultech.live" className="text-neon-blue hover:underline">irfan@soultech.live</a></p>
            <p><strong>Phone:</strong> <a href="tel:+923084999555" className="text-neon-blue hover:underline">+923084999555</a></p>
          </div>
        </section>
      </div>
    </div>
  );
}




