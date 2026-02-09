import Link from 'next/link';

export default function TermosDeUso() {
  return (
    <div className="min-h-screen bg-black text-white py-20 px-6">
      <div className="max-w-[800px] mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-[#4A7FA7]">Termos de Uso</h1>
        <p className="text-white/60 mb-8">Última atualização: Janeiro de 2025</p>

        <div className="space-y-8 text-white/80 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">1. Aceitação dos Termos</h2>
            <p>
              Ao acessar e utilizar os serviços da Dripp (&quot;Agência&quot;), você concorda com estes Termos de Uso. Se você não concordar com qualquer parte destes termos, não utilize nossos serviços. A Dripp é uma agência de publicidade especializada em conectar criadores de conteúdo (influenciadores) com marcas para campanhas de marketing de influência.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">2. Descrição dos Serviços</h2>
            <p className="mb-4">A Dripp oferece serviços de intermediação e gestão de campanhas publicitárias com influenciadores, incluindo:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Conexão entre marcas e criadores de conteúdo</li>
              <li>Planejamento e execução de campanhas de marketing de influência</li>
              <li>Gestão de relacionamento com influenciadores</li>
              <li>Análise de métricas e relatórios de desempenho</li>
              <li>Consultoria em estratégias de marketing digital</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">3. Cadastro e Conta</h2>
            <p className="mb-4">Para utilizar alguns de nossos serviços, você pode precisar fornecer informações de cadastro. Você se compromete a:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Fornecer informações verdadeiras, precisas e completas</li>
              <li>Manter suas informações atualizadas</li>
              <li>Manter a confidencialidade de suas credenciais de acesso</li>
              <li>Notificar imediatamente sobre uso não autorizado de sua conta</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">4. Obrigações dos Criadores de Conteúdo</h2>
            <p className="mb-4">Se você é um criador de conteúdo/influenciador cadastrado, compromete-se a:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Cumprir os briefings e prazos acordados nas campanhas</li>
              <li>Produzir conteúdo original e de qualidade</li>
              <li>Identificar adequadamente conteúdos publicitários conforme legislação vigente</li>
              <li>Não utilizar práticas fraudulentas (compra de seguidores, bots, etc.)</li>
              <li>Respeitar os direitos de propriedade intelectual de terceiros</li>
              <li>Manter conduta ética e profissional</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">5. Obrigações das Marcas/Anunciantes</h2>
            <p className="mb-4">Se você é uma marca ou anunciante, compromete-se a:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Fornecer briefings claros e completos</li>
              <li>Efetuar pagamentos nos prazos acordados</li>
              <li>Respeitar a liberdade criativa dos influenciadores dentro dos parâmetros acordados</li>
              <li>Garantir que produtos/serviços anunciados são legais e seguros</li>
              <li>Fornecer informações verdadeiras sobre produtos e serviços</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">6. Propriedade Intelectual</h2>
            <p>
              Todo o conteúdo do site da Dripp (textos, imagens, logotipos, design) é de propriedade da Agência ou de seus licenciadores. Os direitos sobre conteúdos criados em campanhas serão definidos em contratos específicos entre as partes envolvidas.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">7. Pagamentos e Comissões</h2>
            <p>
              Os valores, formas de pagamento e comissões serão acordados individualmente para cada campanha ou serviço contratado. A Dripp poderá reter comissões sobre valores intermediados, conforme acordado previamente com as partes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">8. Limitação de Responsabilidade</h2>
            <p className="mb-4">A Dripp não se responsabiliza por:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Conteúdos publicados por criadores de conteúdo</li>
              <li>Resultados específicos de campanhas de marketing</li>
              <li>Disputas entre marcas e influenciadores</li>
              <li>Danos indiretos, incidentais ou consequentes</li>
              <li>Interrupções ou erros em plataformas de terceiros (redes sociais)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">9. Conduta Proibida</h2>
            <p className="mb-4">É expressamente proibido:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Utilizar os serviços para fins ilegais ou fraudulentos</li>
              <li>Violar direitos de propriedade intelectual</li>
              <li>Publicar conteúdo difamatório, discriminatório ou ofensivo</li>
              <li>Manipular métricas ou engajamento de forma artificial</li>
              <li>Contornar a Agência para negociações diretas após apresentação</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">10. Rescisão</h2>
            <p>
              A Dripp reserva-se o direito de suspender ou encerrar o acesso de qualquer usuário que viole estes Termos de Uso, sem prejuízo de outras medidas cabíveis. O usuário também pode encerrar sua relação com a Agência a qualquer momento, respeitando compromissos já assumidos.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">11. Alterações nos Termos</h2>
            <p>
              A Dripp pode modificar estes Termos de Uso a qualquer momento. As alterações entrarão em vigor após publicação no site. O uso continuado dos serviços após alterações constitui aceitação dos novos termos.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">12. Lei Aplicável e Foro</h2>
            <p>
              Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro da Comarca de São Paulo/SP para dirimir quaisquer controvérsias decorrentes destes termos.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">13. Contato</h2>
            <p>
              Para dúvidas sobre estes Termos de Uso, entre em contato conosco através dos canais disponíveis em nosso site.
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-white/20">
          <Link href="/" className="text-[#4A7FA7] hover:underline">← Voltar para o início</Link>
        </div>
      </div>
    </div>
  );
}
