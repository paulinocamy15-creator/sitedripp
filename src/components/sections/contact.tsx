"use client";

import React from "react";

const WHATSAPP_NUMBER = "5511913591258";

export default function ContactSection() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const nome = formData.get("nome") as string;
    const sobrenome = formData.get("sobrenome") as string;
    const email = formData.get("email") as string;
    const celular = formData.get("celular") as string;
    const empresa = formData.get("empresa") as string;
    const categoria = formData.get("categoria") as string;
    const segmento = formData.get("segmento") as string;
    const investimento = formData.get("investimento") as string;
    const mensagem = formData.get("mensagem") as string;

    const text = `*Novo contato pelo site*

*Nome:* ${nome} ${sobrenome}
*E-mail:* ${email}
*Celular:* ${celular}
*Empresa:* ${empresa || "Não informado"}
*Categoria:* ${categoria}
*Segmento:* ${segmento}
*Investimento:* ${investimento}

*Mensagem:*
${mensagem}`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

    if (window.self !== window.top) {
      window.parent.postMessage(
        { type: "OPEN_EXTERNAL_URL", data: { url: whatsappUrl } },
        "*"
      );
    } else {
      window.open(whatsappUrl, "_blank");
    }
  };

  return (
    <section id="contato" className="py-24 px-6 bg-white">
      <div className="max-w-[1280px] mx-auto">
        <h2 className="text-2xl md:text-[32px] font-bold text-[#4A7FA7] mb-4">
          VAMOS CONSTRUIR JUNTOS?
        </h2>

        <div className="w-full h-[1px] bg-black mb-12"></div>

        <form onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div>
                <label htmlFor="nome" className="block text-[12px] font-bold uppercase mb-2 tracking-[0.05em]">
                  NOME
                </label>
                <input
                  id="nome"
                  name="nome"
                  type="text"
                  required
                  placeholder="Digite seu nome"
                  className="w-full border-0 border-b border-black py-2 bg-transparent text-[14px] outline-none focus:border-b-2 placeholder:text-gray-400"
                />
              </div>

              <div>
                <label htmlFor="sobrenome" className="block text-[12px] font-bold uppercase mb-2 tracking-[0.05em]">
                  SOBRENOME
                </label>
                <input
                  id="sobrenome"
                  name="sobrenome"
                  type="text"
                  required
                  placeholder="Digite seu sobrenome"
                  className="w-full border-0 border-b border-black py-2 bg-transparent text-[14px] outline-none focus:border-b-2 placeholder:text-gray-400"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-[12px] font-bold uppercase mb-2 tracking-[0.05em]">
                  E-MAIL
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="email@email.com.br"
                  className="w-full border-0 border-b border-black py-2 bg-transparent text-[14px] outline-none focus:border-b-2 placeholder:text-gray-400"
                />
              </div>

              <div>
                <label htmlFor="celular" className="block text-[12px] font-bold uppercase mb-2 tracking-[0.05em]">
                  CELULAR
                </label>
                <input
                  id="celular"
                  name="celular"
                  type="tel"
                  required
                  placeholder="00000000000"
                  className="w-full border-0 border-b border-black py-2 bg-transparent text-[14px] outline-none focus:border-b-2 placeholder:text-gray-400"
                />
              </div>

              <div>
                <label htmlFor="empresa" className="block text-[12px] font-bold uppercase mb-2 tracking-[0.05em]">
                  EMPRESA
                </label>
                <input
                  id="empresa"
                  name="empresa"
                  type="text"
                  placeholder="Nome da empresa"
                  className="w-full border-0 border-b border-black py-2 bg-transparent text-[14px] outline-none focus:border-b-2 placeholder:text-gray-400"
                />
              </div>

              <div>
                <label htmlFor="categoria" className="block text-[12px] font-bold uppercase mb-2 tracking-[0.05em]">
                  CATEGORIA
                </label>
                <select
                  id="categoria"
                  name="categoria"
                  required
                  defaultValue=""
                  className="w-full border-0 border-b border-black py-2 bg-transparent text-[14px] outline-none appearance-none cursor-pointer focus:border-b-2"
                >
                  <option value="" disabled>Selecione uma categoria</option>
                  <option value="Sou Marca">Sou Marca</option>
                  <option value="Sou Influenciador">Sou Influenciador</option>
                </select>
              </div>

              <div>
                <label htmlFor="segmento" className="block text-[12px] font-bold uppercase mb-2 tracking-[0.05em]">
                  SEGMENTO
                </label>
                <select
                  id="segmento"
                  name="segmento"
                  required
                  defaultValue=""
                  className="w-full border-0 border-b border-black py-2 bg-transparent text-[14px] outline-none appearance-none cursor-pointer focus:border-b-2"
                >
                  <option value="" disabled>-- Nenhum --</option>
                  <option value="Agência">Agência</option>
                  <option value="Automotivo">Automotivo</option>
                  <option value="Bet">Bet</option>
                  <option value="Casa e Decoração">Casa e Decoração</option>
                  <option value="Construção">Construção</option>
                  <option value="Educação e Cultura">Educação e Cultura</option>
                  <option value="Eletrônicos e Eletrodomésticos">Eletrônicos e Eletrodomésticos</option>
                  <option value="Esportes e lazer">Esportes e lazer</option>
                  <option value="Financeiros">Financeiros</option>
                  <option value="Kids">Kids</option>
                  <option value="Máquinas, Equipamentos e Infraestrutura">Máquinas, Equipamentos e Infraestrutura</option>
                  <option value="Moda">Moda</option>
                  <option value="Novos Negócios">Novos Negócios</option>
                  <option value="Pets">Pets</option>
                  <option value="Produtos de Consumo e Mercearia">Produtos de Consumo e Mercearia</option>
                  <option value="Saúde e Beleza">Saúde e Beleza</option>
                  <option value="Serviços">Serviços</option>
                  <option value="Varejo Multi-categoria">Varejo Multi-categoria</option>
                  <option value="Outros">Outros</option>
                </select>
              </div>

              <div>
                <label htmlFor="investimento" className="block text-[12px] font-bold uppercase mb-2 tracking-[0.05em]">
                  INVESTIMENTO
                </label>
                <select
                  id="investimento"
                  name="investimento"
                  required
                  defaultValue=""
                  className="w-full border-0 border-b border-black py-2 bg-transparent text-[14px] outline-none appearance-none cursor-pointer focus:border-b-2"
                >
                  <option value="" disabled>Quanto investe em marketing?</option>
                  <option value="Até R$ 15.000">Até R$ 15.000</option>
                  <option value="R$ 15.000 - R$ 50.000">R$ 15.000 - R$ 50.000</option>
                  <option value="R$ 50.000 - R$ 150.000">R$ 50.000 - R$ 150.000</option>
                  <option value="Acima de R$ 150.000">Acima de R$ 150.000</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col">
              <div>
                <label htmlFor="mensagem" className="block text-[12px] font-bold uppercase mb-2 tracking-[0.05em]">
                  MENSAGEM
                </label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  required
                  placeholder="Conte um pouco mais sobre o que você precisa..."
                  className="min-h-[260px] md:min-h-[300px] resize-none border border-black rounded-[6px] p-4 outline-none focus:border-[2px] bg-transparent text-[14px]"
                />
              </div>

              <div className="flex justify-end mt-10">
                <button
                  type="submit"
                  className="bg-[#4A7FA7] hover:bg-[#3A6A8C] text-white font-bold px-12 py-5 text-[16px] rounded-xl transition-colors uppercase tracking-wide"
                >
                  ENVIAR MENSAGEM
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
