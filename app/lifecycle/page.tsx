import { InfoPageLayout } from "@/components/InfoPageLayout";

const steps = [
  ["조건 입력", "사용자가 자연어로 원하는 집 조건을 입력합니다. 지역, 예산, 입주일, 전세대출, 보증보험, 반려동물, 우선순위가 포함됩니다."],
  ["AI 조건 정리", "AI가 입력 내용을 거래 유형, 지역 조건, 예산, 일정, 필수 조건, 안전 조건으로 구조화합니다. 사용자는 드롭다운과 체크박스로 수정합니다."],
  ["매물 역제안 시작", "검증된 공인중개사에게 동일한 조건 요청서가 전달됩니다. 중개사들은 조건에 맞는 매물과 코멘트를 제출합니다."],
  ["제안 비교", "사용자는 조건 적합도, 비용, 안전성, 입주일, 후기, 중개보수 기준으로 정렬하고 비교합니다."],
  ["상담 요청", "사용자가 원하는 매물이나 중개사에게 상담 요청합니다. 실제 서비스에서는 이 단계부터 필요한 최소 정보만 수집합니다."],
  ["매물 확인/방문", "중개사와 방문 일정을 조율하고 실제 매물 상태, 관리비, 옵션, 소음, 채광, 반려동물 조건 등을 확인합니다."],
  ["안전 확인", "등기부, 근저당, 선순위 보증금, 보증보험 가능 여부, 전세대출 가능 여부를 확인합니다."],
  ["계약 진행", "임대인/매도인과 조건을 협의하고 계약서를 작성합니다. 플랫폼은 비교/연결/관리 도구로 동작합니다."],
  ["입주 연계", "이사, 입주청소, 인터넷, 도배/장판, 가전 렌탈 등으로 연결됩니다."],
  ["후기와 재이용", "상담과 거래 경험을 바탕으로 중개사 후기와 제안 품질 데이터가 축적되고 추천 품질이 개선됩니다."],
];

export default function LifecyclePage() {
  return (
    <InfoPageLayout title="서비스 라이프사이클" description="조건 입력부터 상담, 안전 확인, 입주 연계, 후기 축적까지 이어지는 사용자 경험 흐름입니다.">
      <div className="grid gap-4 md:grid-cols-2">
        {steps.map(([title, body], index) => (
          <article key={title} className="card relative p-6">
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                {index + 1}
              </div>
              <div>
                <h2 className="font-bold text-ink">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </InfoPageLayout>
  );
}
