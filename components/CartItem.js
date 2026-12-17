"use client";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { money } from "@/lib/utils";
export default function CartItem({ item, updateQuantity, removeFromCart }) {
  return <div className="cart-item"><Link href={`/product/${item.id}`} className="cart-thumb"><Image src={item.image} alt={item.title} fill sizes="120px" unoptimized/></Link><div className="cart-info"><span className="eyebrow">{item.category}</span><Link href={`/product/${item.id}`} className="cart-title">{item.title}</Link><span className="cart-price">{money(item.price)}</span><div className="quantity-control"><button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease quantity"><Minus size={13}/></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity"><Plus size={13}/></button></div></div><div className="cart-end"><strong>{money(item.price * item.quantity)}</strong><button className="remove-button" onClick={() => removeFromCart(item.id)} aria-label="Remove item"><X size={17}/></button></div></div>;
}
