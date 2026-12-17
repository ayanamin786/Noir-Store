"use client";
import Link from "next/link";
import EmptyState from "@/components/EmptyState";
import CartItem from "@/components/CartItem";
import OrderSummary from "@/components/OrderSummary";
import { useShop } from "@/context/ShopContext";
export default function CartPage() {
 const {cart,subtotal,updateQuantity,removeFromCart,ready}=useShop();
 return <div className="shell page-shell"><div className="page-hero compact-hero"><span className="eyebrow">YOUR SELECTION</span><h1>Your <em>bag.</em></h1><p>Good choices. We’ll keep them safe for you.</p></div>{ready&&!cart.length?<EmptyState/>:<div className="cart-layout"><div className="cart-list">{cart.map(item=><CartItem key={item.id} item={item} updateQuantity={updateQuantity} removeFromCart={removeFromCart}/>)}</div><div className="cart-summary"><OrderSummary cart={cart} subtotal={subtotal}/><Link href="/checkout" className={`button button-dark full-button ${!cart.length?"disabled-link":""}`}>Continue to checkout</Link><Link href="/shop" className="continue-link">Continue shopping</Link></div></div>}</div>;
}
