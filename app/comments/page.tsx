"use client"

import { useGetUserComment } from "@/core/services/admin/query"

function DisplayComments(){
    const {isLoading,data}=useGetUserComment()
    
    if(isLoading) return <div className="flex flex-col gap-2 text-blue-400 text-5xl font bold items-center">
        <p>Please wait</p>
        <p>Data is loading ...</p>
    </div>

    return(
        <div className="flex flex-col gap-8 pt-10 items-center">
            <p className="text-5xl font-bold text-blue-400">USER's COMMENT</p>
            <div className="grid grid-cols-6 gap-6 w-11/12 mx-auto">
                {
            data?.map((comment:any)=>(
              <div key={comment.id} className=" flex flex-col gap-4 items-center border border-blue-400 rounded-xl p-4">
                <p>{comment.title}</p>
                <p>{comment.body}</p>
              </div>
            ))
          }
            </div>
        </div>
    )
}

export default DisplayComments