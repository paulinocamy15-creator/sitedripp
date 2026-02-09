import React from 'react';

const Clients = () => {
  const mainClients = [
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/google-6.svg", alt: "Google" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/santander-25.svg", alt: "Santander" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/nike-4.svg", alt: "Nike" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/boticario-20.svg", alt: "Boticario" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/itau-10.svg", alt: "Itau" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/shell-16.svg", alt: "Shell" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/natura-2.svg", alt: "Natura" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/lenovo-23.svg", alt: "Lenovo" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/stone-22.svg", alt: "Stone" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/tiktok-3.svg", alt: "TikTok" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/cielo-13.svg", alt: "Cielo" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/loreal-1.svg", alt: "L'Oreal" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/netshoes-26.svg", alt: "Netshoes" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/peg-21.svg", alt: "P&G" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/outback-5.svg", alt: "Outback" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/bv-24.svg", alt: "BV" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/midea-19.svg", alt: "Midea" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/assai-7.svg", alt: "Assai" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/wizard-14.svg", alt: "Wizard" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/melitta-8.svg", alt: "Melitta" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/oxxo-9.svg", alt: "Oxxo" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/lowell-17.svg", alt: "Lowell" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b703db35-7442-41dc-be3e-894e51a03fca-squid-com-br/assets/svgs/piracanjuba-12.svg", alt: "Piracanjuba" },
  ];



  return (
    <section id="clientes" className="py-8 px-6 overflow-hidden relative">
      <div className="max-w-[1280px] mx-auto relative z-10">
        <h2 className="text-2xl md:text-[32px] font-bold text-center mb-4 text-[#4A7FA7] leading-tight uppercase">
            MARCAS QUE JÁ FAZEM PARTE DO MOVIMENTO
          </h2>

        {/* Separator Line */}
        <div className="w-full h-[1px] bg-black mb-8"></div>

        {/* Logo Grid Section Wrapper */}
        <div className="space-y-12">
          
          {/* Main Partners Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-x-8 gap-y-12 items-center justify-items-center">
            {mainClients.map((logo, idx) => (
              <div 
                key={`main-${idx}`} 
                className="flex items-center justify-center w-full h-12 transition-opacity duration-300 hover:opacity-70 grayscale hover:grayscale-0"
              >
                <img 
                  src={logo.src} 
                  alt={logo.alt} 
                  className="max-w-[85%] max-h-full object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>


        </div>
      </div>
    </section>
  );
};

export default Clients;