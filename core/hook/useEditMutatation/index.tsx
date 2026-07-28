import { useMutation } from "@tanstack/react-query";
import axios from "axios";

 function useEditProduct(){
   const mutationFn=({id,...proInfo}:any)=> axios.put(`https://693d6738f55f1be79302bcf1.mockapi.io/products/${id}`,proInfo)
   return useMutation({mutationFn})
}

export {useEditProduct}