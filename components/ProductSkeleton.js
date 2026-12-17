"use client";
export default function ProductSkeleton({ count = 8 }) {
  return <div className="product-grid">{Array.from({length: count}).map((_, i) => <div className="skeleton-card" key={i}><div className="skeleton-image"/><div className="skeleton-line"/><div className="skeleton-line short"/></div>)}</div>;
}
