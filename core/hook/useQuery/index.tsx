import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {useGetAll} from "@/core/services/admin/query"
import { keyGetAll } from "@/core/services/admin/key";

 const usePost=()=>{
    const queryKey=['product']
    const queryFn= async()=>await axios.get("https://693d6738f55f1be79302bcf1.mockapi.io/products").then(res=>res.data)
    return useQuery({queryKey,queryFn})
}

export {usePost}

// const useGetProduct=()=>{
//     const queryKey=keyGetAll
//     const queryFn=async()=>await axios.get('api/products')
//    return useQuery({queryKey:['product'],queryFn})

// }

// export {useGetProduct}