import React, { useRef, useEffect, useState } from 'react';

const CountUp: React.FC<{ target: number; suffix?: string; label: string }> = ({ target, suffix = '', label }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          setStarted(true);
          const duration = 2000;
          const startTime = performance.now();
          const animate = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(target * eased));
            if (progress < 1) requestAnimationFrame(animate);
            else setCount(target);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, started]);

  return (
    <div className="text-center" ref={ref}>
      <div className="text-3xl sm:text-4xl md:text-5xl font-black text-gradient mb-2">
        <span>{count.toLocaleString()}</span>
        <span>{suffix}</span>
      </div>
      <div className="text-muted text-sm">{label}</div>
    </div>
  );
};

const About: React.FC = () => {
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!imageRef.current) return;
      const rect = imageRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const rotateX = ((e.clientY - centerY) / rect.height) * -6;
      const rotateY = ((e.clientX - centerX) / rect.width) * 6;
      imageRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };
    const handleMouseLeave = () => {
      if (imageRef.current) imageRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <span className="text-brand text-sm font-semibold tracking-widest uppercase">ჩვენს შესახებ</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3">
            ხარისხი და <span className="text-gradient">ნდობა</span>
          </h2>
        </div>

        {/* Split Layout */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          {/* Text - Left */}
          <div className="reveal-left">
            <p className="text-muted text-lg leading-relaxed mb-6">
              <span className="text-white font-semibold">Mardieli Group</span> — ქართული პრემიუმ კლასის სამშენებლო
              და დეველოპერული კომპანია, რომელიც 2016 წლიდან ქმნის უმაღლესი ხარისხის საცხოვრებელ სივრცეებს.
            </p>
            <p className="text-muted text-lg leading-relaxed mb-6">
              ჩვენი გუნდი აერთიანებს გამოცდილ არქიტექტორებს, ინჟინრებს და დიზაინერებს, რომლებიც ყველა პროექტში
              ინვესტირებენ პროფესიონალიზმს, ინოვაციასა და გულწრფელ ზრუნვას.
            </p>
            <p className="text-muted text-lg leading-relaxed mb-8">
              50,000 კვ.მ-ზე მეტი აშენებული ფართი, 6 წარმატებული პროექტი და 500-ზე მეტი ბედნიერი ოჯახი — ეს
              ციფრები ჩვენი გუნდის ერთგულების საზომია.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-0.5 bg-brand" />
              <span className="text-brand font-medium">2016 წლიდან თქვენს გვერდით</span>
            </div>
          </div>

          {/* Image - Right with tilt */}
          <div className="reveal-right">
            <div
              ref={imageRef}
              className="relative rounded-2xl overflow-hidden transition-transform duration-300 ease-out"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80"
                alt="Mardieli Group Building"
                className="w-full h-[400px] md:h-[500px] object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-dark/80 backdrop-blur-md border border-white/10">
                  <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-sm text-white">ახალი პროექტი — Mardieli Rustavi</span>
                </div>
              </div>
              {/* Decorative corner */}
              <div className="absolute top-4 right-4 w-16 h-16 border-t-2 border-r-2 border-brand rounded-tr-lg" />
              <div className="absolute bottom-4 left-4 w-16 h-16 border-b-2 border-l-2 border-brand rounded-bl-lg" />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 reveal">
          <CountUp target={50000} suffix="+" label="კვ.მ აშენებული" />
          <CountUp target={6} suffix="" label="დასრულებული პროექტი" />
          <CountUp target={500} suffix="+" label="ბედნიერი ოჯახი" />
          <CountUp target={10} suffix="+" label="წლიანი გამოცდილება" />
        </div>
      </div>
    </section>
  );
};

export default About;
