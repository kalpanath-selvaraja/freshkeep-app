import { useContext } from "react"
import { ItemContext } from "@/context/ItemContext"

export const useItems = () => useContext(ItemContext)