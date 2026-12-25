"use client";
import { useState } from "react";
import { useStore } from "./store-provider";
export function CartLink(){const {cartCount}=useStore();return <a className="header-cta" href="/cart">Bag ({cartCount}) <b>↗</b></a>}
export function ProductActions({slug}:{slug:string}) {
 const {addToCart,wishlist,toggleWishlist}=useStore(); const [added,setAdded]=useState(false); const saved=wishlist.includes(slug);
 function add(){addToCart(slug);setAdded(true);window.setTimeout(()=>setAdded(false),1400);}
 return <div className="product-actions"><button className="button" onClick={add}>{added?"Added to bag ✓":"Add to bag"} <b>＋</b></button><button className="wishlist-button" onClick={()=>toggleWishlist(slug)} aria-pressed={saved}>{saved?"♥ Saved to wishlist":"♡ Add to wishlist"}</button></div>;
}
export function WishlistToggle({slug}:{slug:string}){const {wishlist,toggleWishlist}=useStore();const saved=wishlist.includes(slug);return <button className="wishlist-chip" onClick={()=>toggleWishlist(slug)} aria-label={saved?"Remove from wishlist":"Add to wishlist"} aria-pressed={saved}>{saved?"♥":"♡"}</button>}
