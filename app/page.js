import Link from "next/link";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, MoveRight } from "lucide-react";
import { getProducts, getCategories } from "@/lib/api";
import ProductGrid from "@/components/ProductGrid";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let products = [], categories = [], catalogError = false;
  try { [products, categories] = await Promise.all([getProducts(), getCategories()]); } catch { catalogError = true; }
  const featured = products.slice(0,4);
  const latest = [...products].reverse().slice(0,4);
  return <>
    <section className="hero">
      <div className="hero-copy"><span className="eyebrow light-eyebrow">THE NEW EVERYDAY / VOL. 01</span><h1>Less, but<br/><em>better.</em></h1><p>A thoughtful edit of objects, essentials and considered design. Made to bring a little more intention to the everyday.</p><Link href="/shop" className="button button-yellow">Explore the collection <MoveRight size={17}/></Link><div className="hero-foot"><span>DESIGNED TO BE LIVED IN</span><span>SCROLL TO DISCOVER <ArrowDownRight size={15}/></span></div></div>
      <div className="hero-image"><Image src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=1400&q=90" alt="Minimal architectural interior with sculptural furniture" fill priority sizes="(max-width: 800px) 100vw, 55vw" unoptimized/><div className="hero-image-caption"><span>THE ART OF LESS</span><span>01 — 04</span></div></div>
    </section>
    <section className="section shell intro-section"><div className="section-kicker">A MORE CONSIDERED WAY TO SHOP <span>EST. 2024</span></div><div className="intro-grid"><h2>Everyday objects.<br/><em>Extraordinary</em> details.</h2><p>We believe good design should feel effortless. Discover a curated selection of pieces chosen for their form, function and the feeling they bring to a space.</p></div></section>
    <section className="section shell"><div className="section-heading"><div><span className="eyebrow">THE EDIT / 01</span><h2>Selected for you</h2></div><Link className="under-link" href="/shop">Shop all products <ArrowUpRight size={15}/></Link></div>{catalogError?<div className="error-state"><h3>We couldn’t load the collection.</h3><p>Please check your connection and try again.</p><Link className="button button-dark" href="/">Try again</Link></div>:<ProductGrid products={featured}/>}</section>
    <section className="category-band"><div className="shell"><div className="section-heading"><div><span className="eyebrow light-eyebrow">FIND YOUR FOCUS</span><h2>Explore by category</h2></div><span className="category-side-note">A considered edit for every day.</span></div><div className="category-list">{categories.map((c,i)=><Link key={c} href={`/category/${encodeURIComponent(c)}`}><span>0{i+1}</span><b>{c}</b><ArrowUpRight size={19}/></Link>)}</div></div></section>
    <section className="section shell"><div className="section-heading"><div><span className="eyebrow">JUST ARRIVED / 02</span><h2>New to NOIR</h2></div><Link className="under-link" href="/shop">Discover more <ArrowUpRight size={15}/></Link></div>{catalogError?<p className="error-state">The product collection is temporarily unavailable.</p>:<ProductGrid products={latest}/>}</section>
    <section className="promo-banner"><div className="promo-image"><Image src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=1400&q=85" alt="Quiet minimalist home objects" fill sizes="100vw" unoptimized/></div><div className="promo-content"><span className="eyebrow light-eyebrow">A NOTE ON GOOD DESIGN</span><h2>Make room for<br/><em>what matters.</em></h2><p>Thoughtful pieces. Timeless form. A more intentional everyday starts here.</p><Link href="/shop" className="button button-yellow">Shop the edit <MoveRight size={17}/></Link></div></section>
  </>;
}
