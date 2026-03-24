import React, { useRef, useState, useEffect } from 'react';

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

const stats: StatItem[] = [
  { value: 50000, suffix: '+', label: 'კვ.მ აშენებული ფართი' },
  { value: 6, suffix: '', label: 'დასრულებული პროექტი' },
  { value: 500, suffix: '+', label: 'ბედნიერი ოჯახი' },
  { value: 10, suffix: '+', label: 'წელი ბაზარზე' },
  { value: 98, suffix: '%', label: 'კმაყოფილი კლიენტი' },
];

const AnimatedNumber: React.FC<{ value: number; suffix: string }> = ({ value, suffix }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          const duration = 2200;
          const start = performance.now();
          const animate = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 4);
            setCount(Math.floor(value * eased));
            if (p < 1) requestAnimationFrame(animate);
            else setCount(value);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, started]);

  return (
    <span ref={ref} className="text-3xl sm:text-4xl md:text-5xl font-black text-brand">
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const StatsBar: React.FC = () => {
  return (
    <section className="py-16 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-dark-100" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="flex overflow-x-auto gap-8 md:gap-0 md:grid md:grid-cols-5 scrollbar-hide py-4">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex-shrink-0 text-center px-4 md:px-2 reveal stagger-${i + 1}"
            >
              <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              <div className="text-muted text-sm mt-2 whitespace-nowrap">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBar;
