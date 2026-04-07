// src/products/products.service.ts
import { Injectable } from '@nestjs/common';
import { scrapeMercadoLibre } from '../scrapper/meli.scrapper';

@Injectable()
export class ProductsService {
  async getProducts(search: string) {
    if (!search || search.length < 2) {
      return [];
    }

    return await scrapeMercadoLibre(search);
  }
}