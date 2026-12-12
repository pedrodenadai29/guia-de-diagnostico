# Project Context — Guia de Diagnóstico Industrial

## Objetivo

Progressive Web App (PWA) de demonstração para consulta de orientações genéricas de diagnóstico e solução de problemas em ambientes industriais.

## Arquitetura

- `index.html`: ponto de entrada, metadados PWA e carregamento dos recursos.
- `style.css`: apresentação, responsividade e temas.
- `script.js`: catálogo sintético, filtros, busca, ranking, reconhecimento de voz e interações.
- `sw.js`: instalação, ativação, cache do app shell e atualização controlada.
- `manifest.json`: metadados de instalação.
- `lucide.min.js`: biblioteca de ícones local.

## Dados

O catálogo público contém oito exemplos sintéticos, um por família de diagnóstico. Nenhum nome de sistema, ativo, máquina, unidade, rede, chamado, colaborador ou procedimento interno é publicado.

## Limites

- Não há backend ou banco de dados dedicado.
- O cache local não sincroniza conteúdo entre dispositivos.
- O reconhecimento de voz depende do suporte e das permissões do navegador.
- O funcionamento offline depende dos recursos previamente armazenados e das regras do Service Worker.
- As orientações são exemplos e não substituem procedimentos oficiais ou avaliação técnica.

## Segurança

Não inclua credenciais, SSIDs, endereços de rede, códigos de máquinas, ordens de produção, chamados corporativos ou dados pessoais no catálogo público.
