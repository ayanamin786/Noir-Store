"use client";
import { useState } from "react";
import { useShop } from "@/context/ShopContext";
import toast from "react-hot-toast";

const PAYMENT_LINK = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK || "https://buy.stripe.com/test_7sY4gB8Wd22gfSidn31kA02";

export default function CheckoutForm() {
  const { cart } = useShop();
  let total = Math.round(cart.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100);
  const [email, setEmail] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    if (!cart.length) return toast.error("Your bag is empty.");
    try {
      const url = new URL(PAYMENT_LINK);
      url.searchParams.set("prefilled_amount", total);
      window.location.assign(url.toString());
    } catch { toast.error("The Stripe payment link is invalid. Please contact the store."); }
  };
  return <form className="checkout-form" onSubmit={submit}>
    <div className="form-heading"><span className="eyebrow">01 / YOUR DETAILS</span><h2>Where should we send your receipt?</h2></div>
    <div className="form-grid">
      <label className="field full">Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="email" placeholder="you@example.com"/></label>
    </div>
    <div className="checkout-submit"><p>Your email will be prefilled on Stripe. This fixed payment link does not include your cart items or total. Verify the amount on Stripe before paying; it may differ from your cart.</p><button className="button button-dark" disabled={!cart.length}>Continue to Stripe</button></div>
  </form>;
}
