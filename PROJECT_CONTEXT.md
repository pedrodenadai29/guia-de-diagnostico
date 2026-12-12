# PROJECT_CONTEXT — Guia de Diagnóstico TEEP

## Baseline

- Build declarado em `index.html`: `20261111-opening-r11`.
- Versão do Service Worker: `teep-v2026-11-11-r5`.
- Fonte recebida: pasta `facchini-guia-de-diagnostico` do Google Drive.
- Repositório: `pedrodenadai29/guia-de-diagnostico`.

## Finalidade e escopo

PWA de consulta de orientações de diagnóstico para problemas relacionados ao TEEP no ambiente fabril. O catálogo embarcado contém 27 diagnósticos em 8 famílias. A experiência prioriza tablets e dispositivos móveis utilizados no local da atividade.

## Arquitetura

- `index.html`: ponto de entrada, metadados PWA e carregamento dos recursos.
- `style.css`: apresentação, responsividade e temas.
- `script.js`: catálogo, filtros, busca avançada, ranking de resultados, reconhecimento de voz e interações.
- `sw.js`: instalação/ativação, cache do app shell, cache de runtime, limpeza de caches e atualização controlada.
- `manifest.json`: metadados de instalação.
- `lucide.min.js`: biblioteca de ícones armazenada localmente.

## Fluxo principal

1. O navegador carrega o app shell.
2. O frontend disponibiliza os diagnósticos agrupados por família.
3. A busca interpreta fragmentos e sinônimos e classifica os resultados.
4. O usuário abre o diagnóstico e consulta as orientações.
5. O Service Worker mantém recursos estáticos e requisições GET elegíveis no cache, conforme suas regras.

## Estado e persistência

O conteúdo principal dos diagnósticos está embarcado no JavaScript. O Service Worker utiliza Cache API para recursos; isso não equivale a um banco transacional nem a uma persistência centralizada de cadastros.

## Dependências e ambiente

- Navegador moderno com suporte a Service Worker.
- Contexto `localhost` ou HTTPS para instalação PWA e Service Worker.
- Reconhecimento de voz condicionado ao suporte e às permissões do navegador.
- Inicializador Windows fornecido na raiz.

## Limites conhecidos

- Não foi identificado backend dedicado nesta baseline.
- Alterações no catálogo exigem atualização do código e dos artefatos de versão/cache.
- Cache local não sincroniza conteúdo entre dispositivos.
- Não afirmar funcionamento offline irrestrito: a disponibilidade depende dos recursos previamente armazenados e das regras do Service Worker.

## Segurança e dados

O repositório não deve receber credenciais, dados pessoais, logs operacionais ou conteúdo confidencial não necessário ao funcionamento do catálogo. As orientações não substituem procedimentos de segurança, manutenção ou autorização operacional.
