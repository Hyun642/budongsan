import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HomeBidDemo } from "@/components/HomeBidDemo";

const values = [
  ["AI가 조건을 정리", "지역, 예산, 입주일, 대출, 보증보험, 반려동물, 우선순위를 자동으로 구조화합니다."],
  ["중개사가 맞춤 매물을 제안", "사용자가 검색하는 방식이 아니라, 조건에 맞는 매물을 가진 중개사가 먼저 제안합니다."],
  ["가격보다 안전까지 비교", "보증보험 가능성, 대출 가능성, 근저당 확인 필요 여부, 입주일 리스크를 함께 봅니다."],
  ["상담 전 개인정보 최소화", "데모 단계에서는 주민등록번호, 신분증, 계좌번호 등 민감정보를 입력받지 않습니다."],
];

const trust = [
  ["조건 기반 제안", "모든 중개사가 같은 요청 조건을 기준으로 매물을 제안합니다."],
  ["안전 항목 분리 표시", "보증보험, 전세대출, 근저당, 선순위 보증금 등 확인 필요 항목을 분리해서 보여줍니다."],
  ["중개사 코멘트 확인", "중개사가 왜 이 매물을 추천하는지 직접 남긴 설명을 확인할 수 있습니다."],
  ["개인정보 최소화", "견적/제안 단계에서는 주민등록번호, 신분증, 계좌번호 등 민감정보를 요구하지 않습니다."],
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="overflow-hidden border-b border-slate-200 bg-white">
          <div className="container-pad grid gap-10 py-14 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <span className="badge border-blue-200 bg-blue-50 text-blue-700">컨셉 검증용 MVP 데모 · 모든 제안은 mock data</span>
              <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-ink md:text-6xl">
                집을 찾지 말고, 조건에 맞는 집을 제안받으세요
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
                원하는 집 조건을 한 문장으로 입력하면 AI가 조건을 정리하고, 검증된 공인중개사들이 맞춤 매물을 역으로 제안합니다.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="#demo" className="primary-button">
                  내 조건 입력하기
                </Link>
                <Link href="/lifecycle" className="secondary-button">
                  서비스 흐름 보기
                </Link>
              </div>
              <p className="mt-5 text-xs leading-5 text-slate-500">
                실제 계약 전 공인중개사와 최종 확인 필요. 권리관계와 보증보험 가능 여부는 실제 상담 단계에서 확인 필요합니다.
              </p>
            </div>

            <div className="card p-5 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-ink">요청서 프리뷰</p>
                  <p className="text-xs text-slate-500">HomeBid AI 분석 데모</p>
                </div>
                <span className="badge border-emerald-200 bg-emerald-50 text-emerald-700">추천 92%</span>
              </div>
              <div className="mt-5 space-y-3">
                {[
                  ["사용자 조건", "왕십리역 출퇴근 30분 이내"],
                  ["예산", "전세 4억 이하"],
                  ["필수 조건", "반려견 가능 / 전세대출 필요 / 보증보험 우선"],
                  ["AI 분석", "안전성 우선 + 투룸 이상"],
                  ["도착한 제안", "4개 매물 제안"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-semibold text-slate-500">{label}</p>
                    <p className="mt-1 font-bold text-slate-900">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="container-pad py-12 md:py-16">
          <h2 className="text-2xl font-bold tracking-tight text-ink md:text-4xl">매물을 하나씩 찾느라 시간을 쓰지 마세요</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {values.map(([title, body]) => (
              <article key={title} className="card p-6">
                <div className="mb-5 h-10 w-10 rounded-lg bg-blue-600 text-center text-lg font-bold leading-10 text-white">✓</div>
                <h3 className="font-bold text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{body}</p>
              </article>
            ))}
          </div>
        </section>

        <HomeBidDemo />

        <section className="container-pad py-12 md:py-16">
          <h2 className="max-w-3xl text-2xl font-bold tracking-tight text-ink md:text-4xl">좋은 매물보다 중요한 건 안전하게 비교하는 과정입니다</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {trust.map(([title, body]) => (
              <article key={title} className="card p-6">
                <h3 className="font-bold text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-blue-700">
          <div className="container-pad py-12 text-white md:py-16">
            <h2 className="text-2xl font-bold md:text-4xl">원하는 조건을 입력하고, 맞춤 매물을 제안받아보세요</h2>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-blue-50">
              한 번 입력한 조건으로 여러 공인중개사의 매물 제안을 받아보는 새로운 집찾기 경험을 확인해보세요.
            </p>
            <Link href="#demo" className="mt-7 inline-flex rounded-md bg-white px-4 py-2.5 text-sm font-bold text-blue-700 transition hover:bg-blue-50">
              조건 입력하기
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
