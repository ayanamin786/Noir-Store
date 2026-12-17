"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Search, ShoppingBag, Heart, ChevronDown, ArrowUpRight } from "lucide-react";
import { useShop } from "@/context/ShopContext";
import { getCategories } from "@/lib/api";

export default function Navbar() {
  const { cartCount, wishlistCount } = useShop();
  const [open, setOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [showCats, setShowCats] = useState(false);
  const [search, setSearch] = useState("");
  useEffect(() => { getCategories().then(setCategories).catch(() => {}); }, []);
  const submit = (e) => { e.preventDefault(); if (search.trim()) location.href = `/shop?search=${encodeURIComponent(search.trim())}`; };
  return <header className="site-header">
    <div className="topline"><span>COMPLIMENTARY SHIPPING ON ORDERS OVER $100</span><span>CONSIDERED DESIGN. EVERYDAY LIVING.</span></div>
    <nav className="navbar shell">
      <button className="icon-button mobile-only" aria-label="Open menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <Link href="/" className="wordmark">NOIR<span>®</span></Link>
      <div className="nav-links">
        <Link href="/">Home</Link><Link href="/shop">Shop</Link>
        <div className="category-nav" onMouseEnter={() => setShowCats(true)} onMouseLeave={() => setShowCats(false)}>
          <button onClick={() => setShowCats(!showCats)}>Categories <ChevronDown size={14}/></button>
          {showCats && <div className="category-menu">{categories.map((cat) => <Link key={cat} href={`/category/${encodeURIComponent(cat)}`}>{cat}</Link>)}</div>}
        </div>
      </div>
      <div className="nav-actions">
        <form className="nav-search" onSubmit={submit}><Search size={16}/><input aria-label="Search products" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)}/></form>
        <Link className="nav-icon" href="/wishlist" aria-label="Wishlist"><Heart size={19}/><small>{wishlistCount}</small></Link>
        <Link className="nav-icon bag-icon" href="/cart" aria-label="Shopping bag"><ShoppingBag size={19}/><small>{cartCount}</small></Link>
      </div>
    </nav>
    {open && <div className="mobile-menu"><Link onClick={() => setOpen(false)} href="/">Home</Link><Link onClick={() => setOpen(false)} href="/shop">Shop all</Link>{categories.map(c => <Link key={c} onClick={() => setOpen(false)} href={`/category/${encodeURIComponent(c)}`}>{c}</Link>)}<Link onClick={() => setOpen(false)} href="/wishlist">Wishlist ({wishlistCount})</Link><Link onClick={() => setOpen(false)} href="/cart">Bag ({cartCount})</Link></div>}
  </header>;
}
