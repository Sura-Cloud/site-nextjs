# Site with pages and an API

A [Next.js](https://nextjs.org) site: a page that asks its own API, a page for each item, and the data in one file. It fits Sura's Free plan.

## Put it online

Publish this folder on [Sura](https://suracloud.dev). There is nothing to configure.

## Make it yours

- Data: `lib/games.js`. Each item gets its own page and shows up in the API.
- Pages: the folders in `app/`. Colors: the list at the top of `app/globals.css`.
- API: `app/api/games/route.js` answers `/api/games?players=4&minutes=60`.

## Run it on your computer

```sh
npm install
npm run dev
```
