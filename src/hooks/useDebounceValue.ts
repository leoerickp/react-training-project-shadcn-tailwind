import { useEffect, useState } from "react"

export const useDebounceValue = (input: string = '', time: number = 500) => {
  const [debounceValue, setDebounceValue] = useState('');

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebounceValue(input);
    }, time);
  
    return () => {
      clearTimeout(timeoutId);
    }
  }, [input, time])
  

  return debounceValue;
}
