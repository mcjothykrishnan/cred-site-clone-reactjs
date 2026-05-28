import { motion } from 'framer-motion';
import { Shield, EyeOff, Lock, CheckCircle, Database } from 'lucide-react';

export default function Security() {
  const securityFeatures = [
    {
      icon: <Lock className="text-cred-green" size={24} />,
      title: "256-bit AES encryption",
      description: "your credit card credentials, transactions, and personal details are encrypted using state-of-the-art bank-grade cryptographic protocols."
    },
    {
      icon: <EyeOff className="text-cred-blue" size={24} />,
      title: "zero-fraud guarantee",
      description: "we monitor suspicious login activities, unrecognized billing attempts, and hidden card charges dynamically to shield your account."
    },
    {
      icon: <Database className="text-cred-pink" size={24} />,
      title: "pci-dss level 1 compliance",
      description: "CRED complies with the highest international security standards governing payment processors, ensuring zero compromises in your financial pipelines."
    }
  ];

  return (
    <section id="security" className="py-24 bg-black relative border-b border-cred-border">
      {/* Background glowing circle */}
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-emerald-950/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Security Messaging (Col: 5) */}
          <div className="lg:col-span-5 text-left space-y-8">
            <span className="text-xs font-black tracking-widest text-cred-green uppercase bg-cred-green/10 border border-cred-green/20 px-3 py-1 rounded">
              SECURITY STANDARD
            </span>
            <h2 className="text-4xl md:text-5xl font-black font-outfit text-white tracking-tight leading-none">
              security is not <br />an afterthought.
            </h2>
            <p className="text-lg text-gray-400 font-inter font-light leading-relaxed">
              we value the trust you place in us when connecting your credit cards. CRED is engineered with security at the absolute foundation of our systems.
            </p>

            {/* Micro badges list */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-xs font-semibold text-gray-300">
                <CheckCircle size={16} className="text-cred-green" />
                <span>ISO 27001 CERTIFIED SYSTEMS</span>
              </div>
              <div className="flex items-center gap-3 text-xs font-semibold text-gray-300">
                <CheckCircle size={16} className="text-cred-green" />
                <span>REGULATED DATA PROTECTION PROTOCOLS</span>
              </div>
              <div className="flex items-center gap-3 text-xs font-semibold text-gray-300">
                <CheckCircle size={16} className="text-cred-green" />
                <span>24/7 ADVANCED MULTI-FACTOR AUTHENTICATION</span>
              </div>
            </div>
          </div>

          {/* Right Column: Security Feature Cards (Col: 7) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {securityFeatures.map((feat, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="bg-[#0b0b0b] border border-cred-border rounded-2xl p-6 flex gap-6 items-start text-left hover:border-white/10 transition-colors"
                >
                  <div className="p-3 bg-white/5 border border-white/10 rounded-xl shrink-0">
                    {feat.icon}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold font-outfit text-white uppercase tracking-wider">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed font-light font-inter">
                      {feat.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
