import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useEditProduct } from "@/core/services/admin/mutate";

import {
  editedFieldList,
  type editedFieldType,
} from "@/core/contence/EditProductFields";

const editedProductInfoSchema = Yup.object().shape({
  editProTitle: Yup.string()
    .min(3, "کاراکتر وارد شده کمتر از حد مجاز است!")
    .max(20, "کاراکتر وارد شده بیشتر از حد مجاز است!"),
  // .required("عنوان محصول لازم است!"),
  editProPrice: Yup.number()
    .min(1, "قیمت وارد شده کمتر از حد مجاز است")
    .max(1000000000, "قیمت وارد شده بیشتر از حد مجاز است"),
  // .required("قیمت محصول لازم است!"),
  editProDescription: Yup.string()
    .min(10, "کاراکتر وارد شده کمتر از حد مجاز است!")
    .max(60, "کاراکتر وارد شده بیشتر از حد مجاز است!"),
  // .required("اطلاعات محصول لازم است!"),
});

function Modal({isOpen,setIsOpen,proId}:any) {
  const { mutate: editPro } = useEditProduct();

  return (
    <div 
    
    className="fixed inset-0 z-50 flex items-center justify-center bg-[#AAAAAA]/80 bg-opacity-50">
      <div className="bg-white h-110 w-220 flex flex-col gap-6 rounded-3xl p-8">
        <div className="flex justify-end ">
            <button onClick={()=>setIsOpen(!isOpen)} className="w-fit p-2 border rounded-full">close</button>
        </div>
        <div className="flex flec-col justify-center items-center gap-8">
             <Formik
          initialValues={{
            editProTitle: "",
            editProPrice: "",
            editProDescription: "",
          }}
          validationSchema={editedProductInfoSchema}
          onSubmit={(values) => {
            const editedPro = {
              id:proId,
              name: values.editProTitle,
              price: values.editProPrice,
              description: values.editProDescription,
            };
            editPro(editedPro);
            setIsOpen(!isOpen)
          }
        }
        >
          {({ errors, touched }) => (
            <Form>
              {editedFieldList.map((item: editedFieldType) => (
                <div key={item.id}>
                  <Field
                    name={item.name}
                    className="w-200 p-4 rounded-xl border"
                    placeholder={`please enter ${item.name} ... `}
                  />
                  {errors[item.name] && touched[item.name] && (
                    <p className="text-xs text-red-400">{errors[item.name]}</p>
                  )}
                </div>
              ))}

              <button
                type="submit"
                className="border rounded-xl font-bold w-4/12 py-3 hover:bg-gray-400 hover:text-white"
              >
                submit
              </button>
            </Form>
          )}
        </Formik>
        </div>
      </div>
    </div>
  );
}

export default Modal;
