"use client"

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react"

export type CartLine = {
  id: string
  slug: string
  name: string
  price: number
  qty: number
  size?: string
  color?: string
  kind: string
  concept?: boolean
}

type CartContextValue = {
  items: CartLine[]
  count: number
  subtotal: number
  addItem: (item: Omit<CartLine, "id" | "qty"> & { qty?: number }) => void
  setQty: (id: string, qty: number) => void
  remove: (id: string) => void
  clear: () => void
  open: boolean
  setOpen: (open: boolean) => void
}

const STORAGE_KEY = "robot-swag-cart"
const EVENT = "robot-swag-cart"
const EMPTY: CartLine[] = []
const CartContext = createContext<CartContextValue | null>(null)

let cachedRaw: string | null | undefined
let cachedItems: CartLine[] = EMPTY

function lineId(item: Pick<CartLine, "slug" | "size" | "color" | "concept">) {
  return [item.slug, item.size ?? "os", item.color ?? "default", item.concept ? "c" : "sku"].join(":")
}

function readItems(): CartLine[] {
  if (typeof window === "undefined") return EMPTY
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw === cachedRaw) return cachedItems
  cachedRaw = raw
  try {
    cachedItems = raw ? (JSON.parse(raw) as CartLine[]) : EMPTY
  } catch {
    cachedItems = EMPTY
  }
  return cachedItems
}

function persist(next: CartLine[]) {
  cachedItems = next
  cachedRaw = JSON.stringify(next)
  localStorage.setItem(STORAGE_KEY, cachedRaw)
  window.dispatchEvent(new Event(EVENT))
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(EVENT, onStoreChange)
  window.addEventListener("storage", onStoreChange)
  return () => {
    window.removeEventListener(EVENT, onStoreChange)
    window.removeEventListener("storage", onStoreChange)
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, readItems, () => EMPTY)
  const [open, setOpen] = useState(false)

  const addItem = useCallback(
    (item: Omit<CartLine, "id" | "qty"> & { qty?: number }) => {
      const id = lineId(item)
      const current = readItems()
      const existing = current.find((line) => line.id === id)
      const next = existing
        ? current.map((line) =>
            line.id === id ? { ...line, qty: line.qty + (item.qty ?? 1) } : line
          )
        : [...current, { ...item, id, qty: item.qty ?? 1 }]
      persist(next)
      setOpen(true)
    },
    []
  )

  const setQty = useCallback((id: string, qty: number) => {
    const current = readItems()
    persist(
      qty <= 0
        ? current.filter((line) => line.id !== id)
        : current.map((line) => (line.id === id ? { ...line, qty } : line))
    )
  }, [])

  const remove = useCallback((id: string) => {
    persist(readItems().filter((line) => line.id !== id))
  }, [])

  const clear = useCallback(() => persist([]), [])

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, item) => sum + item.qty, 0)
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)
    return {
      items,
      count,
      subtotal,
      open,
      setOpen,
      addItem,
      setQty,
      remove,
      clear,
    }
  }, [items, open, addItem, setQty, remove, clear])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error("useCart must be used within CartProvider")
  return context
}