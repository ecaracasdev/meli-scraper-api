# MercadoLibre Scraper API

## Overview

API built with NestJS and Puppeteer that scrapes product data from MercadoLibre and returns the cheapest results for a given search.

## Endpoint

GET /products?search=iphone

## Example response

[
{
"title": "iPhone 13 128 GB",
"price": 1099999,
"currency": "ARS",
"link": "https://..."
}
]

## Features

- Real-time scraping using Puppeteer
- Sorted results (cheapest first)
- Clean numeric price format
- Simple REST API

## Use cases

- Price comparison
- Market analysis
- Automation tools

## Tech Stack

- NestJS
- Puppeteer

## Run locally

npm install
npm run start:dev
