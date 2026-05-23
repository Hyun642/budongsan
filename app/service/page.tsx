import { InfoCard, InfoPageLayout } from "@/components/InfoPageLayout";

const sections = [
  {
    title: "문제 정의",
    items: [
      "임차인과 매수인은 원하는 조건의 집을 찾기 위해 여러 플랫폼과 중개사무소를 반복해서 확인해야 합니다.",
      "매물마다 보증금, 관리비, 입주일, 보증보험, 대출 가능성, 반려동물 조건이 달라 비교가 어렵습니다.",
      "허위매물, 조건 불일치, 안전성 확인 부족으로 시간과 비용이 낭비됩니다.",
    ],
  },
  {
    title: "해결 방식",
    items: [
      "사용자가 자연어로 원하는 집 조건을 입력합니다.",
      "AI가 조건을 정형화합니다.",
      "검증된 공인중개사들이 같은 조건을 기준으로 매물을 제안합니다.",
      "사용자는 조건 적합도, 비용, 안전 체크, 중개사 코멘트, 후기, 중개보수 제안을 비교합니다.",
      "마음에 드는 매물과 중개사에게 상담 요청합니다.",
    ],
  },
  {
    title: "핵심 가치",
    items: ["집찾기 조건의 표준화", "매물 제안 비교의 투명성", "전세 안전 항목 분리 표시", "중개사 제안 품질 비교", "상담 전 반복 설명 감소"],
  },
  {
    title: "주요 사용자",
    items: ["전세집을 찾는 임차인", "월세 원룸/투룸을 찾는 직장인", "신혼부부", "실거주 아파트를 찾는 매수인", "상가나 사무실을 찾는 자영업자/소규모 법인"],
  },
  {
    title: "서비스가 직접 하지 않는 것",
    items: [
      "플랫폼이 직접 중개 계약을 체결하지 않습니다.",
      "플랫폼이 보증보험 가능 여부를 확정하지 않습니다.",
      "플랫폼이 대출 가능 여부를 확정하지 않습니다.",
      "실제 계약 전 공인중개사와 금융기관, 보증기관, 관련 서류 확인이 필요합니다.",
    ],
  },
];

export default function ServicePage() {
  return (
    <InfoPageLayout title="서비스 소개" description="집찾기 역제안은 사용자의 조건을 표준화한 뒤, 공인중개사의 맞춤 매물 제안을 비교하도록 돕는 MVP 데모입니다.">
      <div className="grid gap-5 md:grid-cols-2">
        {sections.map((section) => (
          <InfoCard key={section.title} title={section.title}>
            <ul className="space-y-2">
              {section.items.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </InfoCard>
        ))}
      </div>
    </InfoPageLayout>
  );
}
