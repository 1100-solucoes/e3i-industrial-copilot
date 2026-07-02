# E3I Industrial Copilot

## 1. Nome do projeto

**E3I Industrial Copilot** é um protótipo acadêmico de suporte a diagnóstico de falhas e gestão de manutenção industrial, com backend em FastAPI, frontend em React + Vite e dados simulados.

## 2. Visão geral

A aplicação foi construída para uma avaliação intermediária de IA Generativa. O objetivo é demonstrar uma solução web preparada para evolução futura, mas sem integrar qualquer LLM, API externa de IA, embeddings ou mecanismo real de RAG nesta etapa.

## 3. Problema industrial escolhido

Em ambientes industriais, falhas em máquinas causam paradas não planejadas, perda de produtividade e dificuldade de diagnóstico. Técnicos precisam registrar sintomas, consultar histórico, identificar recorrência, gerar ordens de manutenção e comunicar impacto operacional com rapidez.

## 4. Solução proposta

O projeto entrega um protótipo funcional de copilot industrial para centralizar ocorrências, simular diagnósticos, organizar recorrências, gerar ordens de manutenção mockadas e produzir relatórios executivos. Onde uma IA generativa seria usada no futuro, o sistema exibe respostas simuladas e deixa isso explícito na interface.

## 5. Público-alvo

- Técnicos de manutenção industrial.
- Supervisores de manutenção.
- Analistas de confiabilidade.
- Coordenadores de operação fabril.
- Avaliadores acadêmicos de aplicações com IA generativa.

## 6. Funcionalidades implementadas

- Dashboard industrial com KPIs, criticidade e equipamentos críticos.
- Cadastro de nova ocorrência com dados operacionais relevantes.
- Diagnóstico preliminar simulado a partir de uma ocorrência.
- Histórico de falhas com filtros.
- Análise de recorrência com grupos de falhas semelhantes.
- Ordem de manutenção simulada com checklist de inspeção.
- Base de conhecimento industrial com artigos simulados.
- Relatório técnico e executivo com visões separadas.
- Tela sobre o projeto com transparência sobre o uso de mock.
- API REST em FastAPI com CORS configurável.
- Frontend React + Vite com fallback local quando a API não está disponível.

## 7. Como a IA generativa seria integrada futuramente

Nesta versão, nenhuma IA generativa real foi integrada. Em uma evolução futura, a IA poderia apoiar interpretação de sintomas em linguagem natural, sugestão de causas prováveis, resumo automático de ocorrências, análise de recorrência semântica, geração de relatórios e busca inteligente na base de conhecimento. Essa etapa exigiria governança, validação técnica e rastreabilidade.

## 8. Arquitetura da solução

```text
Frontend React + Vite
        |
        | HTTP / REST
        v
Backend FastAPI
        |
        | SQLite local + dados mockados
        v
Camada de simulação industrial
```

O backend expõe endpoints REST e o frontend consome esses recursos via `VITE_API_BASE_URL`. Se a API estiver indisponível, o frontend usa fallback local para manter a demonstração funcional.

## 9. Tecnologias utilizadas

- Python
- FastAPI
- Uvicorn
- SQLite
- React
- Vite
- JavaScript
- Lucide React
- Node.js / npm
- Git

Não foram utilizados LLMs, APIs externas de IA, LangChain, LlamaIndex, embeddings ou RAG real.

## 10. Estrutura de pastas

```text
e3i-industrial-copilot/
  backend/
    app/
      main.py
      database.py
      mock_data.py
      models.py
      schemas.py
      routes/
        incidents.py
        diagnostics.py
        recurrence.py
        maintenance_orders.py
        reports.py
        knowledge_base.py
    requirements.txt
    runtime.txt
    README_BACKEND.md
  frontend/
    src/
      components/
      pages/
      services/
      data/
      App.jsx
      main.jsx
    package.json
    vite.config.js
    vercel.json
  docs/
    prompts-utilizados.md
    decisoes-tecnicas.md
    evidencias-uso-codex.md
  render.yaml
  README.md
  .gitignore
  LICENSE
```

## 11. Como executar localmente

### Backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Se a porta 8000 estiver indisponível no Windows:

```powershell
uvicorn app.main:app --reload --port 8010
```

Endpoints locais:

- `http://127.0.0.1:8000/api/health`
- `http://127.0.0.1:8000/docs`

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

A aplicação local fica em `http://127.0.0.1:5173`.

## 12. Deploy no Render e na Vercel

### Backend no Render

Configuração recomendada para o serviço web do backend:

- `Root Directory`: `backend`
- `Build Command`: `pip install -r requirements.txt`
- `Start Command`: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

Variável de ambiente:

- `ALLOWED_ORIGINS=https://seu-projeto.vercel.app,http://localhost:5173`

### Frontend na Vercel

Configuração recomendada para o frontend:

- `Root Directory`: `frontend`
- `Build Command`: `npm run build`
- `Output Directory`: `dist`

Variável de ambiente:

- `VITE_API_BASE_URL=https://sua-api-no-render.onrender.com`

## 13. Endpoint público

Quando publicado, o endpoint principal da API deve ser algo como:

```text
https://sua-api-no-render.onrender.com/api/health
```

O frontend publicado na Vercel deve apontar para essa URL via `VITE_API_BASE_URL`. Em ambiente local, o fallback continua sendo `http://localhost:8000` para manter a demonstração funcional.

## 14. Prompts usados com o Codex

Principais prompts utilizados:

- Criação da especificação inicial do projeto.
- Definição da arquitetura de pastas.
- Criação da base FastAPI e React + Vite.
- Implementação de APIs mockadas para manutenção industrial.
- Construção das telas obrigatórias do frontend.
- Revisões de UX para um produto SaaS industrial.
- Registro de evidências de uso do Codex.
- Preparação para deploy em Render e Vercel.

## 15. O que funcionou bem no uso do agente

- Transformação rápida de requisitos textuais em estrutura funcional.
- Geração consistente de endpoints mockados.
- Evolução incremental da interface com foco industrial.
- Manutenção explícita da regra de não integrar IA real.
- Organização do protótipo em entregas pequenas e verificáveis.

## 16. O que não funcionou

- Algumas estruturas iniciais precisaram ser ajustadas para seguir a árvore exigida.
- O ambiente local apresentou restrições de permissão em alguns comandos.
- O `npm` não estava disponível inicialmente e exigiu instalação manual do Node.js.
- O Vite apresentou erro de permissão em execução não elevada em parte dos testes.
- Foi necessário revisar manualmente arquivos gerados e caches para evitar inclusão indevida no Git.

## 17. Intervenções manuais realizadas

- Ajuste da estrutura do projeto para cumprir o formato solicitado.
- Correção do ambiente virtual Python quando necessário.
- Instalação e ajuste do Node.js no ambiente local.
- Configuração do `.gitignore` para `.venv`, `node_modules`, `dist` e SQLite local.
- Validação manual dos endpoints principais.
- Revisão de documentação para manter tom acadêmico e honesto.

## 18. Limitações de persistência do SQLite em ambiente gratuito

O SQLite foi usado para simular persistência local e demonstrar a estrutura da aplicação. Em hospedagem gratuita, há limitações importantes:

- O sistema de arquivos pode ser efêmero e perder dados após reinicializações.
- O SQLite não é ideal para concorrência intensa ou múltiplas instâncias.
- Parte dos dados permanece mockada em memória para preservar a demonstração.
- Em uma versão produtiva, o cenário mais adequado seria migrar para PostgreSQL gerenciado.

## 19. Como validar a aplicação publicada

Após o deploy, valide a aplicação da seguinte forma:

1. Abrir o frontend publicado na Vercel.
2. Confirmar que o dashboard carrega corretamente.
3. Verificar se o banner de status indica consumo da API.
4. Abrir `GET /api/health` no Render e confirmar `status: ok`.
5. Navegar por todas as telas obrigatórias.
6. Criar uma ocorrência de teste e conferir a atualização do histórico.
7. Validar que os diagnósticos continuam explicitamente marcados como simulados.
8. Conferir os logs do Render e da Vercel para garantir que não há chamada real para IA.

## 20. Próximos passos

- Persistir incidentes, ordens e relatórios com mais consistência.
- Adicionar autenticação por perfil.
- Criar testes automatizados para backend e frontend.
- Melhorar paginação e filtros analíticos.
- Adicionar exportação de relatórios.
- Evoluir a publicação com monitoramento e logs mais completos.

## Observação final

Este projeto utiliza diagnósticos, relatórios e recomendações simuladas. Nenhuma API de IA, LLM, LangChain, embeddings ou modelo generativo real foi integrada. O objetivo é demonstrar uma estrutura funcional e preparada para futura evolução com IA generativa, dentro dos limites da avaliação intermediária.