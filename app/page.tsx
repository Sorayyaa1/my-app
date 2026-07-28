"use client";

import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useAddProduct, proInfoType } from "@/core/services/admin/mutate";
import { useDeleteProduct } from "@/core/services/admin/mutate"
import {fieldList,type fieldType} from "@/core/contence/AddProductFields"
import Modal from "@/components/ui/EditProductModal";
import { useGetAll } from "@/core/services/admin/query";
import { useSendData } from "@/core/services/admin/mutate";
import { useState } from "react";
//import {useGetProduct}  from "@/core/hook/useQuery";

const productInfoSchema = Yup.object().shape({
  proTitle: Yup.string()
    .min(3, "کاراکتر وارد شده کمتر از حد مجاز است!")
    .max(20, "کاراکتر وارد شده بیشتر از حد مجاز است!")
    .required("عنوان محصول لازم است!"),
  proPrice: Yup.number()
    .min(1,"قیمت وارد شده کمتر از حد مجاز است")
    .max(1000000000,"قیمت وارد شده بیشتر از حد مجاز است") 
    .required("قیمت محصول لازم است!"), 
    proDescription: Yup.string()
    .min(10, "کاراکتر وارد شده کمتر از حد مجاز است!")
    .max(60, "کاراکتر وارد شده بیشتر از حد مجاز است!")
    .required("اطلاعات محصول لازم است!"),
});

export default function Home() {
  const { isLoading, data } = useGetAll();
    const { mutate } = useAddProduct();
  const { mutate: DeletePro } = useDeleteProduct();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [proId,setProId]=useState<number | null>(null);
  // console.log("data", data);
  // const {data:Data , isLoading:Loading ,} = useGetAll()
  // console.log("Data",Data)
  // const  sendData =useSendData()

  // sendData.mutate("adfsd" as any , {
  //   onSuccess: () => {
      
  //   }
  // }
  // )

  console.log(data)

  if (isLoading)
    return <p className="text-center pt-20 text-3xl font-bold">Loading ...</p>;

  function deleteProductHandler(id: any) {
    DeletePro(id);
  }

  return (
    <div className=" flex flex-col gap-4 p-8">
      <div className="w-full flex flex-row justify-between border">
        <Formik
          initialValues={{
            proTitle: "",
            proPrice: "",
            proDescription: "",
          }}
          validationSchema={productInfoSchema}
          onSubmit={(values) => {
            const proInfo = {
              id: Date.now(),
              name: values.proTitle,
              price: values.proPrice,
              description: values.proDescription,
            };
            mutate(proInfo);
          }}
        >
          {({ errors, touched }) => (
            <Form className="flex">
              {fieldList.map((item:fieldType) => (
                <div key={item.id}>
                  <Field name={item.name} className="w-100 p-4 rounded-xl border" placeholder={`please enter ${item.name} ... `} />
                  {errors[item.name] && touched[item.name] && (
                    <p className="text-xs text-red-400">{errors[item.name]}</p>
                  )}
                </div>
              ))}

              <button
                type="submit"
                className="border rounded-xl font-bold w-2/12 py-1 hover:bg-gray-400 hover:text-white"
              >
                Add
              </button>
            </Form>
          )}
        </Formik>
      </div>
      <div className="grid grid-cols-6 gap-6">
        {data?.map((item: proInfoType) => (
          <div
            key={item.id}
            className="flex flex-col gap-4 border rounded-xl p-4"
          >
            <p className="font-bold text-sm h-10">
              title: <span className="text-gray-500">{item.name}</span>
            </p>
            <p className="font-bold text-sm h-10">
              price: <span className="text-gray-500">{item.price}</span>
            </p>
            <p className="font-bold text-sm  h-20 ">
              description:{" "}
              <span className="text-gray-500 text-xs">{item.description}</span>
            </p>
            <div className="flex justify-between">
              <button
                value={item.id}
                onClick={() => deleteProductHandler(item.id)}
                className="border rounded-xl text-xs font-bold px-4 py-1 hover:bg-gray-400 hover:text-white "
              >
                Delete
              </button>
              <button
                onClick={() => {
                  setIsOpen(!isOpen)
                  setProId(item.id)
                }}
                className="border rounded-xl text-xs font-bold px-4 py-1 hover:bg-gray-400 hover:text-white"
              >
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
      {
        isOpen && 
        <Modal isOpen={isOpen} setIsOpen={setIsOpen} proId={proId} />
      }
    </div>
  );
}
