import type { Product } from "../interfaces/products.interface"
import { Button } from "./ui/button";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";

interface Props {
  products: Product[];
  deleteProduct: (id: number) => void;
}
export const ProductTable = ({products, deleteProduct}:Props) => {
  return (
    <div className="table-container">
      <Table>
        <TableCaption>Product List</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>        
        </TableHeader>
        <TableBody>
          {
            products.map(({id, title, price, category})=>(
              <TableRow key={id}>
                <TableCell>{title}</TableCell>
                <TableCell>{price}</TableCell>
                <TableCell>{category}</TableCell>
                <TableCell>
                  <Button variant={'destructive'} onClick={() => deleteProduct(id)}>Delete</Button>
                </TableCell>
              </TableRow>

            ))
          }
        </TableBody>
      </Table>
    </div>
  )
}
