import { useCallback, useMemo, useState } from "react"
import type { Product } from "../interfaces/products.interface"

export const useFilterProduct = (products: Product[]) => {
  const [filterText, setFilterText] = useState('');

  const filteredProducts: Product[] = useMemo(()=>{
    const loweredText = filterText.trim().toLowerCase();
    if(loweredText === '') {
      return products;      
    }
    
    return products.filter(product => product.title.toLowerCase().includes(loweredText) || product.category.toLowerCase().includes(loweredText));

  }, [filterText, products]);

  const onFilter = useCallback((text: string) => {
      setFilterText(text)
    },[]);
   
  
  return {
    filteredProducts,

    onFilter,
  }
}
