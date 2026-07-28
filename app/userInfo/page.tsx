"use client";

import { useGetUserInfo } from "@/core/services/admin/query";

function DisplayUserInfo() {
  const { isLoading, data } = useGetUserInfo();
  if (isLoading)
    return (
      <p className="text-center pt-10 text-5xl font-bold text-green-400">
        is loading ...
      </p>
    );
  console.log("data", data);
  return (
    <div className="flex flex-col gap-8 pt-10 items-center">
      <p className="text-5xl font-bold text-pink-400">USER INFO</p>
      <div className="grid grid-cols-6 gap-6 w-11/12 mx-auto">
        {data?.map((user: any) => (
          <div
            key={user.id}
            className=" flex flex-col gap-4 items-center border border-pink-400 rounded-xl p-4"
          >
            <p>{user.firstName}</p>
            <p>{user.lastName}</p>
            <p>{user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DisplayUserInfo;
