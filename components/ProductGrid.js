"use client";
import ProductCard from "./ProductCard";
export default function ProductGrid({ products }) {
  if (!products?.length) return <div className="empty-state"><h3>Nothing here just yet.</h3><p>Try another search or explore the full collection.</p></div>;
  return <div className="product-grid">{products.map((product, i) => <ProductCard key={product.id} product={product} index={i}/>)}</div>;
}
