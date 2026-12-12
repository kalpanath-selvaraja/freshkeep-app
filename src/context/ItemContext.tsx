import { createContext, ReactNode, useCallback, useEffect, useState } from "react"
import { useAuth } from "@/hooks/useAuth"
import { addItem, getAllItems, updateItem, deleteItem, markedAsUsed } from "../services/item.service"
import { Item, NewItemInput } from "@/types/item"
import { syncReminders } from "@/services/notification.service"
import { useSettings } from "@/hooks/useSettings"

type ItemContextType = {
  items: Item[]
  loading: boolean
  error: string | null
  loadItems: () => Promise<void>
  add: (input: NewItemInput) => Promise<void>
  update: (itemId: string, fields: Partial<NewItemInput>) => Promise<void>
  remove: (itemId: string) => Promise<void>
  markItemUsed: (itemId: string) => Promise<void>
}

export const ItemContext = createContext<ItemContextType>({
  items: [],
  loading: false,
  error: null,
  loadItems: async () => {},
  add: async () => {},
  update: async () => {},
  remove: async () => {},
  markItemUsed: async () => {},
})


export const ItemProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth()
  const { settings, loading : settingsLoading} = useSettings()
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {

    if(settingsLoading) {
      return
    }

    syncReminders(items , settings).catch((error) =>
      console.warn('Reminder sync Failied :' , error)
    )
  }, [items , settings, settingsLoading])

  const loadItems = useCallback(async () => {

    if (!user) return

    setLoading(true)
    setError(null)
    try{
        setItems(await getAllItems(user.uid))
    }catch (e) {
        setError("Couldn't load your items")
    } finally {
        setLoading(false)
    }

  }, [user])

  // fetch when someone logs in clear when they log out
  useEffect(() => {
    if (user) loadItems()
    else setItems([])
  }, [user, loadItems])

  const add = async (input: NewItemInput) => {
    if (!user) throw new Error("User not authenticated.")
    await addItem(user.uid, input)
    await loadItems()
  }


  const update = async (itemId: string, fields: Partial<NewItemInput>) => {
    if (!user) throw new Error("User not authenticated.")
    await updateItem(user.uid, itemId, fields)
    await loadItems()
  }

  const remove = async (itemId: string) => {
    if (!user) throw new Error("User not authenticated.")
    await deleteItem(user.uid, itemId)
    await loadItems()
  }

  const markItemUsed = async (itemId: string) => {
    if (!user) throw new Error("User not authenticated.")
    await markedAsUsed(user.uid, itemId)
    await loadItems()
  }

  return (
    <ItemContext.Provider value={{ items, loading, error, loadItems, add , update, remove, markItemUsed }}>
      {children}
    </ItemContext.Provider>
  )
}