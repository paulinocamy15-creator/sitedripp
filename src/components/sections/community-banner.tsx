'use client';

import React, { useState, useCallback, useEffect } from 'react';
import Image from 'next/image';

const CommunityBanner = () => {
  const images = [
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/b703db35-7442-41dc-be3e-894e51a03fca/IMG_1955-resized-1769027653845.webp",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/b703db35-7442-41dc-be3e-894e51a03fca/Captura-de-Tela-2026-01-22-as-14.03.38-1769101491984.png?width=8000&height=8000&resize=contain",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/b703db35-7442-41dc-be3e-894e51a03fca/IMG_1959-resized-1769027654171.webp",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/b703db35-7442-41dc-be3e-894e51a03fca/KEW_13_internet-1769027654169.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/b703db35-7442-41dc-be3e-894e51a03fca/KEW_06-1-resized-1769025369816.jpg?width=800&height=800&resize=contain",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/b703db35-7442-41dc-be3e-894e51a03fca/brianramos-on-ig-1769101679619.jpeg?width=800&height=800&resize=contain",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(goToNext, 4500);
    return () => clearInterval(interval);
  }, [goToNext, isPaused]);

  const getVisibleImages = () => {
    const prev2 = (currentIndex - 2 + images.length) % images.length;
    const prev1 = (currentIndex - 1 + images.length) % images.length;
    const next1 = (currentIndex + 1) % images.length;
    const next2 = (currentIndex + 2) % images.length;
    return [prev2, prev1, currentIndex, next1, next2];
  };

  const visibleIndices = getVisibleImages();

  return (
    <section className="relative bg-black">
      <div className="relative py-8 md:py-12 w-full overflow-hidden">
        <h2 className="text-white text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-6">
          SOMOS DRIPP
        </h2>

        <div className="relative flex items-center justify-center h-[400px] md:h-[480px] lg:h-[540px]">
          {visibleIndices.map((imgIndex, position) => {
            const isCenter = position === 2;

            let translateX = '0%';
            let scale = 1;
            let zIndex = 10;
            let opacity = 1;

            if (isCenter) {
              translateX = '0%';
              scale = 1;
              zIndex = 30;
              opacity = 1;
            } else if (position === 1) {
              translateX = '-110%';
              scale = 0.88;
              zIndex = 20;
              opacity = 0.45;
            } else if (position === 3) {
              translateX = '110%';
              scale = 0.88;
              zIndex = 20;
              opacity = 0.45;
            } else if (position === 0) {
              translateX = '-200%';
              scale = 0.75;
              zIndex = 10;
              opacity = 0.2;
            } else if (position === 4) {
              translateX = '200%';
              scale = 0.75;
              zIndex = 10;
              opacity = 0.2;
            }

            return (
              <div
                key={`${imgIndex}-${position}`}
                className="absolute cursor-pointer"
                style={{
                  transform: `translateX(${translateX}) scale(${scale})`,
                  zIndex,
                  opacity,
                  transition: 'transform 1000ms cubic-bezier(0.4, 0, 0.2, 1), opacity 800ms ease-in-out',
                }}
                onClick={() => {
                  if (!isCenter) {
                    setIsPaused(true);
                    setCurrentIndex(imgIndex);
                  }
                }}
              >
                <div
                  className="relative overflow-hidden rounded-2xl shadow-2xl"
                  style={{
                    width: 'clamp(200px, 28vw, 320px)',
                    aspectRatio: '9 / 16',
                  }}
                >
                  <Image
                    src={images[imgIndex]}
                    alt={`Imagem ${imgIndex + 1}`}
                    fill
                    className="object-cover"
                    priority={isCenter}
                    sizes="(max-width: 768px) 200px, 320px"
                  />
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={() => {
            setIsPaused(true);
            goToPrevious();
          }}
          className="absolute left-4 md:left-12 lg:left-24 top-1/2 -translate-y-1/2 z-40 w-12 h-12 md:w-14 md:h-14 flex items-center justify-center bg-white/10 hover:bg-white/25 backdrop-blur-sm rounded-full transition-all duration-300 group"
        >
          <svg className="w-6 h-6 text-white group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={() => {
            setIsPaused(true);
            goToNext();
          }}
          className="absolute right-4 md:right-12 lg:right-24 top-1/2 -translate-y-1/2 z-40 w-12 h-12 md:w-14 md:h-14 flex items-center justify-center bg-white/10 hover:bg-white/25 backdrop-blur-sm rounded-full transition-all duration-300 group"
        >
          <svg className="w-6 h-6 text-white group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 flex gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setIsPaused(true);
                setCurrentIndex(index);
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex
                  ? 'bg-white w-6'
                  : 'bg-white/40 hover:bg-white/60'
                }`}
            />
          ))}
        </div>
      </div>

      <div className="bg-black py-2 px-6">
        <div className="max-w-[1280px] mx-auto flex items-center justify-center">
          <div className="relative w-[105px] h-[105px]">
            <Image src="/dripp-logo.png" alt="Dripp" fill className="object-contain" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityBanner;