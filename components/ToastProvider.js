"use client";
import { Toaster } from "react-hot-toast";
export default function ToastProvider() {
  return <Toaster position="bottom-right" toastOptions={{ duration: 2600, style: { background: "#090909", color: "#fff", borderRadius: "2px", fontSize: "13px" } }} />;
}
