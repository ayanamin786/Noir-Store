"use client";
import { useState } from "react";
import { Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import { useShop } from "@/context/ShopContext";
export default function ProductActions({product}) {
 const [qty,setQty]=useState(1); const {addToCart,toggleWishlist,isWishlisted}=useShop();
 return <div className="detail-actions"><div className="quantity-control large-quantity"><button onClick={()=>setQty(Math.max(1,qty-1))}><Minus size={14}/></button><span>{qty}</span><button onClick={()=>setQty(Math.min(20,qty+1))}><Plus size={14}/></button></div><button className="button button-dark add-detail" onClick={()=>addToCart(product,qty)}><ShoppingBag size={17}/> Add to bag</button><button className={`detail-heart ${isWishlisted(product.id)?"active":""}`} onClick={()=>toggleWishlist(product)} aria-label="Add to wishlist"><Heart size={19} fill={isWishlisted(product.id)?"currentColor":"none"}/></button></div>;
}
