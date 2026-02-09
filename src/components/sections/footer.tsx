import React from 'react';
import Image from 'next/image';
import { Instagram, Linkedin } from 'lucide-react';

/**
 * Footer component cloned with pixel-perfect accuracy.
 * Features:
 * - Top 1px solid black border
 * - Company address and "since 2014" text
 * - Policy links (Privacy and Terms)
 * - Logo icon asset
 * - Circular social media icons
 */
export default function Footer() {
  return (
    <footer className="bg-black py-8 px-6 mt-auto">
      <div className="max-w-[1280px] mx-auto">
        {/* Top Border Divider */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-6 text-center md:text-left">
            
{/* Left Column: Logo and Address */}
                <div className="flex flex-col md:flex-row items-center gap-2 md:w-1/3">
                  <div className="relative w-[105px] h-[105px] flex-shrink-0 -ml-4">
                      <Image
                        src="/dripp-logo.png"
                        alt="Dripp"
                        fill
                        className="object-contain"
                      />
                  </div>
<p className="text-[12px] font-normal text-white leading-tight max-w-[280px] md:max-w-none">
                    Rua Raul dos Santos Machado, 25 - Torre 1, Ap 03 - São Paulo
                  </p>
              </div>

            {/* Middle Column: Tagline and Policy Links */}
            <div className="md:w-1/3 flex flex-col items-center">
              <span className="text-[14px] text-white font-normal tracking-normal lowercase">
                dripp • since 2025 • brasil
              </span>
              <div className="mt-4 text-[12px] text-white/60">
                Consulte nossa{' '}
<a 
                    href="/politica-de-privacidade" 
                    className="underline hover:text-white transition-colors"
                  >
                    Política de Privacidade
                  </a>
                  {' '}e{' '}
                  <a 
                    href="/termos-de-uso" 
                    className="underline hover:text-white transition-colors"
                  >
                    Termo de Uso
                  </a>
              </div>
            </div>

              {/* Right Column: Social Media Icons */}
              <div className="flex gap-3 md:w-1/3 justify-center md:justify-end">
                <a 
                  href="https://www.instagram.com/agenciadripp/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-transform text-black"
                  aria-label="Instagram"
                >
                  <Instagram size={20} strokeWidth={2} />
                </a>
                <div 
                  className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black"
                  aria-label="TikTok"
                >
                  <svg 
                    viewBox="0 0 24 24" 
                    className="w-5 h-5 fill-current"
                  >
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/>
                  </svg>
                </div>
                <div 
                  className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} fill="black" strokeWidth={0} />
                </div>
              </div>
          </div>
        </div>
      </div>
    </footer>
  );
}