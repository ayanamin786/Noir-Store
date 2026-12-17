"use client";
import { money, shippingFor } from "@/lib/utils";
export default function OrderSummary({ cart, subtotal }) {
  const shipping = shippingFor(subtotal);
  return <aside className="order-summary"><h3>Order summary</h3><div className="summary-lines">{cart.map(item => <div className="summary-product" key={item.id}><span>{item.title} <small>× {item.quantity}</small></span><b>{money(item.price * item.quantity)}</b></div>)}</div><div className="summary-row"><span>Subtotal</span><b>{money(subtotal)}</b></div><div className="summary-row"><span>Shipping</span><b>{shipping ? money(shipping) : "Complimentary"}</b></div>{subtotal > 0 && subtotal < 100 && <p className="shipping-note">You’re {money(100 - subtotal)} away from complimentary shipping.</p>}<div className="summary-total"><span>Total</span><strong>{money(subtotal + shipping)}</strong></div><p className="tax-note">Taxes included where applicable.</p></aside>;
}
