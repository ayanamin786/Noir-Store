import Image from "next/image";
import Link from "next/link";
import { Star, ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProduct,getProducts } from "@/lib/api";
import { money } from "@/lib/utils";
import ProductGrid from "@/components/ProductGrid";
import ProductActions from "./product-actions";

export async function generateMetadata({params}) { const {id}=await params; try {const p=await getProduct(id);return {title:`${p.title} — NOIR`};}catch{return {title:"Product — NOIR"};} }
export default async function ProductPage({params}) {
  const {id}=await params; let product,all=[];
  try { [product,all]=await Promise.all([getProduct(id),getProducts()]); } catch { return <div className="shell page-shell"><div className="error-state"><h2>We couldn’t find that piece.</h2><Link href="/shop" className="under-link">Back to the collection <ArrowUpRight size={15}/></Link></div></div>; }
  const related=all.filter(p=>p.category===product.category&&p.id!==product.id).slice(0,4);
  return <div className="shell page-shell"><Link href="/shop" className="back-link"><ArrowLeft size={15}/> Back to the collection</Link><div className="product-detail"><div className="detail-image"><Image src={product.image} alt={product.title} fill priority sizes="(max-width: 800px) 100vw, 55vw" unoptimized/></div><div className="detail-copy"><span className="eyebrow">{product.category}</span><h1>{product.title}</h1><div className="detail-rating"><Star size={15} fill="currentColor"/>{product.rating.rate} <span>({product.rating.count} reviews)</span></div><div className="detail-price">{money(product.price)}</div><p className="detail-description">{product.description}</p><ProductActions product={product}/><div className="detail-notes"><div><b>Considered delivery</b><span>Complimentary on orders over $100.</span></div><div><b>Secure checkout</b><span>Protected payments powered by Stripe.</span></div></div></div></div><section className="section related-section"><div className="section-heading"><div><span className="eyebrow">MORE TO DISCOVER</span><h2>You may also like</h2></div></div><ProductGrid products={related}/></section></div>;
}
