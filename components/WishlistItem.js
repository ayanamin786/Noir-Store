"use client";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, X } from "lucide-react";
import { money } from "@/lib/utils";
export default function WishlistItem({ item, addToCart, toggleWishlist }) {
  return <div className="wish-item"><Link href={`/product/${item.id}`} className="wish-thumb"><Image src={item.image} alt={item.title} fill sizes="120px" unoptimized/></Link><div className="wish-info"><span className="eyebrow">{item.category}</span><Link href={`/product/${item.id}`} className="cart-title">{item.title}</Link><strong>{money(item.price)}</strong><button className="text-action" onClick={() => addToCart(item)}><ShoppingBag size={14}/> Add to bag</button></div><button className="remove-button" onClick={() => toggleWishlist(item)} aria-label="Remove from wishlist"><X size={17}/></button></div>;
}
