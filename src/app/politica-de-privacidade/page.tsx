import Link from 'next/link';

export default function PoliticaDePrivacidade() {
  return (
    <div className="min-h-screen bg-black text-white py-20 px-6">
      <div className="max-w-[800px] mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-[#4A7FA7]">Política de Privacidade</h1>
        <p className="text-white/60 mb-8">Última atualização: Janeiro de 2025</p>

        <div className="space-y-8 text-white/80 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">1. Introdução</h2>
            <p>
              A Dripp (&quot;nós&quot;, &quot;nosso&quot; ou &quot;Agência&quot;) é uma agência de publicidade especializada em marketing de influência. Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos suas informações pessoais quando você utiliza nossos serviços ou acessa nosso site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">2. Informações que Coletamos</h2>
            <p className="mb-4">Podemos coletar as seguintes categorias de informações:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Dados de identificação:</strong> nome, e-mail, telefone, CPF/CNPJ</li>
              <li><strong>Dados profissionais:</strong> perfis em redes sociais, métricas de engajamento, portfólio</li>
              <li><strong>Dados de comunicação:</strong> mensagens trocadas conosco, preferências de contato</li>
              <li><strong>Dados técnicos:</strong> endereço IP, tipo de navegador, dados de navegação no site</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">3. Como Usamos suas Informações</h2>
            <p className="mb-4">Utilizamos suas informações para:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Conectar criadores de conteúdo com marcas parceiras</li>
              <li>Gerenciar campanhas de marketing de influência</li>
              <li>Processar pagamentos e contratos</li>
              <li>Enviar comunicações sobre oportunidades e novidades</li>
              <li>Melhorar nossos serviços e experiência do usuário</li>
              <li>Cumprir obrigações legais e regulatórias</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">4. Compartilhamento de Dados</h2>
            <p className="mb-4">Podemos compartilhar suas informações com:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Marcas parceiras:</strong> para viabilizar campanhas de marketing</li>
              <li><strong>Prestadores de serviço:</strong> processadores de pagamento, ferramentas de análise</li>
              <li><strong>Autoridades:</strong> quando exigido por lei ou ordem judicial</li>
            </ul>
            <p className="mt-4">Não vendemos suas informações pessoais a terceiros.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">5. Segurança dos Dados</h2>
            <p>
              Implementamos medidas técnicas e organizacionais adequadas para proteger suas informações contra acesso não autorizado, alteração, divulgação ou destruição. No entanto, nenhum método de transmissão pela internet é 100% seguro.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">6. Seus Direitos (LGPD)</h2>
            <p className="mb-4">De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem direito a:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Confirmar a existência de tratamento de dados</li>
              <li>Acessar seus dados pessoais</li>
              <li>Corrigir dados incompletos ou desatualizados</li>
              <li>Solicitar anonimização, bloqueio ou eliminação de dados</li>
              <li>Revogar consentimento a qualquer momento</li>
              <li>Solicitar portabilidade dos dados</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">7. Retenção de Dados</h2>
            <p>
              Mantemos suas informações pelo tempo necessário para cumprir as finalidades descritas nesta política, ou conforme exigido por lei. Após esse período, seus dados serão excluídos ou anonimizados.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">8. Cookies</h2>
            <p>
              Nosso site pode utilizar cookies e tecnologias similares para melhorar sua experiência de navegação e coletar dados analíticos. Você pode configurar seu navegador para recusar cookies, mas isso pode afetar algumas funcionalidades.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">9. Alterações nesta Política</h2>
            <p>
              Podemos atualizar esta Política de Privacidade periodicamente. Recomendamos que você revise esta página regularmente. Alterações significativas serão comunicadas por e-mail ou aviso em nosso site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">10. Contato</h2>
            <p>
              Para exercer seus direitos ou esclarecer dúvidas sobre esta política, entre em contato conosco através do e-mail disponível em nosso site ou pelos canais de atendimento.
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
