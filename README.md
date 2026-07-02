# E3I Industrial Copilot

## 1. Nome do projeto

**E3I Industrial Copilot**

Protótipo acadêmico de suporte a diagnóstico de falhas e gestão de manutenção industrial, desenvolvido com backend em FastAPI, frontend em React + Vite e dados simulados.

## 2. Visão geral

O E3I Industrial Copilot é uma aplicação web voltada para o contexto de manutenção e operação fabril. O sistema permite registrar ocorrências de falha, consultar histórico, visualizar recorrências, gerar diagnósticos simulados, criar ordens de manutenção mockadas, acessar uma base de conhecimento industrial e gerar relatórios executivos simulados.

Este projeto foi desenvolvido para uma avaliação intermediária de IA Generativa. A proposta é demonstrar como uma aplicação poderia ser preparada para uso futuro de IA generativa, sem integrar nenhum modelo real nesta etapa.

## 3. Problema industrial escolhido

Em ambientes industriais, falhas em equipamentos podem causar paradas não planejadas, perda de produtividade, atrasos operacionais e dificuldade de diagnóstico. Técnicos de manutenção muitas vezes precisam registrar sintomas, consultar histórico, avaliar recorrência, abrir ordens de manutenção e comunicar impactos para supervisores de forma rápida e estruturada.

O problema escolhido foi o apoio ao diagnóstico e à organização de informações de manutenção para reduzir dispersão de dados e melhorar a tomada de decisão inicial.

## 4. Solução proposta

A solução proposta é um protótipo funcional de copilot industrial, com interface profissional para técnicos, supervisores e equipes de manutenção.

A aplicação centraliza informações de falhas, apresenta indicadores operacionais, permite criar ocorrências, simula diagnósticos preliminares e organiza relatórios executivos. Onde uma IA generativa poderia atuar futuramente, o sistema usa respostas mockadas e regras simples.

## 5. Público-alvo

- Técnicos de manutenção industrial.
- Supervisores de manutenção.
- Analistas de confiabilidade.
- Coordenadores de operação fabril.
- Equipes acadêmicas avaliando o uso de IA generativa em processos industriais.

## 6. Funcionalidades implementadas

- Dashboard industrial com KPIs, impacto por setor, equipamentos críticos e falhas recentes.
- Cadastro de nova ocorrência com equipamento, setor, sintoma, prioridade, técnico, impacto e tempo parado.
- Diagnóstico preliminar simulado a partir de uma ocorrência.
- Histórico de falhas com filtros por setor, equipamento, criticidade e status.
- Análise de recorrência com grupos de falhas semelhantes.
- Geração mockada de ordem de manutenção com checklist de inspeção.
- Base de conhecimento industrial com artigos técnicos simulados e busca por palavra-chave.
- Relatório executivo simulado com visão gerencial e visão técnica.
- Tela sobre o projeto, explicitando o caráter acadêmico e a ausência de IA real.
- Consumo da API FastAPI pelo frontend.
- Fallback local no frontend quando a API não está disponível.

## 7. Como a IA generativa seria integrada futuramente

Nesta versão, nenhuma IA generativa real foi integrada. Em uma evolução futura, IA generativa poderia ser usada para:

- Interpretar descrições livres de sintomas registradas por técnicos.
- Sugerir causas prováveis com base em histórico e base técnica.
- Gerar resumos automáticos de ocorrências.
- Identificar padrões de recorrência com linguagem natural.
- Sugerir ações de manutenção e peças possivelmente afetadas.
- Gerar relatórios técnicos e executivos automaticamente.
- Realizar busca semântica na base de conhecimento industrial.

Essas funcionalidades exigiriam avaliação de segurança, rastreabilidade, validação técnica e controle de responsabilidade, especialmente por se tratar de contexto industrial.

## 8. Arquitetura da solução

A aplicação segue uma arquitetura simples de protótipo web:

```text
Frontend React + Vite
        |
        | HTTP / REST
        v
Backend FastAPI
        |
        | SQLite local / dados mockados
        v
Camada de dados simulados
```

O backend expõe endpoints REST. O frontend consome esses endpoints e, caso a API não esteja disponível, usa dados locais de fallback para manter a demonstração funcional.

## 9. Tecnologias utilizadas

- **Python**
- **FastAPI**
- **Uvicorn**
- **SQLite**
- **React**
- **Vite**
- **JavaScript**
- **Lucide React**
- **Git**
- **Node.js / npm**

Não foram utilizados LLMs, APIs externas de IA, LangChain, embeddings ou serviços generativos reais.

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
  docs/
    prompts-utilizados.md
    decisoes-tecnicas.md
    evidencias-uso-codex.md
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

API local:

```text
http://127.0.0.1:8000
```

Swagger:

```text
http://127.0.0.1:8000/docs
```

Health check:

```text
http://127.0.0.1:8000/api/health
```

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

Aplicação local:

```text
http://127.0.0.1:5173
```

## 12. Como acessar o endpoint público

Até esta etapa, o projeto foi preparado e testado localmente. O endpoint principal da API em ambiente local é:

```text
GET http://127.0.0.1:8000/api/health
```

Para uma publicação futura, a API poderia ser hospedada em serviços como Render, Railway, Fly.io ou Azure App Service. O frontend poderia ser publicado em Vercel, Netlify ou serviço equivalente. Nesta entrega intermediária, não há endpoint público hospedado em nuvem.

## 13. Prompts usados com o Codex

Os principais prompts utilizados envolveram:

- Criação da especificação inicial do projeto.
- Definição da arquitetura de pastas.
- Implementação da base FastAPI e React + Vite.
- Implementação de APIs mockadas industriais.
- Implementação das telas obrigatórias do frontend.
- Revisão visual como produto SaaS B2B industrial.
- Documentação das evidências de uso do Codex.

A lista detalhada está registrada em:

```text
docs/evidencias-uso-codex.md
```

## 14. O que funcionou bem no uso do agente

- O Codex ajudou a transformar requisitos textuais em estrutura de projeto.
- A geração inicial de backend e frontend acelerou a criação do protótipo.
- A criação de endpoints mockados foi rápida e consistente.
- A interface evoluiu incrementalmente a partir de revisões de UX.
- O agente ajudou a manter a regra de não integrar IA real.
- O uso de commits incrementais facilitou rastrear a evolução do projeto.

## 15. O que não funcionou

- Algumas estruturas iniciais precisaram ser ajustadas para seguir exatamente a árvore exigida na avaliação.
- O ambiente local apresentou problemas com permissões, especialmente no `venv`, no Codex CLI local e no Vite.
- O `npm` não estava disponível inicialmente, exigindo instalação do Node.js.
- O Vite apresentou erro `spawn EPERM` em execução sem permissão elevada.
- Foi necessário revisar manualmente se arquivos gerados, caches e dependências não seriam adicionados ao Git indevidamente.

## 16. Intervenções manuais realizadas

- Ajuste da estrutura de diretórios para cumprir o formato solicitado.
- Correção do ambiente virtual Python quando o `ensurepip` falhou.
- Instalação do Node.js via Chocolatey.
- Ajuste temporário do PATH para reconhecer `node` e `npm`.
- Configuração do `.gitignore` para ignorar `node_modules`, `dist`, `.venv`, SQLite local e cache npm.
- Execução manual de testes de build e endpoints.
- Revisão do conteúdo documental para manter tom acadêmico e honesto.

## 17. Limitações do protótipo

- Os diagnósticos são simulados e não devem ser usados para tomada de decisão real em ambiente industrial.
- Não há autenticação, autorização ou controle de perfis de usuário.
- O banco SQLite está preparado localmente, mas parte dos dados ainda é mockada em memória.
- Não há integração com sistemas industriais reais, sensores, SCADA, MES, ERP ou CMMS.
- Não há persistência completa de todos os fluxos simulados.
- Não há IA generativa real integrada.
- A análise de recorrência é simplificada e baseada em dados simulados.
- O frontend foi pensado para demonstração acadêmica, não para operação produtiva.

## 18. Próximos passos

- Persistir incidentes, ordens e relatórios no SQLite.
- Criar autenticação por perfil: técnico, supervisor e administrador.
- Adicionar testes automatizados para backend e frontend.
- Melhorar filtros, paginação e visualizações analíticas.
- Criar exportação de relatórios em PDF.
- Preparar deploy do backend e frontend em ambiente público.
- Adicionar logs e rastreabilidade das ações.
- Avaliar, em etapa futura, uma integração controlada com IA generativa, mantendo transparência, validação humana e limites de segurança.

## Observação final

Este projeto utiliza diagnósticos, relatórios e recomendações simuladas. Nenhuma API de IA, LLM, LangChain, embeddings ou modelo generativo real foi integrado ao sistema. O objetivo é demonstrar uma estrutura funcional e uma experiência de uso preparada para futura evolução com IA generativa, dentro dos limites da avaliação intermediária.
