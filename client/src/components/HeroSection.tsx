import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Lightbulb, PenTool, Hammer, Rocket } from "lucide-react";
import heroImage1 from "@assets/Untitled-1-Recoveredsss_1759615384499.png";
import heroImage2 from "@assets/Untitled-1-Recoveredss_1759603757060.png";
import heroImage3 from "@assets/Untitled-1-Recoveredvdcd_1759616361881.png";
import heroImage4 from "@assets/saeqw_1759620694130.png";

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-rotate slides every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleJoinNowClick = () => {
    document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' });
  };

  const steps = [
    {
      icon: Lightbulb,
      title: "Identify Problems",
      subtitle: "Think Big"
    },
    {
      icon: PenTool,
      title: "Design Solutions",
      subtitle: "Create Plans"
    },
    {
      icon: Hammer,
      title: "Build Prototypes",
      subtitle: "Make It Real"
    },
    {
      icon: Rocket,
      title: "Launch Products",
      subtitle: "Share Ideas"
    }
  ];

  const totalSlides = 4;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  return (
    <section 
      id="home"
      className="relative h-[500px] sm:h-[500px] lg:h-[550px] w-full flex items-center overflow-visible pb-0"
      data-testid="section-hero"
    >
      {/* Background Images - Crossfade effect */}
      <div 
        className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
        style={{
          backgroundImage: `url(${heroImage1})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: currentSlide === 0 ? 1 : 0
        }}
      />
      <div 
        className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
        style={{
          backgroundImage: `url(${heroImage2})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: currentSlide === 1 ? 1 : 0
        }}
      />
      <div 
        className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
        style={{
          backgroundImage: `url(${heroImage3})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: currentSlide === 2 ? 1 : 0
        }}
      />
      <div 
        className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
        style={{
          backgroundImage: `url(${heroImage4})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: currentSlide === 3 ? 1 : 0
        }}
      />

      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center bg-black/30 hover:bg-black/50 text-white transition-colors"
        data-testid="button-prev-slide"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center bg-black/30 hover:bg-black/50 text-white transition-colors"
        data-testid="button-next-slide"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
      
      {/* Content - Slide 1 */}
      {currentSlide === 0 && (
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-12 lg:px-16 flex items-center justify-center sm:justify-start text-center sm:text-left">
          <div className="max-w-2xl">
            <motion.p 
              className="text-white text-sm sm:text-base mb-2 sm:mb-3 font-normal"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              The Best Innovation Training Program
            </motion.p>
            <div className="mb-4 sm:mb-5">
              <motion.div 
                className="bg-secondary inline-block px-4 py-2 sm:px-6 sm:py-4"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                <h1 className="text-white text-2xl sm:text-4xl lg:text-5xl font-bold leading-tight" style={{ fontFamily: 'Georgia, serif' }} data-testid="text-hero-title">
                  Inventing Today<br />with Morris Mbetsa
                </h1>
              </motion.div>
            </div>
            <motion.button 
              className="bg-white text-primary hover:bg-gray-100 font-semibold text-sm sm:text-base px-8 py-3 transition-colors duration-300"
              onClick={handleJoinNowClick}
              data-testid="button-join-now"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Register Now
            </motion.button>
          </div>
        </div>
      )}

      {/* Content - Slide 2 */}
      {currentSlide === 1 && (
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-12 lg:px-16 flex items-center justify-center sm:justify-end text-center sm:text-left">
          <div className="max-w-2xl">
            <motion.p 
              className="text-secondary text-xs sm:text-sm mb-2 font-semibold uppercase tracking-wider"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
                Our Vision
            </motion.p>
            <div className="mb-5">
              <motion.div 
                className="bg-secondary inline-block px-4 py-2 sm:px-6 sm:py-4"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                <h1 className="text-white text-2xl sm:text-4xl lg:text-5xl font-bold leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                  Build an Africa That<br />Creates Technology
                </h1>
              </motion.div>
            </div>
            <motion.p 
              className="text-white text-sm sm:text-base lg:text-lg leading-relaxed mb-6 max-w-xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              We connect young learners with real experts — engineers, makers, and innovators to solve problems and create solutions through hands-on learning.
            </motion.p>
            <motion.button 
              className="bg-white text-primary hover:bg-gray-100 font-semibold text-sm sm:text-base px-8 py-3 transition-colors duration-300"
              onClick={handleJoinNowClick}
              data-testid="button-join-now-slide2"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              Be Part of This Movement
            </motion.button>
          </div>
        </div>
      )}

      {/* Content - Slide 3 */}
      {currentSlide === 2 && (
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-12 lg:px-16 flex items-center justify-center sm:justify-start text-center sm:text-left">
          <div className="max-w-2xl">
            <motion.p 
              className="text-white text-sm sm:text-base mb-3 font-normal"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Hands-On Learning Experience
            </motion.p>
            <div className="mb-5">
              <motion.div 
                className="bg-secondary inline-block px-4 py-2 sm:px-6 sm:py-4"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                <h1 className="text-white text-3xl sm:text-5xl font-bold leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                  Build Your Future<br />Through Innovation
                </h1>
              </motion.div>
            </div>
            <motion.button 
              className="bg-white text-primary hover:bg-gray-100 font-semibold text-sm sm:text-base px-8 py-3 transition-colors duration-300"
              onClick={handleJoinNowClick}
              data-testid="button-join-now-slide3"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Learn More
            </motion.button>
          </div>
        </div>
      )}

      {/* Content - Slide 4 */}
      {currentSlide === 3 && (
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-12 lg:px-16 flex items-center justify-center sm:justify-end text-center sm:text-left">
          <div className="max-w-2xl">
            <motion.p 
              className="text-white text-sm sm:text-base mb-3 font-normal"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Transform Ideas Into Reality
            </motion.p>
            <div className="mb-5">
              <motion.div 
                className="bg-secondary inline-block px-4 py-2 sm:px-6 sm:py-4"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                <h1 className="text-white text-3xl sm:text-5xl font-bold leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                  Join Our Community<br />of Young Inventors
                </h1>
              </motion.div>
            </div>
            <motion.button 
              className="bg-white text-primary hover:bg-gray-100 font-semibold text-sm sm:text-base px-8 py-3 transition-colors duration-300"
              onClick={handleJoinNowClick}
              data-testid="button-join-now-slide4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Get Started
            </motion.button>
          </div>
        </div>
      )}
    </section>
  );
}
