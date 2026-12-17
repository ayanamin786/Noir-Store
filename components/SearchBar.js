"use client";
import { Search } from "lucide-react";
export default function SearchBar({ value, onChange }) {
  return <label className="filter-search"><Search size={16}/><input value={value} onChange={(e) => onChange(e.target.value)} placeholder="Find something good…"/></label>;
}
