import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <p>Stránka nenalezena</p>
      <Link href="/">Zpět na hlavní stránku</Link>
    </div>
  );
}
