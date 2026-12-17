"use client";
import { useEffect, useMemo, useState } from "react";
import { getProducts, getCategories } from "@/lib/api";
import ProductGrid from "@/components/ProductGrid";
import ProductSkeleton from "@/components/ProductSkeleton";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";

export default function ShopPage() {
  const [products,setProducts]=useState([]),[categories,setCategories]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState(""),[search,setSearch]=useState(""),[category,setCategory]=useState("all"),[sort,setSort]=useState("featured");
  useEffect(()=>{const query=new URLSearchParams(window.location.search).get("search");if(query)setSearch(query);Promise.all([getProducts(),getCategories()]).then(([p,c])=>{setProducts(p);setCategories(c);}).catch(()=>setError("We couldn’t load the collection. Please check your connection and try again.")).finally(()=>setLoading(false));},[]);
  const visible=useMemo(()=>{let list=products.filter(p=>(category==="all"||p.category===category)&&p.title.toLowerCase().includes(search.toLowerCase()));if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);if(sort==="rating")list.sort((a,b)=>b.rating.rate-a.rating.rate);return list;},[products,category,search,sort]);
  return <div className="shell page-shell"><div className="page-hero"><span className="eyebrow">THE COMPLETE COLLECTION</span><h1>Shop <em>all.</em></h1><p>Good things, thoughtfully selected. Find your next everyday favourite.</p></div>
    <div className="shop-toolbar"><span>{loading?"Loading collection":`${visible.length} pieces`}</span><div className="shop-filters"><SearchBar value={search} onChange={setSearch}/><CategoryFilter categories={categories} value={category} onChange={setCategory}/><select className="filter-select" value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option></select></div></div>
    {loading?<ProductSkeleton/>:error?<div className="error-state"><h3>Something went wrong.</h3><p>{error}</p><button className="button button-dark" onClick={()=>location.reload()}>Try again</button></div>:<ProductGrid products={visible}/>}
  </div>;
}
