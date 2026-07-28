import axios from "axios"

// export const getAll = async () => {
//     try{
//         const res = await axios.get('https://6a5f726db1933e9d25fc4ec3.mockapi.io/users');
//        return res.data
//     }catch(err){
//         throw err
//     }
// }

export const getUsersInfo = async () => {
    try{
        const res = await axios.get('https://6a5f726db1933e9d25fc4ec3.mockapi.io/users/info')
        return res.data
       
    }catch(err){
        throw err
    }
}


export const getAll = async () => {
    try{
        const res = await axios.get('https://693d6738f55f1be79302bcf1.mockapi.io/products');
       return res.data
    }catch(err){
        throw err
    }
}


export const getUsersComment = async () => {
    try{
        const res = await axios.get('https://6a5f726db1933e9d25fc4ec3.mockapi.io/users/comment');
        return res.data
    }catch(err){
        throw err
    }
}


export const PostUserInfo= async (data:any) =>{
    const res=await axios.post('https://6a5f726db1933e9d25fc4ec3.mockapi.io/users/info',data)
    return res.data
}



export const PostComment = async (newComment:any) => {
    try{
        const res = await axios.post('https://6a5f726db1933e9d25fc4ec3.mockapi.io/users/comment', newComment);
       return res.data
    }catch(err){
        throw err
    }
}

export const PostProduct= async (newProduct:any)=>{
  const res=await axios.post('https://693d6738f55f1be79302bcf1.mockapi.io/products',newProduct)
  return res.data
}


export const DeleteProduct= async (productId:number) =>{
    const res=await axios.delete(`https://693d6738f55f1be79302bcf1.mockapi.io/products/${productId}`)
    return res.data
}

export const DeleteUserInfo= async (userId:number)=>{
    const res =await axios.delete(`https://6a5f726db1933e9d25fc4ec3.mockapi.io/users/info/${userId}`)
    return res.data
}

export const  DeleteUserComment=async (commentId:number)=>{
   const res= await axios.delete(`https://6a5f726db1933e9d25fc4ec3.mockapi.io/users/comment/${commentId}`)
   return res.data
}

export const UpdateProduct=async ({productId,...productData}:{productId:number,data:any})=>{
   const res = await axios.put(`https://693d6738f55f1be79302bcf1.mockapi.io/products/${productId}`,productData)
   return res.data
}

export const UpdateUserInfo= async ({userId,...userInfoData}:{userId:number,userInfoData:any})=>{
   const res =await axios.put(`https://6a5f726db1933e9d25fc4ec3.mockapi.io/users/info/${userId}`,userInfoData)
    return res.data
}

export const UpdateUserComment= async ({commentId,...commentInfoData}:{commentId:number,commentInfoData:any})=>{
    const res= await axios.put(`https://6a5f726db1933e9d25fc4ec3.mockapi.io/users/comment/${commentId}`,commentInfoData)
   return res.data
}