import React, { useEffect, useState } from 'react';

const Particle: React.FC<{ delay: number; left: string; size: number }> = ({ delay, left, size }) => (
  <div
    className="absolute rounded-full pointer-events-none"
    style={{
      left,
      bottom: '-10px',
      width: `${size}px`,
      height: `${size}px`,
      background: `rgba(219, 106, 39, ${0.15 + Math.random() * 0.2})`,
      animation: `particle-float ${8 + Math.random() * 6}s linear ${delay}s infinite`,
    }}
  />
);

const Hero: React.FC = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const particles = Array.from({ length: 20 }, (_, i) => ({
    delay: Math.random() * 8,
    left: `${Math.random() * 100}%`,
    size: 2 + Math.random() * 4,
  }));

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          data-parallax="0.3"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80')`,
            transform: 'scale(1.1)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/80 via-dark/70 to-dark" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/60 via-transparent to-dark/60" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 z-10 overflow-hidden">
        {particles.map((p, i) => (
          <Particle key={i} {...p} />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        {/* Brand Badge */}
        <div className={`hero-reveal hero-delay-1 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand/30 bg-brand/10 mb-8 ${loaded ? '' : 'opacity-0'}`}>
          <div className="w-2 h-2 rounded-full bg-brand animate-pulse" />
          <span className="text-brand text-sm font-medium tracking-wide">2016 წლიდან</span>
        </div>

        {/* Main Headline */}
        <h1 className={`hero-reveal hero-delay-2 text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black leading-tight mb-6 ${loaded ? '' : 'opacity-0'}`}>
          <span className="text-white">ვაშენებთ</span>
          <br />
          <span className="text-gradient">მომავალს</span>
        </h1>

        {/* Stats Subtitle */}
        <p className={`hero-reveal hero-delay-3 text-lg sm:text-xl text-muted mb-10 tracking-wide ${loaded ? '' : 'opacity-0'}`}>
          <span className="text-white font-semibold">50,000+</span> კვ.მ
          <span className="mx-3 text-brand">•</span>
          <span className="text-white font-semibold">6</span> პროექტი
          <span className="mx-3 text-brand">•</span>
          <span className="text-white font-semibold">500+</span> ოჯახი
        </p>

        {/* CTA Button */}
        <div className={`hero-reveal hero-delay-4 ${loaded ? '' : 'opacity-0'}`}>
          <button
            onClick={scrollToProjects}
            className="group relative px-8 py-4 bg-brand text-white font-semibold text-lg rounded-full transition-all duration-500 hover:bg-brand-light orange-glow orange-glow-hover"
          >
            <span className="relative z-10">პროექტების ნახვა</span>
            <span className="absolute inset-0 rounded-full bg-brand-light opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="absolute bottom-8 left-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer"
        style={{ animation: 'bounce-arrow 2s ease-in-out infinite' }}
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-muted text-xs tracking-widest uppercase">გადაახვიე</span>
        <svg className="w-5 h-5 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark to-transparent z-10" />
    </section>
  );
};

export default Hero;
