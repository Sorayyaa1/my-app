export async function GetPosts(){
    const res= await fetch("https://jsonplaceholder.typicode.com/posts")
    const data=await res.json()
    try{
      return data
    }catch(error){
        console.log("خطا در دریافت داده ها")
    }
}