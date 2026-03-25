import { ProductForm } from "./components/ProductForm";
import { ProductTable } from "./components/ProductTable";
import { SearchBar } from "./components/SearchBar";
import { Button } from "./components/ui/button";
import { Spinner } from "./components/ui/spinner";
import { useFilterProduct } from "./hooks/useFilterProduct";
import { useProducts } from "./hooks/useProducts";

export function App() {
  const {isLoading, isError, error, products, addProduct, deleteProduct} = useProducts();
  const {filteredProducts, onFilter} = useFilterProduct(products);
  return (
      <div className="flex-row flex-wrap items-center gap-2 md:flex-row p-4">
        {/* <div className="box"></div> */}
        <div className="sidebar">
          <SearchBar onSearch={onFilter}/>
          <ProductForm addProduct={addProduct}/>
        </div>
        <div className="content">
          {
            isLoading
            ? (<Button disabled size="sm">
                <Spinner data-icon="inline-start" />
                Loading Products...
              </Button>)
            : isError
            ? <span>{error instanceof Error ? error?.message : 'Unknown error'}</span>
            : <ProductTable products={filteredProducts} deleteProduct={deleteProduct}/>
          }
        </div>
      </div>
  )
}

export default App
