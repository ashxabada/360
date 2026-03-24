import React from 'react';
import type { TimelineEvent } from '../types';

const events: TimelineEvent[] = [
  { year: '2014', title: 'დაწყება', description: 'სამშენებლო საქმიანობის დაწყება — პირველი პროექტების დაგეგმვა და ბაზრის შესწავლა.' },
  { year: '2016', title: 'კომპანიის დაფუძნება', description: 'Mardieli Group-ის ოფიციალური რეგისტრაცია და პირველი სამშენებლო პროექტის დაწყება.' },
  { year: '2018', title: 'Mardielli House', description: 'კომპანიის სახელობის პირველი მსხვილი საცხოვრებელი პროექტის წარმატებით დასრულება.' },
  { year: '2019', title: 'Twin House', description: 'ორმაგი საცხოვრებელი პროექტის დასრულება — უნიკალური არქიტექტურული კონცეფცია.' },
  { year: '2020', title: 'ჭელიძის 3', description: 'თანამედროვე საცხოვრებელი შენობის ჩაბარება — 100+ ოჯახის ახალი სახლი.' },
  { year: '2021', title: 'პარნავაზ მეფის 19', description: 'ელეგანტური კომპლექსის დასრულება ქალაქის ცენტრში.' },
  { year: '2022', title: 'დანიბეგაშვილის 2', description: 'თბილისის ერთ-ერთი საუკეთესო ლოკაციაზე პროექტის ჩაბარება.' },
  { year: '2023', title: 'Sairme Hills Botanic', description: 'პრემიუმ კლასის კურორტული კომპლექსის დასრულება საირმეში — 50,000+ კვ.მ ნიშნულის გადალახვა.' },
  { year: '2025', title: 'Mardieli Rustavi', description: 'ახალი მასშტაბური პროექტის ანონსი რუსთავში — კომპანიის ახალი თავი.' },
];

const Timeline: React.FC = () => {
  return (
    <section className="py-24 md:py-32 relative bg-dark-100">
      <div className="max-w-5xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20 reveal">
          <span className="text-brand text-sm font-semibold tracking-widest uppercase">ისტორია</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3">
            ჩვენი <span className="text-gradient">გზა</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="timeline-line relative">
          {events.map((event, i) => {
            const isLeft = i % 2 === 0;
            return (
              <div
                key={i}
                className={`relative flex items-center mb-12 last:mb-0 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-row`}
              >
                {/* Content */}
                <div className={`w-full md:w-1/2 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12'} pl-16 md:pl-0 ${isLeft ? 'reveal-left' : 'reveal-right'} stagger-${Math.min(i + 1, 7)}`}>
                  <span className="text-brand font-bold text-lg">{event.year}</span>
                  <h3 className="text-xl font-bold text-white mt-1 mb-2">{event.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{event.description}</p>
                </div>

                {/* Center dot */}
                <div className="absolute left-[24px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-brand border-4 border-dark-100 z-10 reveal-scale" />

                {/* Empty space for opposite side */}
                <div className="hidden md:block w-1/2" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
