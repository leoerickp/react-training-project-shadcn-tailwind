import type { Product, ProductResponse } from "../interfaces/products.interface";

export class ProductMapper {
  static ResponseToProduct({id, title, price, category}: ProductResponse): Product {
    return {
      id,
      title,
      price,
      category,
    }
  }
}