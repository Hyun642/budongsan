import Link from "next/link";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function InfoPageLayout({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main>
        <section className="border-b border-slate-200 bg-white">
          <div className="container-pad py-12 md:py-16">
            <Link href="/" className="text-sm font-semibold text-blue-700">
              홈으로 돌아가기
            </Link>
            <h1 className="mt-5 text-3xl font-bold tracking-tight text-ink md:text-5xl">{title}</h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">{description}</p>
            <p className="mt-4 inline-flex rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
              데모 데이터와 컨셉 검증용 설명입니다. 실제 계약 전 공인중개사와 최종 확인이 필요합니다.
            </p>
          </div>
        </section>
        <section className="container-pad py-10 md:py-14">{children}</section>
      </main>
      <Footer />
    </>
  );
}

export function InfoCard({
  title,
  children,
  accent = false,
}: {
  title: string;
  children: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <article className={`card p-6 ${accent ? "border-blue-200 bg-blue-50/50" : ""}`}>
      <h2 className="text-lg font-bold text-ink">{title}</h2>
      <div className="mt-3 text-sm leading-7 text-slate-600">{children}</div>
    </article>
  );
}
