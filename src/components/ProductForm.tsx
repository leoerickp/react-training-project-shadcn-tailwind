import { useState } from "react";
import type { Product } from "../interfaces/products.interface";
import { Button } from "./ui/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "./ui/field";
import {
  Card,
} from "./ui/card";
import { Input } from "./ui/input";

interface Props{
  addProduct: (product: Product) => void;
}


export const ProductForm = ({addProduct}: Props) => {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState(0);
  const [category, setCategory] = useState('electronics');

  const onSubmit = (e:React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newProduct: Product = {
      id: new Date().getTime(),
      title,
      price,
      category: category,
    }

    addProduct(newProduct);

    setTitle('');
    setPrice(0);
    setCategory('electronics');
  }

  return (
    <Card className="p-6">
      <form onSubmit={(e)=>onSubmit(e)}>
        <FieldGroup>
          <FieldSet>
            <FieldLegend>Product Form</FieldLegend>
          </FieldSet>
          <FieldSeparator/>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="title">Title: </FieldLabel>
              <Input
                type="text" 
                name="title" 
                id="title" 
                placeholder="Title"
                value = {title}
                onChange={(e)=>setTitle(e.target.value)}
                required
              />
            </Field>
          </FieldGroup>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="price">Price: </FieldLabel>
              <Input
                type="number" 
                name="price" 
                id="price" 
                placeholder="Price"
                value = {price}
                onChange={(e)=>setPrice(Number(e.target.value))}
                required
              />
            </Field>
          </FieldGroup>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="category">Category: </FieldLabel>
              <Input
                type="text" 
                name="category" 
              id="category" 
              placeholder="Category"
              value = {category}
              onChange={(e)=>setCategory(e.target.value)}
              required
            />
            </Field>
          </FieldGroup>
          <Button variant="default" type="submit">Create</Button>
        </FieldGroup>
      </form>
    </Card>
  )
}
