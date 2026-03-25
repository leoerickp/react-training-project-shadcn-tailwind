import { useEffect, useState } from "react"
import { useDebounceValue } from '../hooks/useDebounceValue';
import { Card } from "./ui/card";
import { Field, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";

interface Props {
  onSearch: (text: string) => void
}

export const SearchBar = ({onSearch}: Props) => {  
  const [filterText, setFilterText] = useState('');
  const debounceValue = useDebounceValue(filterText);
  useEffect(() => {
    onSearch(debounceValue);
  }, [debounceValue, onSearch]);
  
  return (
    <Card className="p-6">
      <Field>
        <FieldLabel htmlFor="filterText">Search: </FieldLabel>
        <Input type="text" name="filterText" id="filterText" placeholder="Filter text"  value={filterText} onChange={(e)=>setFilterText(e.target.value)}/>
      </Field>
    </Card>
  )
}
