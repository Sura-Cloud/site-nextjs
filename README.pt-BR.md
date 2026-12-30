# Site com páginas e API

Um site em [Next.js](https://nextjs.org): uma página que consulta a própria API, uma página para cada item e os dados em um só arquivo. Cabe no plano Free da Sura.

## Colocar no ar

Publique esta pasta na [Sura](https://suracloud.dev). Não há nada para configurar.

## Deixar do seu jeito

- Dados: `lib/games.js`. Cada item ganha a sua página e aparece na API.
- Páginas: as pastas em `app/`. Cores: a lista no começo do `app/globals.css`. Se escrever em português, troque também `lang="en"` em `app/layout.js` por `lang="pt-BR"`.
- API: `app/api/games/route.js` responde em `/api/games?players=4&minutes=60`.

## Rodar no seu computador

```sh
npm install
npm run dev
```
