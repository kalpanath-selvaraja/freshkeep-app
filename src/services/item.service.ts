import { addDoc, updateDoc, doc, collection, getDocs, orderBy, query, deleteDoc } from "firebase/firestore";
import { db } from "./firebase";
import { Item, NewItemInput } from "@/types/item";

const itemsRef = (uid: string) => collection(db, "users", uid, "items")


//  Create / Add Item 

export const addItem = (uid:string, input: NewItemInput) => {
  return addDoc(itemsRef(uid) , {
    ...input,
    createdAt: new Date().toISOString(),
    status: "active"
  })
}


export const updateItem = (uid: string, itemId: string, updatedFields: Partial<NewItemInput>) => {
  
  return updateDoc(doc(
    itemsRef(uid), 
    itemId), 
    updatedFields
  )

}


export const deleteItem = (uid: string, itemId: string) => { 

  const itemDocRef = doc(itemsRef(uid), itemId);
  return deleteDoc(itemDocRef);

}

export const markedAsUsed = (uid: string, itemId: string) => {

  const itemDocRef = doc(itemsRef(uid), itemId);
  return updateDoc(itemDocRef, { status: "used" });

}

export const getAllItems = async (uid: string): Promise<Item[]> => {

  const snapshot = await getDocs(query(itemsRef(uid), orderBy("expiryDate")))

  return snapshot.docs.map((d) => {

    const data = d.data()
    
    return {
      id: d.id,
      name: data.name,
      brand: data.brand,
      category: data.category,
      barcode: data.barcode,
      expiryDate: data.expiryDate,
      createdAt: data.createdAt,
      status: data.status,
    }
  })
}
