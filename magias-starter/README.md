# Magias 5.5 — Starter (Projeto)

Este é um *starter* minimalista para criar um site estático de magias baseado no SRD 5.x (CC-BY-4.0).

Estrutura:
- index.html: página principal com busca Fuse.js
- styles.css: estilos básicos
- scripts.js: lógica de pesquisa e filtros (carrega dados embutidos)
- data/spells/: exemplos de arquivos YAML (EN e BR)

Próximos passos sugeridos:
1. Substituir os objetos embutidos em `scripts.js` por carregamento dinâmico dos arquivos YAML na pasta `data/spells/` (usar fetch + js-yaml).
2. Gerar automaticamente JSON a partir dos YAML para performance (script build em Node).
3. Adicionar paginação e URLs estáveis por magia (`/magias/<id>.html`).
4. Implementar validação de schema (ajuste, por exemplo, com `ajv` ou um script de validação YAML/JSON).
5. Deploy: GitLab Pages ou GitHub Pages (deploy como site estático).

Licença:
Conteúdo do SRD deve manter atribuição CC-BY-4.0. Veja o SRD da Wizards of the Coast para detalhes.

Boa sorte — e me chama quando quiser que eu gere o build automático ou adicione CMS!
