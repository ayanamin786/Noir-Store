"use client";
import Link from "next/link";
import EmptyState from "@/components/EmptyState";
import WishlistItem from "@/components/WishlistItem";
import { useShop } from "@/context/ShopContext";
export default function WishlistPage() {
 const {wishlist,addToCart,toggleWishlist,ready}=useShop();
 return <div className="shell page-shell"><div className="page-hero compact-hero"><span className="eyebrow">YOUR PERSONAL EDIT</span><h1>Saved <em>pieces.</em></h1><p>A shortlist of things you love.</p></div>{ready&&!wishlist.length?<EmptyState title="Nothing saved. Yet." description="Keep the pieces that catch your eye close by." action="Explore the collection"/>:<div className="wishlist-list">{wishlist.map(item=><WishlistItem key={item.id} item={item} addToCart={addToCart} toggleWishlist={toggleWishlist}/>)}</div>}</div>;
}
