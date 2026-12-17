import { getCategoryProducts, getCategories } from "@/lib/api";
import { slugToTitle } from "@/lib/utils";
import ProductGrid from "@/components/ProductGrid";
import Link from "next/link";
export async function generateMetadata({params}) { const {name}=await params; return {title:`${slugToTitle(name)} — NOIR`}; }
export default async function CategoryPage({params}) {
  const {name}=await params; const category=decodeURIComponent(name);
  let products=[],error=false; try {products=await getCategoryProducts(category);} catch {error=true;}
  return <div className="shell page-shell"><div className="page-hero"><span className="eyebrow"><Link href="/shop">SHOP</Link> / CATEGORY</span><h1>{slugToTitle(category)}<em>.</em></h1><p>A considered selection, chosen for the everyday.</p></div>{error?<div className="error-state">We couldn’t load this category. Please try again.</div>:<ProductGrid products={products}/>}</div>;
}
