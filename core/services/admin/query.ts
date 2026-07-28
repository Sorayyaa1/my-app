

import { useQuery } from "@tanstack/react-query"
import { keyGetAll} from "./key"
import { getAll,getUsersComment,getUsersInfo } from "./api"



export const useGetAll = () => {
    return useQuery({
        queryKey: keyGetAll() ,
        queryFn: () => getAll()
    })
}

// export const useGetUserInfo=()=>{
//     return useQuery({
//         queryKey:keyUser.info(),
//         queryFn:()=>getUsersInfo()
//     })
// }

// export const useGetUserComment=()=>{
//     return useQuery({
//         queryKey:keyUser.comment(),
//         queryFn:()=>getUsersComment()
//     })
// }