type fieldValues = {
  proTitle: string;
  proPrice: string;
  proDescription: string;
};


export interface fieldType {
  id:number 
  name:keyof fieldValues
  type:string
}
export const fieldList:fieldType[] = [
  { id: 1, name: "proTitle", type: "text" },
  { id: 2, name: "proPrice", type: "number" },
  { id: 3, name: "proDescription", type: "text" },
];