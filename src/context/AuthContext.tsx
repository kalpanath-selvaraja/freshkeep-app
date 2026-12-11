import { createContext, useEffect, useState, ReactNode, useCallback , useMemo  } from "react"
import { onAuthStateChanged, User } from "firebase/auth"
import { auth } from "../services/firebase"
import {logoutUser} from "../services/auth.service"




interface AuthContextType {
  user: User | null
  loading: boolean
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  logout: async () => {},
})

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const logout = useCallback(async() => {
    await logoutUser()
  }, [ ])

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (usr) => {
        setUser(usr)
        setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  const value = useMemo(() => ({ user, loading, logout }), [user, loading, logout])

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}