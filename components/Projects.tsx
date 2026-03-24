import React, { useState } from 'react';
import type { Project } from '../types';

const projects: Project[] = [
  {
    id: '1',
    name: 'Sairme Hills Botanic',
    location: 'საირმე',
    year: '2023',
    status: 'completed',
    description: 'პრემიუმ კლასის საცხოვრებელი კომპლექსი საირმეს კურორტის ტერიტორიაზე, გარშემორტყმული ბუნებრივი ტყით.',
    images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80'],
    sqm: '12,000',
  },
  {
    id: '2',
    name: 'დანიბეგაშვილის 2',
    location: 'თბილისი',
    year: '2022',
    status: 'completed',
    description: 'თანამედროვე საცხოვრებელი კორპუსი თბილისის ცენტრში, მაღალი ხარისხის მშენებლობით.',
    images: ['https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80'],
    sqm: '8,500',
  },
  {
    id: '3',
    name: 'პარნავაზ მეფის 19',
    location: 'თბილისი',
    year: '2021',
    status: 'completed',
    description: 'ელეგანტური საცხოვრებელი კომპლექსი შესანიშნავი ინფრასტრუქტურით.',
    images: ['https://images.unsplash.com/photo-1460317442991-0ec209397118?w=800&q=80'],
    sqm: '9,200',
  },
  {
    id: '4',
    name: 'ჭელიძის 3',
    location: 'თბილისი',
    year: '2020',
    status: 'completed',
    description: 'თანამედროვე დიზაინის საცხოვრებელი შენობა სრული კომფორტით.',
    images: ['https://images.unsplash.com/photo-1515263487990-61b07816b324?w=800&q=80'],
    sqm: '7,800',
  },
  {
    id: '5',
    name: 'Twin House',
    location: 'თბილისი',
    year: '2019',
    status: 'completed',
    description: 'ორმაგი საცხოვრებელი პროექტი უნიკალური არქიტექტურით.',
    images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80'],
    sqm: '6,500',
  },
  {
    id: '6',
    name: 'Mardielli House',
    location: 'თბილისი',
    year: '2018',
    status: 'completed',
    description: 'კომპანიის სახელობის საცხოვრებელი კორპუსი — ხარისხის სიმბოლო.',
    images: ['https://images.unsplash.com/photo-1448630360428-65456885c650?w=800&q=80'],
    sqm: '6,000',
  },
  {
    id: '7',
    name: 'Mardieli Rustavi',
    location: 'რუსთავი',
    year: '2025',
    status: 'upcoming',
    description: 'მალე — ახალი პრემიუმ კლასის საცხოვრებელი კომპლექსი რუსთავში.',
    images: ['https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80'],
    sqm: '—',
  },
];

const ProjectModal: React.FC<{ project: Project; onClose: () => void }> = ({ project, onClose }) => (
  <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
    <div className="absolute inset-0 bg-dark/90 backdrop-blur-md" />
    <div
      className="relative bg-dark-200 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-white/10"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-dark/80 border border-white/10 flex items-center justify-center text-white hover:bg-brand/20 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Image */}
      <div className="relative h-64 sm:h-80 overflow-hidden rounded-t-2xl">
        <img src={project.images[0]} alt={project.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-200 to-transparent" />
        {project.status === 'upcoming' && (
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-brand text-white text-xs font-semibold">
            მალე
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-8">
        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">{project.name}</h3>
        <div className="flex flex-wrap gap-4 mb-6 text-sm text-muted">
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {project.location}
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {project.year}
          </span>
          {project.sqm && (
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
              {project.sqm} კვ.მ
            </span>
          )}
        </div>
        <p className="text-muted leading-relaxed">{project.description}</p>
      </div>
    </div>
  </div>
);

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <span className="text-brand text-sm font-semibold tracking-widest uppercase">პორტფოლიო</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3">
            ჩვენი <span className="text-gradient">პროექტები</span>
          </h2>
          <p className="text-muted mt-4 max-w-2xl mx-auto">
            ყველა პროექტი შექმნილია უმაღლესი ხარისხის სტანდარტებით — ინოვაციური დიზაინი, საიმედო კონსტრუქცია და კომფორტი.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.id}
              className={`reveal-scale stagger-${i + 1} project-card group cursor-pointer rounded-2xl overflow-hidden bg-dark-200 border border-white/5 hover:border-brand/30 transition-all duration-500`}
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <img
                  src={project.images[0]}
                  alt={project.name}
                  className="project-card-img w-full h-full object-cover"
                />
                <div className="project-card-overlay absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent flex items-end p-6">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{project.name}</h3>
                    <p className="text-brand text-sm">
                      {project.location} • {project.year}
                    </p>
                  </div>
                </div>
                {project.status === 'upcoming' && (
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-brand text-white text-xs font-bold animate-pulse">
                    მალე
                  </div>
                )}
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-white group-hover:text-brand transition-colors mb-1">
                  {project.name}
                </h3>
                <p className="text-muted text-sm flex items-center gap-2">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  {project.location}
                  <span className="text-brand">•</span>
                  {project.year}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
};

export default Projects;
