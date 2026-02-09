"use client";

import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section className="relative md:min-h-screen pt-64 pb-40 md:pt-72 md:pb-0 flex items-center justify-center px-4 overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: 'center center' }}
          ref={(el) => { if (el) el.playbackRate = 0.7; }}
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto text-center w-full">
        {/* Main Headline */}
        <h1 className="text-[2.625rem] sm:text-[3.15rem] md:text-[3.15rem] lg:text-[7.14rem] tracking-tight mb-8 text-[#4A7FA7] leading-[0.9] flex flex-col items-center">
          <div
            className="animate-in fade-in duration-700 ease-out fill-mode-forwards"
            style={{ animationDelay: '0.6s' }}
          >
            <span className="font-extrabold uppercase">NÃO SEGUIMOS </span>
            <span className="italic font-semibold uppercase">TENDÊNCIA.</span>
          </div>
          <div
            className="animate-in fade-in duration-700 ease-out fill-mode-forwards"
            style={{ animationDelay: '1.2s' }}
          >
            <span className="font-extrabold uppercase">CRIAMOS O </span>
            <span className="italic font-semibold uppercase">PRÓXIMO NÍVEL</span>
          </div>
        </h1>

        {/* Descriptive Paragraph */}
        <p
          className="text-[0.7rem] md:text-[1.31rem] text-white max-w-6xl mx-auto font-light mb-14 leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out fill-mode-forwards"
          style={{ animationDelay: '1.8s' }}
        >
          Transformamos criadores em marcas fortes e marcas em movimentos culturais. Não seguimos tendências: nós moldamos o que vem depois.
        </p>

        {/* Company Info Badge */}
        <div
          className="bg-black inline-block text-white px-6 py-2 rounded-full text-[0.875rem] font-semibold tracking-wide uppercase animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out fill-mode-forwards"
          style={{ animationDelay: '2.4s' }}
        >
          dripp • nova geração • brasil
        </div>
      </div>
    </section>
  );
};

export default HeroSection;