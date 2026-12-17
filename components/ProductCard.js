"use client";
import Image from "next/image";
import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { useShop } from "@/context/ShopContext";
import { money } from "@/lib/utils";
export default function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  return <article className="product-card" style={{animationDelay: `${Math.min(index, 8) * 45}ms`}}>
    <div className="product-visual"><Link href={`/product/${product.id}`} className="product-image"><Image src={product.image} alt={product.title} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" unoptimized/></Link>
      <button className={`heart-button ${isWishlisted(product.id) ? "active" : ""}`} onClick={() => toggleWishlist(product)} aria-label="Toggle wishlist"><Heart size={18} fill={isWishlisted(product.id) ? "currentColor" : "none"}/></button>
      <button className="quick-add" onClick={() => addToCart(product)}><Plus size={15}/> <span>Quick add</span></button>
    </div>
    <div className="product-meta"><div><Link href={`/product/${product.id}`} className="product-title">{product.title}</Link><span className="product-category">{product.category}</span></div><strong>{money(product.price)}</strong></div>
  </article>;
}
