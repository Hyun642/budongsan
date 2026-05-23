"use client";

import { useState } from "react";
import type { PropertyProposal } from "@/lib/types";

export function PropertyProposalCard({
  proposal,
  onSelect,
}: {
  proposal: PropertyProposal;
  onSelect: (proposal: PropertyProposal) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <article
      className="card overflow-hidden transition hover:-translate-y-0.5 hover:border-blue-200"
      onClick={() => onSelect(proposal)}
    >
      <div className="border-b border-slate-100 bg-slate-50/80 p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="flex flex-wrap gap-2">
              {proposal.badges.map((badge) => (
                <span
                  key={badge}
                  className={`badge ${badge.includes("최고") || badge.includes("높음") ? "border-blue-200 bg-blue-50 text-blue-700" : ""}`}
                >
                  {badge}
                </span>
              ))}
            </div>
            <h3 className="mt-3 text-xl font-bold text-ink">{proposal.title}</h3>
            <p className="mt-1 text-sm text-slate-500">{proposal.agency} · 데모 중개사무소</p>
          </div>
          <div className="rounded-lg bg-blue-600 px-5 py-4 text-center text-white">
            <p className="text-xs font-semibold">조건 적합도</p>
            <p className="text-3xl font-bold">{proposal.fitScore}%</p>
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Metric label="보증금" value={proposal.deposit} strong />
          <Metric label="월세/관리비" value={`${proposal.monthlyRent} / ${proposal.maintenanceFee}`} />
          <Metric label="입주 가능일" value={proposal.moveInDate} />
          <Metric label="중개보수 제안" value={proposal.brokerageFee} />
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-3 text-sm text-slate-700">
            <p>
              <span className="font-semibold text-slate-900">위치/교통:</span> {proposal.location} · {proposal.transit}
            </p>
            <p>
              <span className="font-semibold text-slate-900">대출/보증보험:</span> 전세대출 {proposal.loan}, 보증보험 {proposal.insurance}
            </p>
            <p>
              <span className="font-semibold text-slate-900">반려동물:</span> {proposal.pet}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-xs font-bold text-slate-500">안전 체크 요약</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {proposal.safetyChecks.map((item) => (
                <span key={item} className="badge bg-emerald-50 text-emerald-800">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-lg border border-blue-100 bg-blue-50 p-4 text-sm leading-6 text-slate-700">
          <p className="font-semibold text-blue-900">중개사 코멘트</p>
          <p className="mt-1">{proposal.comment}</p>
        </div>

        <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold text-slate-700">
            후기 평점 {proposal.rating} · 리뷰 {proposal.reviewCount}개 · 최근 유사 거래 경험 표시
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              className="secondary-button"
              onClick={(event) => {
                event.stopPropagation();
                setOpen((value) => !value);
              }}
            >
              상세 조건 보기
            </button>
            <button
              type="button"
              className="primary-button"
              onClick={(event) => {
                event.stopPropagation();
                onSelect(proposal);
                alert("데모 화면입니다. 실제 상담 요청은 연결되지 않습니다.");
              }}
            >
              이 매물 상담 요청
            </button>
          </div>
        </div>

        {open ? (
          <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-5">
            <div className="grid gap-5 md:grid-cols-2">
              <Detail title="매물 기본 정보" items={[proposal.dealType, proposal.propertyType, proposal.area, proposal.floor, proposal.location]} />
              <Detail
                title="비용 정보"
                items={[
                  `보증금 ${proposal.deposit}`,
                  `월세 ${proposal.monthlyRent}`,
                  `관리비 ${proposal.maintenanceFee}`,
                  `중개보수 제안 ${proposal.brokerageFee}`,
                  "예상 초기 비용은 상담 단계에서 확인",
                ]}
              />
              <Detail
                title="안전 확인 필요 항목"
                items={[
                  "등기부 권리관계",
                  "근저당",
                  "선순위 보증금",
                  "보증보험 가능 여부",
                  "전세대출 가능 여부",
                  "임대인 정보 확인 필요",
                ]}
              />
              <Detail title="생활 조건" items={[`반려동물 ${proposal.pet}`, "주차 상담 필요", "엘리베이터 상담 필요", "옵션 상담 필요", "소음/채광 방문 확인"]} />
            </div>
            <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs leading-6 text-amber-900">
              표시된 제안은 데모 데이터입니다. 보증보험 가능 여부, 전세대출 가능 여부, 등기부 권리관계는 실제 상담 및 서류 확인 후 판단해야 합니다. 플랫폼은 직접 중개 계약을 체결하지 않는 컨셉 검증용 화면입니다.
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}

function Metric({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <p className="text-xs font-semibold text-slate-500">{label}</p>
      <p className={`mt-1 text-sm ${strong ? "text-lg font-bold text-ink" : "font-semibold text-slate-800"}`}>{value}</p>
    </div>
  );
}

function Detail({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="font-bold text-ink">{title}</p>
      <ul className="mt-2 space-y-1 text-sm text-slate-600">
        {items.map((item) => (
          <li key={item}>- {item}</li>
        ))}
      </ul>
    </div>
  );
}
