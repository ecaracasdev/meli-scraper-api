// src/scraper/meli.scraper.ts
import * as puppeteer from 'puppeteer';

export async function scrapeMercadoLibre(search: string) {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  await page.setUserAgent(
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36',
  );

  await page.goto(`https://listado.mercadolibre.com.ar/${search}`, {
    waitUntil: 'networkidle2',
  });

  const products = await page.evaluate(() => {
    const items = document.querySelectorAll('li.ui-search-layout__item');

    return Array.from(items)
      .slice(0, 10)
      .map((item: any) => {
        const title = item.querySelector('.poly-component__title')?.innerText;
        const rawPrice = item.querySelector(
          '.andes-money-amount__fraction',
        )?.innerText;
        const link = item.querySelector('a')?.href;

        const price = rawPrice ? Number(rawPrice.replace(/\./g, '')) : null;

        return {
          title,
          price,
          currency: 'ARS',
          link,
        };
      });
  });

  await browser.close();

  return products
    .filter(
      (
        product,
      ): product is {
        title: string;
        price: number;
        currency: string;
        link: string;
      } => !!product.title && !!product.price && !!product.link,
    )
    .sort((a, b) => a.price - b.price);
}
