import { InfoCard, InfoPageLayout } from "@/components/InfoPageLayout";

const brokerChecks = ["공인중개사무소 정보 확인", "사업자 정보 확인", "지역 전문성", "최근 유사 거래 경험", "응답률", "후기와 평점", "제안서 품질", "허위/과장 제안 신고 관리"];
const safetyChecks = ["등기부 권리관계", "근저당", "선순위 보증금", "보증보험 가능 여부", "전세대출 가능 여부", "관리비와 추가 비용", "반려동물 허용 범위", "입주 가능일", "임대인/매도인 조건"];

export default function TrustPage() {
  return (
    <InfoPageLayout title="신뢰와 검증" description="부동산 제안은 가격뿐 아니라 안전성, 권리관계, 상담 과정의 투명성을 함께 비교해야 합니다.">
      <div className="space-y-6">
        <InfoCard title="왜 신뢰가 중요한가">
          <p>
            부동산은 거래 금액이 크고, 특히 전세와 매매는 안전 확인이 중요합니다. 조건이 좋아 보이는 매물도 대출, 보증보험, 권리관계,
            입주일 문제가 있을 수 있으므로 낮은 가격만 보고 판단하면 안 됩니다.
          </p>
        </InfoCard>

        <div className="grid gap-5 md:grid-cols-2">
          <InfoCard title="검증 항목">
            <div className="flex flex-wrap gap-2">
              {brokerChecks.map((item) => (
                <span key={item} className="badge">
                  {item}
                </span>
              ))}
            </div>
          </InfoCard>
          <InfoCard title="매물 안전 체크 항목">
            <div className="flex flex-wrap gap-2">
              {safetyChecks.map((item) => (
                <span key={item} className="badge bg-emerald-50 text-emerald-800">
                  {item}
                </span>
              ))}
            </div>
          </InfoCard>
        </div>

        <InfoCard title="개인정보 최소화 원칙">
          <p>제안 단계에서는 주민등록번호, 신분증, 계좌번호, 카드번호를 받지 않습니다.</p>
          <p className="mt-2">상담 연결 이후에도 필요한 최소 정보만 수집하는 방향을 명시합니다.</p>
          <p className="mt-2">데모 화면에서는 이름과 전화번호도 입력받지 않습니다.</p>
        </InfoCard>

        <InfoCard title="주의사항" accent>
          <ul className="space-y-2">
            <li>- 플랫폼은 데모 기준으로 직접 부동산 중개 계약을 체결하지 않습니다.</li>
            <li>- 최종 매물 조건, 가격, 중개보수, 계약 조건은 공인중개사와 별도로 확인해야 합니다.</li>
            <li>- 보증보험 가능 여부와 전세대출 가능 여부는 실제 서류 확인 후 판단해야 합니다.</li>
            <li>- 화면의 매물, 중개사, 가격, 평점, 제안은 모두 mock data입니다.</li>
          </ul>
        </InfoCard>
      </div>
    </InfoPageLayout>
  );
}
