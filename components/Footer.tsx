import Link from "next/link";

const links = [
  { href: "/service", label: "서비스 소개" },
  { href: "/business-model", label: "수익구조" },
  { href: "/lifecycle", label: "라이프사이클" },
  { href: "/trust", label: "신뢰/검증" },
  { href: "#", label: "개인정보처리방침 placeholder" },
  { href: "#", label: "이용약관 placeholder" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-pad py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <p className="font-bold text-ink">집찾기 역제안</p>
              <p className="text-xs font-semibold text-blue-600">HomeBid</p>
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              집찾기 역제안은 베타 컨셉 검증용 데모입니다. 현재 화면의 매물, 중개사, 가격, 제안 내용은 모두 mock data입니다.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-slate-600 sm:grid-cols-3">
            {links.map((link) => (
              <Link key={link.label} href={link.href} className="hover:text-blue-700">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
