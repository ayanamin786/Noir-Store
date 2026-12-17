import Link from "next/link";
import { CircleAlert } from "lucide-react";

export default async function SuccessPage({searchParams}) {
 const params=await searchParams;
 const returnedFromStripe=params?.payment==="complete";
 return <div className="shell page-shell"><div className="success-panel"><div className="success-icon warning"><CircleAlert size={32}/></div><span className="eyebrow">{returnedFromStripe?"RETURNED FROM STRIPE":"PAYMENT STATUS UNKNOWN"}</span><h1>Payment<br/><em>not verified.</em></h1><p>{returnedFromStripe?"Stripe returned you to the store, but this fixed Payment Link does not let the store verify the payment automatically. Check Stripe’s confirmation before contacting us about your order.":"If you have already paid, check your Stripe confirmation. The cart has not been cleared because this store cannot verify Payment Link payments automatically."}</p><Link href="/cart" className="button button-dark">Return to your bag</Link></div></div>;
}
