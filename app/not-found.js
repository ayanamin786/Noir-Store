import Link from "next/link";
export default function NotFound() {
 return <div className="shell not-found"><span className="eyebrow">ERROR / 404</span><h1>Lost in<br/><em>the details.</em></h1><p>This page doesn’t exist, or it may have moved on.</p><Link href="/" className="button button-dark">Back to the beginning</Link></div>;
}
