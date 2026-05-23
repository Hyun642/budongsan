import { InfoCard, InfoPageLayout } from "@/components/InfoPageLayout";

const models = [
  ["상담 연결 성공 수수료", "사용자가 특정 매물 또는 중개사에게 상담 요청하고 유효 상담이 성사되면 중개사에게 수수료를 과금하는 모델입니다. 실제 서비스에서는 중개행위가 아닌 광고/리드/업무지원 수수료 구조로 법률 검토가 필요합니다."],
  ["중개사용 매물 제안 SaaS", "중개사가 요청 조건을 확인하고 매물 제안서를 작성, 관리할 수 있는 도구를 제공합니다. 월 구독료 또는 사용량 기반 과금이 가능합니다."],
  ["검증 중개사 프로그램", "사업자 정보, 응답률, 후기, 지역 전문성, 제안 품질을 관리하고 검증 배지를 제공합니다. 단, 역제안 결과 정렬과 광고 노출은 명확히 분리합니다."],
  ["입주 연계 서비스", "계약 후 이사, 입주청소, 인터넷/IPTV, 도배/장판, 가전 렌탈 등으로 확장할 수 있습니다. 사용자의 입주 라이프사이클 전체에서 추가 수익 기회가 발생합니다."],
  ["안전 체크 리포트 제휴", "등기부 확인, 전세보증보험 안내, 대출 상담, 권리관계 체크리스트 등과 연계할 수 있습니다. 단, 법률/금융 자문으로 오해되지 않도록 안내 문구가 필요합니다."],
  ["비식별 데이터 리포트", "지역별 수요 조건, 평균 예산, 인기 입지, 제안 매물 유형 등 비식별 통계를 리포트화할 수 있습니다. 개인정보와 민감한 거래정보 보호가 전제되어야 합니다."],
];

export default function BusinessModelPage() {
  return (
    <InfoPageLayout title="수익구조" description="초기 MVP는 상담 연결과 중개사용 업무 도구의 가치를 검증하고, 성장 단계에서 검증 프로그램과 입주 연계로 확장할 수 있습니다.">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {models.map(([title, body]) => (
          <InfoCard key={title} title={title}>
            <p>{body}</p>
          </InfoCard>
        ))}
      </div>
      <div className="mt-6">
        <InfoCard title="초기 MVP 추천 수익모델" accent>
          <p>초기: 상담 연결 성공 수수료 + 중개사용 제안 관리 도구 무료 제공</p>
          <p className="mt-2">성장기: 검증 중개사 프로그램 + SaaS 구독</p>
          <p className="mt-2">확장기: 입주 연계 서비스 + 안전 체크 제휴 + 비식별 데이터 리포트</p>
        </InfoCard>
      </div>
    </InfoPageLayout>
  );
}
