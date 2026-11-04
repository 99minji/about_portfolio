import Link from "next/link";

export function Header() {
  return <nav className="panel-navigation detail-navigation" aria-label="주요 메뉴"><Link href="/#about">About</Link><Link href="/#experience">Resume</Link><Link href="/#work" aria-current="page">Portfolio</Link><Link href="/#contact">Contact</Link></nav>;
}
