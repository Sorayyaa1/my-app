import { useMutation, useQueryClient } from "@tanstack/react-query"
import { keyGetAll } from "./key"
import { DeleteProduct, getAll, PostComment, PostProduct, UpdateProduct  } from "./api"

export const useSendData = () => {
    const queryClinet = useQueryClient()
    return useMutation({
        mutationFn: (data) => PostComment (data),
        onSuccess: () => {
            queryClinet.invalidateQueries("getall" as any)
        }
    })
}

export interface proInfoType{
  id:number 
  name:string 
  price:number 
  description:string
}


function useAddProduct() {
    const queryClinet = useQueryClient()
    return useMutation({
        mutationFn:(proInfo)=>PostProduct(proInfo),
        onSuccess:()=>{
            queryClinet.invalidateQueries("getall" as any)
        }
    })
}

export { useAddProduct};


export function useDeleteProduct(){
    const queryClinet = useQueryClient()
    return useMutation({
        mutationFn:(productId:number)=>DeleteProduct(productId),
        onSuccess:()=>{
            queryClinet.invalidateQueries("product" as any)
        }
    })
}

export function useEditProduct(){
    const queryClinet = useQueryClient()
    return useMutation({
        mutationFn:({id,...proInfo}:any)=>UpdateProduct({id,...proInfo}),
        onSuccess:()=>{
            queryClinet.invalidateQueries("getall" as any)
        }
    })
}

 


