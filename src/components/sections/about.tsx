import React from "react";
import Image from "next/image";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
          <div className="relative">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl shadow-xl">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/b703db35-7442-41dc-be3e-894e51a03fca/KEW_06-1-resized-1769025369816.jpg?width=8000&height=8000&resize=contain"
                alt="Dripp Agency"
                fill
                className="object-cover object-top"
                priority
              />
              <div className="absolute inset-x-0 bottom-8 px-6">
                <p className="text-white text-lg font-bold italic drop-shadow-md">
                  Como transformamos criadores em movimentos culturais?
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h2 className="text-[28px] lg:text-[40px] leading-[1.1] font-extrabold uppercase text-[#111827]">
              A DRIPP É UMA AGÊNCIA DA NOVA GERAÇÃO
            </h2>

            <p className="text-[22px] lg:text-[28px] font-extrabold italic uppercase text-[#4A7FA7] leading-[1.15]">
              O ponto de encontro entre criatividade, estratégia e comunidade.
            </p>

            <p className="text-[16px] lg:text-[17px] text-[#111827] font-light leading-relaxed">
              Trabalhamos com creators que influenciam de verdade e com marcas que
              entendem que relevância não se compra — se constrói. Conectamos marcas
              e criadores por meio de conteúdo autêntico, estratégico e culturalmente
              relevante.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
            <div>
              <h3 className="text-[#111827] font-extrabold text-sm uppercase tracking-wide mb-4">
                Nossos serviços
              </h3>
              <ul className="space-y-3 text-[14px] font-semibold text-[#4A7FA7]">
                <li>Estratégia de conteúdo</li>
                <li>Gestão e ativação de creators</li>
                <li>Campanhas de influência</li>
                <li>Storytelling de marca</li>
                <li>Direção criativa para redes sociais</li>
                <li>Construção de comunidades</li>
                <li>Planejamento e análise de performance</li>
              </ul>
            </div>

            <div>
              <h3 className="text-[#111827] font-extrabold text-sm uppercase tracking-wide mb-4">
                Diferenciais Dripp
              </h3>
              <ul className="space-y-3 text-[14px] font-semibold text-[#4A7FA7]">
                <li>Linguagem jovem e provocadora</li>
                <li>Olhar estratégico voltado para negócios</li>
                <li>Curadoria de creators alinhados à marca</li>
                <li>Estética premium e acessível</li>
                <li>Mentalidade de movimento cultural</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
