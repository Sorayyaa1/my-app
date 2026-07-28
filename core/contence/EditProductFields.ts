type editedFieldValues = {
  editProTitle: string;
  editProPrice: string;
  editProDescription: string;
};


export interface editedFieldType {
  id:number 
  name:keyof editedFieldValues
  type:string
}
export const editedFieldList:editedFieldType [] = [
  { id: 1, name: "editProTitle", type: "text" },
  { id: 2, name: "editProPrice", type: "number" },
  { id: 3, name: "editProDescription", type: "text" },
];