"use client";
import Link from "next/link";
import { useShop } from "@/context/ShopContext";
import CheckoutForm from "@/components/CheckoutForm";
import OrderSummary from "@/components/OrderSummary";
import EmptyState from "@/components/EmptyState";
export default function CheckoutPage() {
 const {cart,subtotal,ready}=useShop();
 return <div className="shell page-shell"><div className="page-hero compact-hero"><span className="eyebrow">ALMOST YOURS</span><h1>Check <em>out.</em></h1><p>A few details, then it’s on its way.</p></div>{ready&&!cart.length?<EmptyState title="Your bag is empty." action="Back to shop"/>:<div className="checkout-layout"><CheckoutForm/><div className="checkout-aside"><OrderSummary cart={cart} subtotal={subtotal}/><p className="secure-note">This cart summary is for reference only. The Stripe link charges the fixed amount configured in Stripe, not this cart’s total.</p></div></div>}</div>;
}
