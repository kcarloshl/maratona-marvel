# 🎬 Maratona Marvel

Página web minimalista, com visual de cinema, para acompanhar os filmes e séries da Marvel que você já assistiu.

**Site:** https://maratonamarvel.site.je

## Funcionalidades

- Lista com filmes, séries, especiais e animações da Marvel, do MCU e de fora dele
- Pôster, ano, tipo e fase (no MCU) de cada título
- Marcação de **assistido** ou **sem interesse**
- Ordem de lançamento ou ordem da história (aproximada, separada por universo)
- Filtro por universo e opção de ver só o que falta
- Barra de progresso, que desconsidera os títulos sem interesse
- Indicação de onde assistir, com link para o JustWatch

## Tecnologias

HTML, CSS e JavaScript puro, sem frameworks, banco de dados ou etapa de build.

## Estrutura

| Arquivo | Conteúdo |
| --- | --- |
| `index.html` | Estrutura da página |
| `style.css` | Visual |
| `app.js` | Lista, filtros, marcações e pôsteres |
| `dados.js` | Títulos e plataformas |

## Como adicionar um título

Acrescente uma linha em `dados.js`, dentro de `DADOS`, neste formato:

```
Título|Página na Wikipédia em inglês|ano|tipo|fase|posição na história|universo
```

- **Tipo:** `F` (filme), `S` (série) ou `E` (especial)
- **Fase:** deixe vazio fora do MCU
- **Universo:** `mcu`, `xmen`, `aranha`, `outros`, `tv` ou `anim`

Ao publicar uma alteração, aumente o número em `?v=` no `index.html` para evitar que o navegador use arquivos antigos.

## Observações

- As marcações ficam salvas no `localStorage`, apenas no navegador utilizado.
- As informações de streaming se referem ao Brasil em dezembro de 2026, não foram conferidas título a título e podem mudar.
- Os pôsteres são carregados da Wikipédia e pertencem aos respectivos detentores.
- Projeto de fã, sem vínculo com a Marvel ou a Disney.

## Autor

Carlos Henrique Lima