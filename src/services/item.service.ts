import { addDoc, collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "./firebase";
import { Item, NewItemInput } from "@/types/item";

const itemsRef = (uid: string) => collection(db, "users", uid, "items")


//  Create / Add Item 

export const addItem = (uid:string, input: NewItemInput) => {
  addDoc(itemsRef(uid) , {
    ...input,
    createdAt: new Date().toISOString(),
    status: "active"
  })
}

