export const CATEGORIES = ["dairy", "drinks", "produce", "meat", "pantry", "other"] as const
export type Category = (typeof CATEGORIES)[number]
export type ItemStatus = "active" | "used" | "expired"

export type Item = {
  id: string
  name: string
  brand: string
  category: Category
  barcode: string | null
  expiryDate: string
  createdAt: string
  status: ItemStatus
}



export type NewItemInput = Omit<Item, "id" | "createdAt" | "status">

// Omit means an Item, minus these fields The form doesnt know the id Firestore makes it the creation time or the status

