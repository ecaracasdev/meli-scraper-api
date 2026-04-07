// src/products/products.service.ts
import { Injectable } from '@nestjs/common';
import { scrapeMercadoLibre } from '../scraper/meli.scraper';

@Injectable()
export class ProductsService {
  async getProducts(search: string) {
    if (!search || search.length < 2) {
      return [];
    }

    return await scrapeMercadoLibre(search);
  }
}
