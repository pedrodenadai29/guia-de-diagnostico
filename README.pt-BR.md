# Guia de Diagnóstico Industrial

**Demonstração:** PWA local com catálogo sintético.

**Validações:** [GitHub Actions](https://github.com/pedrodenadai29/industrial-troubleshooting-guide/actions)

## Visão geral

Progressive Web App (PWA) de demonstração para consulta de orientações genéricas de diagnóstico e solução de problemas em ambientes industriais. O catálogo público contém oito exemplos sintéticos, distribuídos em oito famílias.

## Funcionalidades

- Catálogo de diagnósticos e fluxos de orientação.
- Navegação por famílias e cartões.
- Busca por fragmentos e sinônimos, com classificação dos resultados.
- Reconhecimento de voz pela Web Speech API, quando suportado.
- Temas claro/escuro e interface responsiva.
- PWA com manifesto, Service Worker, cache do app shell e atualização controlada.

## Tecnologias

HTML5, CSS3, JavaScript, Service Worker, Cache API, Web App Manifest, Web Speech API e biblioteca Lucide local. Não há backend ou banco de dados dedicado.

## Execução local

Requer navegador moderno e Python instalado. No Windows, execute `iniciar-servidor-facchini-multissistemas.bat`. O servidor utiliza somente `127.0.0.1`. Para testar a instalação PWA e o Service Worker, utilize `localhost` ou HTTPS.

## Segurança e privacidade

O catálogo foi substituído por exemplos sintéticos. Não inclua nomes de sistemas internos, códigos de máquinas, ordens de produção, endereços de rede, SSIDs, senhas, chamados corporativos ou dados pessoais. As orientações são exemplos de demonstração e não substituem procedimentos oficiais, análise técnica ou autorização operacional.

## Estrutura

- `index.html`: estrutura e inicialização.
- `style.css`: identidade visual, temas e responsividade.
- `script.js`: catálogo sintético, busca, filtros e interações.
- `sw.js`: cache e ciclo de vida da PWA.
- `manifest.json`: metadados de instalação.
- `favicon.svg`: ícone genérico.
- `lucide.min.js`: biblioteca de ícones local.
