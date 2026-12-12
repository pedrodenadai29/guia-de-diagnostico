# Guia de Diagnóstico TEEP

**Baseline recebida:** build `20261111-opening-r11` · Service Worker `teep-v2026-11-11-r5`

Aplicação web progressiva (PWA) para apoiar a consulta de orientações de diagnóstico e solução de problemas operacionais relacionados ao TEEP no chão de fábrica. O conteúdo é organizado em **27 diagnósticos distribuídos em 8 famílias**, com prioridade de uso em tablets e dispositivos móveis.

## Funcionalidades

- Catálogo de diagnósticos e fluxos de orientação incorporado ao frontend.
- Navegação por famílias e cartões de diagnóstico.
- Busca avançada por fragmentos e sinônimos, com classificação dos resultados.
- Reconhecimento de voz por meio da Web Speech API, quando suportado pelo navegador.
- Tema claro/escuro.
- Interface responsiva para desktop, tablets e celulares.
- PWA com manifesto e Service Worker para cache do app shell e recursos acessados.
- Atualização controlada do Service Worker e limpeza dos caches da aplicação.

## Tecnologias

- HTML5, CSS3 e JavaScript.
- Service Worker, Cache API e Web App Manifest.
- Web Speech API para reconhecimento de voz.
- Lucide, distribuído localmente em `lucide.min.js`.

## Executar localmente

1. Extraia o repositório preservando os diretórios.
2. Em Windows, execute `iniciar-servidor-facchini-multissistemas.bat`.
3. Acesse o endereço local apresentado pelo inicializador.

Para testar instalação PWA e Service Worker, utilize `localhost` ou HTTPS. A abertura direta por `file://` não oferece o contexto seguro necessário para todos os recursos do navegador.

## Estrutura principal

| Arquivo | Responsabilidade |
| --- | --- |
| `index.html` | Estrutura da aplicação e inicialização. |
| `style.css` | Identidade visual, temas e responsividade. |
| `script.js` | Catálogo de diagnósticos, busca, filtros e interações. |
| `sw.js` | Cache do app shell, cache de runtime e ciclo de vida da PWA. |
| `manifest.json` | Metadados de instalação da PWA. |
| `lucide.min.js` | Biblioteca local de ícones. |
| `iniciar-servidor-facchini-multissistemas.bat` | Inicialização local no Windows. |

## Arquitetura e limites

O catálogo de diagnósticos está definido no frontend. Não foi identificado backend ou banco de dados dedicado nos arquivos desta baseline. O cache do Service Worker melhora a disponibilidade dos recursos já armazenados, mas não substitui sincronização de dados ou um serviço de backend.

O reconhecimento de voz depende do suporte do navegador, das permissões do dispositivo e, conforme a implementação do navegador, de conectividade. As orientações são apoio à investigação; atividades elétricas, mecânicas, de rede ou de manutenção devem seguir os procedimentos e as autorizações das equipes responsáveis.

Consulte [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) para o mapa técnico e [CHANGELOG.md](CHANGELOG.md) para a rastreabilidade desta importação.
