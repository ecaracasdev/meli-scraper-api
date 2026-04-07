# MercadoLibre Scraper API

## What it does
Scrapes products from MercadoLibre and exposes them via an API.

## Endpoint
GET /products?search=iphone

## Example response
[
  {
    "title": "iPhone 15",
    "price": "1499999",
    "link": "https://..."
  }
]

## Tech
- NestJS
- Puppeteer

## Run
npm install
npm run start:dev