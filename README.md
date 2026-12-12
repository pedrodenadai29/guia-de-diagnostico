# Guia de Diagnóstico TEEP

**Classificação:** aplicação interna · **Visibilidade recomendada:** privada · **Baseline:** `20261111-opening-r11` · **Branch principal:** `main`

## Visão geral

Progressive Web App (PWA) para consulta de orientações de diagnóstico e solução de problemas operacionais relacionados ao TEEP no chão de fábrica. O catálogo contém 27 diagnósticos distribuídos em 8 famílias, com prioridade de uso em tablets e dispositivos móveis.

## Funcionalidades

- Catálogo de diagnósticos e fluxos de orientação incorporado ao frontend.
- Navegação por famílias e cartões.
- Busca avançada por fragmentos e sinônimos, com classificação dos resultados.
- Reconhecimento de voz pela Web Speech API, quando suportado.
- Temas claro/escuro e interface responsiva.
- PWA com manifesto, Service Worker, cache do app shell e atualização controlada.

## Tecnologias e arquitetura

HTML5, CSS3, JavaScript, Service Worker, Cache API, Web App Manifest, Web Speech API e biblioteca Lucide distribuída localmente. O catálogo está embarcado no frontend; não foi identificado backend ou banco de dados dedicado nesta baseline.

## Requisitos e execução

Requer navegador moderno. No Windows, execute `iniciar-servidor-facchini-multissistemas.bat` e acesse o endereço local apresentado. Para testar instalação PWA e Service Worker, utilize `localhost` ou HTTPS; a abertura por `file://` não oferece todos os recursos necessários.

## Configuração

Não há configuração de backend identificada nesta baseline. O catálogo e os recursos de interface são mantidos no próprio repositório.

## Dados, segurança e privacidade

Não inclua dados operacionais, credenciais ou informações pessoais nos diagnósticos. O cache do Service Worker melhora a disponibilidade de recursos já acessados, mas não representa sincronização ou persistência centralizada. As orientações são apoio à investigação e não substituem procedimentos oficiais, análise técnica ou autorização das equipes responsáveis.

## Testes e documentação

Consulte `PROJECT_CONTEXT.md` e `CHANGELOG.md`. A validação em ambiente corporativo deve ser registrada separadamente.

## Estrutura principal

- `index.html`: estrutura e inicialização.
- `style.css`: identidade visual, temas e responsividade.
- `script.js`: catálogo, busca, filtros e interações.
- `sw.js`: cache e ciclo de vida da PWA.
- `manifest.json`: metadados de instalação.
- `lucide.min.js`: ícones locais.
