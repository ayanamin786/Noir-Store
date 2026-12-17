"use client";
import Link from "next/link";
import { ArrowUpRight, Instagram, ArrowRight } from "lucide-react";
export default function Footer() {
  return <footer className="footer">
    <div className="shell footer-main">
      <div><Link href="/" className="wordmark footer-mark">NOIR<span>®</span></Link><p>Objects for a life well considered.<br/>A thoughtful edit of everyday essentials.</p></div>
      <div className="footer-col"><b>Explore</b><Link href="/shop">Shop all</Link><Link href="/category/electronics">Electronics</Link><Link href="/category/jewelery">Jewellery</Link><Link href="/wishlist">Wishlist</Link></div>
      <div className="footer-col"><b>Service</b><a href="mailto:hello@noir.example">Contact us</a><a href="mailto:hello@noir.example">Shipping & returns</a><Link href="/cart">Your bag</Link></div>
      <div className="footer-news"><b>Stay in the know</b><p>New arrivals, considered edits and a little inspiration.</p><form onSubmit={(e) => {e.preventDefault(); alert("Thank you for subscribing.");}}><input type="email" placeholder="Your email address" required/><button aria-label="Subscribe"><ArrowRight size={18}/></button></form></div>
    </div>
    <div className="shell footer-bottom"><span>© {new Date().getFullYear()} NOIR STUDIO</span><span>MADE FOR THE EVERYDAY</span><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">INSTAGRAM <ArrowUpRight size={12}/></a></div>
  </footer>;
}
