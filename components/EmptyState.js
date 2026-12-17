"use client";
import Link from "next/link";
export default function EmptyState({ title = "Your bag is taking a breather.", description = "Discover pieces made to be part of your everyday.", action = "Explore the collection", href = "/shop" }) {
  return <div className="empty-state large-empty"><span className="eyebrow">A LITTLE SPACE FOR SOMETHING GOOD</span><h2>{title}</h2><p>{description}</p><Link className="button button-dark" href={href}>{action}</Link></div>;
}
