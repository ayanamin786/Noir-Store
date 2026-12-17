import Link from "next/link";
export default function PaymentPage() {
 return <div className="shell page-shell"><div className="empty-state large-empty"><span className="eyebrow">SECURE CHECKOUT</span><h2>Payment is handled securely by Stripe.</h2><p>Continue from your bag to open the store’s Stripe Payment Link. It uses a fixed amount and does not automatically include your cart items or total.</p><Link href="/cart" className="button button-dark">Return to your bag</Link></div></div>;
}
