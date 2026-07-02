import { PageHeader, SimulationNotice } from '../components/Ui';

export function AboutPage() {
  return (
    <main className="content">
      <PageHeader eyebrow="Avaliacao academica" title="Sobre o projeto" description="Contexto, limites e evolucao prevista para o E3I Industrial Copilot." />
      <section className="panel about-panel">
        <h2>Objetivo</h2>
        <p>O E3I Industrial Copilot e um prototipo funcional para apoiar diagnostico de falhas, recorrencia, ordens de manutencao e relatorios em ambiente industrial.</p>
        <h2>Sem IA real nesta etapa</h2>
        <p>Nao ha integracao com LLM, API externa de IA, LangChain ou modelos generativos. Todas as respostas inteligentes sao mocks e regras locais.</p>
        <SimulationNotice />
        <h2>Evolucao futura</h2>
        <p>Em uma versao produtiva, IA generativa poderia resumir historicos, interpretar descricoes livres, sugerir causas provaveis, montar relatorios e consultar uma base tecnica com busca semantica.</p>
      </section>
    </main>
  );
}
