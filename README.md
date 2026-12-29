# URL Shortener REST API

A beginner-friendly URL shortener built with Node.js, Express, Zod, and SQLite.

## Prerequisites

- Node.js 24 or newer
- npm

## Installation

```bash
npm install
```

Optional: copy `.env.example` to `.env` and change the settings:

```bash
copy .env.example .env
```

Configuration:

- `PORT`: server port (default: `3000`)
- `BASE_URL`: public server URL used in shortened links (optional)
- `DATABASE_PATH`: SQLite database file (default: `./data/url-shortener.db`)

## Start the server

```bash
npm start
```

For automatic restarts during development:

```bash
npm run dev
```

The API is available at `http://localhost:3000`.

## API testing

Create a short URL:

```bash
curl -X POST http://localhost:3000/api/shorten ^
  -H "Content-Type: application/json" ^
  -d "{\"url\":\"https://example.com/article\"}"
```

Open or test the redirect:

```bash
curl -i http://localhost:3000/<short-code>
```

PowerShell users can use Invoke-RestMethod:

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:3000/api/shorten -ContentType "application/json" -Body '{"url":"https://example.com/article"}'
```

## Run tests

```bash
npm test
```
