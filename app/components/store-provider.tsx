"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
export type CartLine = { slug:string; quantity:number };
type StoreContextValue = { cart:CartLine[]; wishlist:string[]; hydrated:boolean; addToCart:(slug:string)=>void; updateQuantity:(slug:string,quantity:number)=>void; removeFromCart:(slug:string)=>void; toggleWishlist:(slug:string)=>void; cartCount:number };
const StoreContext = createContext<StoreContextValue | null>(null);
const STORAGE_KEY = "elvora-store-v1";
export function StoreProvider({children}:{children:ReactNode}) {
  const [cart,setCart] = useState<CartLine[]>([]);
  const [wishlist,setWishlist] = useState<string[]>([]);
  const [hydrated,setHydrated] = useState(false);
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if(saved){const parsed=JSON.parse(saved);setCart(Array.isArray(parsed.cart)?parsed.cart:[]);setWishlist(Array.isArray(parsed.wishlist)?parsed.wishlist:[]);}
    } catch { window.localStorage.removeItem(STORAGE_KEY); }
    setHydrated(true);
  },[]);
  useEffect(() => { if(hydrated) window.localStorage.setItem(STORAGE_KEY,JSON.stringify({cart,wishlist})); },[cart,wishlist,hydrated]);
  const addToCart = useCallback((slug:string) => setCart(current => {const found=current.find(item=>item.slug===slug);return found?current.map(item=>item.slug===slug?{...item,quantity:Math.min(item.quantity+1,20)}:item):[...current,{slug,quantity:1}]}),[]);
  const updateQuantity = useCallback((slug:string,quantity:number) => setCart(current=>quantity<1?current.filter(item=>item.slug!==slug):current.map(item=>item.slug===slug?{...item,quantity:Math.min(quantity,20)}:item)),[]);
  const removeFromCart = useCallback((slug:string) => setCart(current=>current.filter(item=>item.slug!==slug)),[]);
  const toggleWishlist = useCallback((slug:string) => setWishlist(current=>current.includes(slug)?current.filter(item=>item!==slug):[...current,slug]),[]);
  const cartCount = cart.reduce((sum,item)=>sum+item.quantity,0);
  const value = useMemo(()=>({cart,wishlist,hydrated,addToCart,updateQuantity,removeFromCart,toggleWishlist,cartCount}),[cart,wishlist,hydrated,addToCart,updateQuantity,removeFromCart,toggleWishlist,cartCount]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export function useStore(){const context=useContext(StoreContext);if(!context)throw new Error("useStore must be used inside StoreProvider");return context;}
