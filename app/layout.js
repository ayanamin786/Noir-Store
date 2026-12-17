import "./globals.css";
import { ShopProvider } from "@/context/ShopContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToastProvider from "@/components/ToastProvider";

export const metadata = {
  title: "NOIR — Objects for a life well considered",
  description: "A thoughtful edit of everyday essentials. Discover considered design at NOIR."
};
export default function RootLayout({ children }) {
  return <html lang="en"><body><ShopProvider><ToastProvider/><Navbar/><main>{children}</main><Footer/></ShopProvider></body></html>;
}
