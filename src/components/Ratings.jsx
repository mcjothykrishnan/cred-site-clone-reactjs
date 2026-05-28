import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Smartphone, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Ratings() {
  const [activeSlide, setActiveSlide] = useState(0);
  
  // Stat counters
  const [memberCount, setMemberCount] = useState(0);
  const [appStoreRating, setAppStoreRating] = useState(0.0);
  const [playStoreRating, setPlayStoreRating] = useState(0.0);

  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    // Animate Member Count up to 15 (Million)
    let memberStart = 0;
    const memberEnd = 15;
    const memberDuration = 1500;
    const memberStep = (memberEnd / memberDuration) * 30;
    
    // Animate App Store Rating up to 4.8
    let asStart = 0.0;
    const asEnd = 4.8;
    
    // Animate Play Store Rating up to 4.7
    let psStart = 0.0;
    const psEnd = 4.7;

    const timer = setInterval(() => {
      // Members
      memberStart += memberStep;
      if (memberStart >= memberEnd) {
        setMemberCount(memberEnd);
      } else {
        setMemberCount(Math.ceil(memberStart));
      }

      // App Store
      asStart += (asEnd / (memberDuration / 30));
      if (asStart >= asEnd) {
        setAppStoreRating(asEnd);
      } else {
        setAppStoreRating(parseFloat(asStart.toFixed(1)));
      }

      // Play Store
      psStart += (psEnd / (memberDuration / 30));
      if (psStart >= psEnd) {
        setPlayStoreRating(psEnd);
        clearInterval(timer);
      } else {
        setPlayStoreRating(parseFloat(psStart.toFixed(1)));
      }
    }, 30);

    return () => clearInterval(timer);
  }, [isInView]);

  const testimonials = [
    {
      name: "Rohan Sen",
      score: "795",
      quote: "the UI is incredibly premium. bill payments settle in literally 2 seconds, and the cashback scratch cards make paying bills feel like a reward rather than a chore.",
      designation: "Product Designer"
    },
    {
      name: "Sarah Jenkins",
      score: "812",
      quote: "never missed a payment since installing CRED. The protection engine alerts me to hidden card charges and late due dates days before they even happen. Truly indispensable.",
      designation: "VP of Operations"
    },
    {
      name: "Aditya Verma",
      score: "780",
      quote: "I've redeemed over 50,000 coins for Airbnb discounts and Starbucks vouchers. CRED rewards you for doing what you should already be doing—being financially responsible.",
      designation: "Software Architect"
    }
  ];

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="ratings" ref={containerRef} className="py-24 bg-black relative border-b border-cred-border">
      {/* Background radial gradient */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-red-950/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Testimonial Carousel (Col: 6) */}
          <div className="lg:col-span-6 text-left space-y-8 flex flex-col justify-between h-full">
            <div className="space-y-4">
              <span className="text-xs font-black tracking-widest text-cred-pink uppercase bg-cred-pink/10 border border-cred-pink/20 px-3 py-1 rounded">
                MEMBER DIARIES
              </span>
              <h2 className="text-4xl md:text-5xl font-black font-outfit text-white tracking-tight leading-none">
                loved by the <br />financially sound.
              </h2>
            </div>

            {/* Carousel Area */}
            <div className="min-h-[220px] bg-gradient-to-b from-[#121212] to-[#0a0a0a] border border-cred-border rounded-3xl p-8 relative flex flex-col justify-between shadow-2xl mt-6">
              <span className="text-6xl text-cred-border font-serif absolute -top-2 left-6 pointer-events-none select-none">“</span>
              
              <div className="z-10 flex-grow">
                <p className="text-base text-gray-300 font-inter font-light italic leading-relaxed">
                  {testimonials[activeSlide].quote}
                </p>
              </div>

              <div className="z-10 flex justify-between items-end border-t border-cred-border/60 pt-6 mt-6">
                <div>
                  <h4 className="font-extrabold text-white text-sm tracking-wide">{testimonials[activeSlide].name}</h4>
                  <p className="text-xs text-gray-500 mt-0.5">{testimonials[activeSlide].designation}</p>
                </div>
                <div className="bg-cred-green/10 border border-cred-green/20 text-cred-green font-mono text-[9px] font-bold px-2 py-1 rounded">
                  SCORE: {testimonials[activeSlide].score}
                </div>
              </div>
            </div>

            {/* Slider Navigation Controls */}
            <div className="flex gap-4">
              <button 
                onClick={handlePrevSlide}
                className="neopop-btn-dark p-3 rounded-lg flex items-center justify-center border border-white/5"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={16} />
              </button>
              <button 
                onClick={handleNextSlide}
                className="neopop-btn-dark p-3 rounded-lg flex items-center justify-center border border-white/5"
                aria-label="Next testimonial"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Right Column: Animated Stats & Stores (Col: 6) */}
          <div className="lg:col-span-6 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              
              {/* Stat 1: Members */}
              <div className="bg-gradient-to-b from-[#121212] to-[#0a0a0a] border border-cred-border rounded-3xl p-6 text-center space-y-2 shadow-xl">
                <div className="inline-flex p-3 bg-blue-500/10 border border-blue-500/20 text-cred-blue rounded-full">
                  <Smartphone size={24} />
                </div>
                <h3 className="text-4xl md:text-5xl font-black font-outfit text-white tracking-tighter">
                  {memberCount}M+
                </h3>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">
                  active members
                </p>
              </div>

              {/* Stat 2: Security */}
              <div className="bg-gradient-to-b from-[#121212] to-[#0a0a0a] border border-cred-border rounded-3xl p-6 text-center space-y-2 shadow-xl">
                <div className="inline-flex p-3 bg-cred-green/10 border border-cred-green/20 text-cred-green rounded-full">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="text-4xl md:text-5xl font-black font-outfit text-white tracking-tighter">
                  100%
                </h3>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">
                  safe & verified
                </p>
              </div>

            </div>

            {/* Stores Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              
              {/* App Store Rating Badge */}
              <div className="bg-[#0b0b0b] border border-cred-border rounded-2xl p-6 flex flex-col justify-between items-center text-center space-y-4 hover:border-white/10 transition-all">
                <div className="space-y-1">
                  <span className="text-3xl font-black font-outfit text-white">{appStoreRating}</span>
                  <div className="flex items-center gap-1 justify-center text-yellow-500">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={12} className="fill-current" />
                    ))}
                  </div>
                </div>
                <div className="text-center">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">App Store Rating</h4>
                  <p className="text-[10px] text-gray-500 mt-1">1M+ reviews & awards</p>
                </div>
                <a 
                  href="#" 
                  className="neopop-btn-white w-full py-2.5 text-[10px] font-extrabold tracking-widest uppercase flex justify-center items-center gap-1.5"
                >
                  Download App Store
                </a>
              </div>

              {/* Play Store Rating Badge */}
              <div className="bg-[#0b0b0b] border border-cred-border rounded-2xl p-6 flex flex-col justify-between items-center text-center space-y-4 hover:border-white/10 transition-all">
                <div className="space-y-1">
                  <span className="text-3xl font-black font-outfit text-white">{playStoreRating}</span>
                  <div className="flex items-center gap-1 justify-center text-yellow-500">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={12} className="fill-current" />
                    ))}
                  </div>
                </div>
                <div className="text-center">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Play Store Rating</h4>
                  <p className="text-[10px] text-gray-500 mt-1">2M+ reviews & awards</p>
                </div>
                <a 
                  href="#" 
                  className="neopop-btn-dark w-full py-2.5 text-[10px] font-extrabold tracking-widest uppercase flex justify-center items-center gap-1.5"
                >
                  Download Play Store
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
