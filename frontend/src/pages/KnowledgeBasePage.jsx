import { useMemo, useState } from 'react';

import { Badge, PageHeader } from '../components/Ui';

export function KnowledgeBasePage({ knowledge }) {
  const [query, setQuery] = useState('');
  const articles = knowledge.articles || [];
  const filtered = useMemo(() => articles.filter((article) => JSON.stringify(article).toLowerCase().includes(query.toLowerCase())), [articles, query]);

  return (
    <main className="content">
      <PageHeader eyebrow="Referencia tecnica" title="Base de conhecimento industrial" description="Artigos simulados para consulta rapida durante diagnostico e manutencao." />
      <section className="panel filters"><label>Buscar por palavra-chave<input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="vibracao, hidraulica, sensor..." /></label></section>
      <section className="card-grid">
        {filtered.map((article) => (
          <article className="panel knowledge-card" key={article.id}>
            <Badge tone="neutral">{article.category}</Badge>
            <h2>{article.title}</h2>
            <p>{article.summary}</p>
            <h3>Acoes recomendadas</h3>
            <ul>{article.recommended_actions.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </section>
    </main>
  );
}
