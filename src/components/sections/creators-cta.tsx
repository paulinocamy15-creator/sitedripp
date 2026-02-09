"use client";

import React from 'react';
import Image from 'next/image';

const CreatorsCTA = () => {
  return (
    <section id="creators" className="relative">
      <div
        className="relative overflow-hidden min-h-screen flex items-center pt-32 pb-12"
        style={{
          backgroundColor: '#4A4A4A',
        }}
      >
        {/* Background Image Container */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/b703db35-7442-41dc-be3e-894e51a03fca/brianramos-on-ig-1769101679619.jpeg?width=8000&height=8000&resize=contain"
            alt="Creator background"
            fill
            priority
            className="object-cover opacity-30"
            sizes="100vw"
          />
          {/* Overlay to ensure text readability if needed, matching the visual of the screenshots */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent pointer-events-none" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 container mx-auto px-6 lg:px-8">
          <div className="max-w-[700px]">
            {/* Main Heading */}
            <h2
              className="font-bold text-white mb-10 leading-tight"
              style={{
                fontSize: 'clamp(32px, 2.4vw, 48px)',
                letterSpacing: '-0.02em',
                textTransform: 'none',
              }}
            >
              Seu talento merece virar marca. <br className="hidden xl:block" />
              Faça parte da Dripp e conecte-se a oportunidades que fazem sentido para quem quer liderar, crescer e deixar marca.
            </h2>

            {/* CTA Button */}
            <div className="mb-24">
              <a
                href="#contato"
                className="inline-flex items-center justify-center bg-[#4A7FA7] hover:bg-[#3A6A8C] text-white font-bold py-4 px-8 text-sm rounded-xl transition-colors duration-300 uppercase tracking-widest"
                style={{
                  boxShadow: '0 4px 14px 0 rgba(74, 127, 167, 0.39)',
                }}
              >
                QUERO FAZER PARTE
              </a>
            </div>

            {/* Subtext Paragraph */}
            <p
              className="text-white leading-relaxed font-light"
              style={{
                fontSize: 'clamp(18px, 1.5vw, 24px)',
                color: 'rgba(255, 255, 255, 0.9)',
              }}
            >
              Na Dripp, comunidade vem antes de alcance. Aqui você transforma conteúdo em carreira, com estratégia, autenticidade e resultados que fazem sentido para pessoas e marcas.
            </p>
          </div>
        </div>
      </div>

      {/* Black Footer Bar */}
      <div className="bg-black py-4 px-6">
        <div className="max-w-[1280px] mx-auto flex items-center justify-center">
          <div className="relative w-[105px] h-[105px]">
            <Image
              src="/dripp-logo.png"
              alt="Dripp"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CreatorsCTA;