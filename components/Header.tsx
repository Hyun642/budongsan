import Link from "next/link";

const nav = [
  { href: "/service", label: "서비스 소개" },
  { href: "/business-model", label: "수익구조" },
  { href: "/lifecycle", label: "라이프사이클" },
  { href: "/trust", label: "신뢰/검증" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="container-pad flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex min-w-fit items-baseline gap-2">
          <span className="text-lg font-bold text-ink">집찾기 역제안</span>
          <span className="text-xs font-semibold text-blue-600">HomeBid</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-blue-700">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/#demo" className="primary-button hidden sm:inline-flex">
          내 조건으로 매물 제안받기
        </Link>
      </div>
    </header>
  );
}
