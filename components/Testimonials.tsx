import React, { useState, useEffect } from 'react';
import type { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'ნინო გ.',
    text: 'Mardieli Group-მა ჩვენი ოცნების სახლი აგვიშენა. ხარისხი, დეტალებისადმი ყურადღება და პროფესიონალიზმი — ყველაფერი უმაღლეს დონეზე იყო.',
    rating: 5,
    project: 'Sairme Hills Botanic',
  },
  {
    id: '2',
    name: 'გიორგი მ.',
    text: 'შესანიშნავი ინვესტიცია აღმოჩნდა. ბინა ვიყიდე დანიბეგაშვილის 2-ში და მთელი პროცესი გამჭვირვალე და სანდო იყო.',
    rating: 5,
    project: 'დანიბეგაშვილის 2',
  },
  {
    id: '3',
    name: 'ეკა თ.',
    text: 'პარნავაზ მეფის 19-ში ცხოვრება ნამდვილი სიამოვნებაა. ლოკაცია, ინფრასტრუქტურა და შენობის ხარისხი — ყველაფერი საუკეთესოა.',
    rating: 5,
    project: 'პარნავაზ მეფის 19',
  },
  {
    id: '4',
    name: 'დავით კ.',
    text: 'ჭელიძის 3-ში ბინა ვიყიდე 2020 წელს. მშენებლობის ხარისხით და კომპანიის მომსახურებით აბსოლუტურად კმაყოფილი ვარ.',
    rating: 5,
    project: 'ჭელიძის 3',
  },
  {
    id: '5',
    name: 'მარიამ ბ.',
    text: 'Twin House-ში ცხოვრება ერთ-ერთი საუკეთესო გადაწყვეტილება იყო. კომპანია ნამდვილად იმსახურებს ნდობას.',
    rating: 5,
    project: 'Twin House',
  },
];

const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
  <div className="flex gap-1">
    {Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-brand' : 'text-dark-400'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <span className="text-brand text-sm font-semibold tracking-widest uppercase">შეფასებები</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3">
            რას ამბობენ <span className="text-gradient">კლიენტები</span>
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative reveal">
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((t) => (
                <div key={t.id} className="w-full flex-shrink-0 px-4">
                  <div className="bg-dark-200 border border-white/5 rounded-2xl p-8 md:p-12 text-center max-w-2xl mx-auto">
                    {/* Quote icon */}
                    <div className="text-brand/30 mb-6">
                      <svg className="w-12 h-12 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
                      </svg>
                    </div>
                    <p className="text-white text-lg md:text-xl leading-relaxed mb-6">{t.text}</p>
                    <StarRating rating={t.rating} />
                    <div className="mt-4">
                      <div className="text-white font-semibold">{t.name}</div>
                      <div className="text-brand text-sm">{t.project}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === current ? 'bg-brand w-8' : 'bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          {/* Arrow buttons */}
          <button
            onClick={() => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length)}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 rounded-full bg-dark-300 border border-white/10 items-center justify-center text-white hover:bg-brand/20 hover:border-brand/30 transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => setCurrent((p) => (p + 1) % testimonials.length)}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 rounded-full bg-dark-300 border border-white/10 items-center justify-center text-white hover:bg-brand/20 hover:border-brand/30 transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
