import { useEffect, useState } from "react"
import type { Product, ProductResponse } from "../interfaces/products.interface";
import { ProductMapper } from "../mappers/product.mapper";

let cache: Product[] | null = null;

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if(cache) {
      setProducts(cache);
      return;
    }

    const controller = new AbortController();
  
    const getData = async() => {      
      try {        
        setError(null);
        setIsLoading(true);
        const response = await fetch('https://fakestoreapi.com/products',{
          signal: controller.signal
        });
        if(!response.ok){
          throw new Error("Error feching Products");          
        }

        const data: ProductResponse[] = await response.json();

        const products = data.map(product => ProductMapper.ResponseToProduct(product));

        cache = products;

        setProducts(products);
        setIsLoading(false);
        
      } catch (error) {
        if(error instanceof DOMException && error.name === 'AbortError'){
          return;
        }
        setError(error instanceof Error ? error : new Error('Unknown Error'));        
      }
    }

    getData();

    return () => {
      controller.abort();      
    }
  }, []);

  const addProduct = (product: Product) => {
    setProducts(prev => {
      const updated = [...prev, product];
      cache = updated;
      return updated;
    })
  }

  const deleteProduct = (id: number) => {
    setProducts(prev => {
      const updated = prev.filter(product => product.id !== id);
      cache = updated;
      return updated;
    })
  }
  
  return {
    products,
    isLoading,
    error,
    isError: error !== null,

    deleteProduct,
    addProduct,
  }
}
