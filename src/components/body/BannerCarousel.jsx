import React, { useEffect, useRef, useState } from 'react';
import posterImage1 from '../../assets/poster/poster1.jpg';
import posterImage2 from '../../assets/poster/poster2.png';
import posterImage3 from '../../assets/poster/poster3.png';
import posterImage4 from '../../assets/poster/poster4.png';
import posterImage5 from '../../assets/poster/poster5.png';
import posterImage6 from '../../assets/poster/poster6.png';

const slides = [
  {
    id: 1,
    title: 'Top This Week',
    description: 'Most played tracks this week',
    image: posterImage2,
    link: '/topic/top-week',
  },
  {
    id: 2,
    title: 'Trending Now',
    description: 'What people are listening to right now',
    image: posterImage3,
    link: '/topic/trending',
  },
  {
    id: 3,
    title: 'Indie Picks',
    description: 'Curated underground selections',
    image: posterImage1,
    link: '/topic/indie',
  },
  {
    id: 4,
    title: 'Jazz Essentials',
    description: 'Timeless tracks and new fusion',
    image: posterImage4,
    link: '/topic/jazz',
  },
  {
    id: 5,
    title: 'Folk Roots',
    description: 'Acoustic stories from around the world',
    image: posterImage5,
    link: '/topic/folk',
  },
  {
    id: 6,
    title: 'Global EDM',
    description: 'Dancefloor-ready releases',
    image: posterImage6,
    link: '/topic/edm',
  },
];

export default function BannerCarousel({ interval = 3000 }) {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const slideCount = slides.length;

  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % slideCount);
    }, interval);
    return () => clearInterval(id);
  }, [isPaused, interval, slideCount]);

  const prev = () => setCurrent((c) => (c - 1 + slideCount) % slideCount);
  const next = () => setCurrent((c) => (c + 1) % slideCount);

  return (
    <div className="group relative bg-white/3 border border-gray-700/20 rounded-lg overflow-hidden">
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="text-sm text-gray-400 hidden sm:flex gap-4"></div>
      </div>

      <div
        className="relative w-full h-56 md:h-72 lg:h-96"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {slides.map((s, idx) => (
          <a
            key={s.id}
            href={s.link}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === current ? 'opacity-100 z-20' : 'opacity-0 z-10'
            }`}
          >
            <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />

            <div className="absolute bottom-8 left-6 md:left-16 z-30 text-left text-white max-w-2xl px-4 md:px-0">
              <span className="inline-block text-xs md:text-sm font-semibold uppercase text-white py-1 px-3 rounded-sm bg-primary">FEATURE</span>
              <h2 className="mt-3 text-2xl md:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">{s.title}</h2>
              <p className="mt-2 text-sm md:text-lg text-gray-200">{s.description}</p>
            </div>
          </a>
        ))}

        <button
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-40 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-200"
        >
          <div className="bg-black/40 hover:bg-black/50 text-white rounded-full p-3">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </div>
        </button>

        <button
          onClick={next}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-40 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-200"
        >
          <div className="bg-black/40 hover:bg-black/50 text-white rounded-full p-3">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 flex gap-3">
              {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`w-3 h-3 rounded-full transition-all duration-200 focus:outline-none ${
                i === current ? 'bg-primary scale-110' : 'bg-gray-700/30'
              }`} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}
