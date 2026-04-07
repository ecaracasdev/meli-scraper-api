const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: false, // 👈 IMPORTANTE para ver qué pasa
    slowMo: 50,
  });

  const page = await browser.newPage();

  await page.goto('https://listado.mercadolibre.com.ar/iphone', {
    waitUntil: 'networkidle2',
  });

  console.log('Página cargada');

  // 👇 espera más genérica (menos frágil)
  await page.waitForSelector('body');

  // 👇 prueba alternativa de selector
  const products = await page.evaluate(() => {
    const items = document.querySelectorAll('li.ui-search-layout__item');

    return Array.from(items).slice(0, 5).map(item => {
        const title = item.querySelector('.poly-component__title')?.innerText;
        const price = item.querySelector('.andes-money-amount__fraction')?.innerText;
        const link = item.querySelector('a')?.href;

        return { title, price, link };
    });
    });

  console.log(products);

  await browser.close();
})();