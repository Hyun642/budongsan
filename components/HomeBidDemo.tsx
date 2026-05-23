"use client";

import { useMemo, useState } from "react";
import { conditionOptions, defaultConditions, examplePrompts, proposals, sortOptions, sortProposals } from "@/lib/mockData";
import type { PropertyProposal, SortKey } from "@/lib/types";
import { PropertyProposalCard } from "./PropertyProposalCard";

type Conditions = typeof defaultConditions;

export function HomeBidDemo() {
  const [prompt, setPrompt] = useState("");
  const [message, setMessage] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isStructured, setIsStructured] = useState(false);
  const [conditions, setConditions] = useState<Conditions>(defaultConditions);
  const [proposalState, setProposalState] = useState<"idle" | "sending" | "ready">("idle");
  const [sortKey, setSortKey] = useState<SortKey>("fit");
  const [selected, setSelected] = useState<PropertyProposal | null>(null);

  const sortedProposals = useMemo(() => sortProposals(proposals, sortKey), [sortKey]);

  function analyzePrompt() {
    if (!prompt.trim()) {
      setMessage("원하는 조건을 한 문장 이상 입력하거나 예시 칩을 선택해 주세요.");
      return;
    }
    setMessage("");
    setIsAnalyzing(true);
    window.setTimeout(() => {
      setConditions(defaultConditions);
      setIsStructured(true);
      setIsAnalyzing(false);
    }, 800);
  }

  function startProposal() {
    setProposalState("sending");
    document.getElementById("proposals")?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => setProposalState("ready"), 1000);
  }

  function update<K extends keyof Conditions>(key: K, value: Conditions[K]) {
    setConditions((current) => ({ ...current, [key]: value }));
  }

  function toggleRequired(item: string) {
    setConditions((current) => ({
      ...current,
      required: current.required.includes(item)
        ? current.required.filter((value) => value !== item)
        : [...current.required, item],
    }));
  }

  return (
    <div className="space-y-12">
      <section id="demo" className="container-pad scroll-mt-20 py-12 md:py-16">
        <div className="mb-8">
          <p className="text-sm font-bold text-blue-700">Main Service Demo</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink md:text-4xl">원하는 집 조건을 입력하고 매물 제안을 받아보세요</h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
            데모에서는 실제 AI와 API를 호출하지 않습니다. 입력 후 버튼을 누르면 mock structured data가 채워지고, 모든 제안은 mock data로 표시됩니다.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="card p-5 md:p-6">
            <h3 className="text-xl font-bold text-ink">원하는 집 조건을 입력하세요</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              지역, 예산, 입주일, 대출 조건만 적어도 AI가 매물 제안에 필요한 조건으로 정리합니다.
            </p>
            <textarea
              className="mt-5 min-h-44 w-full rounded-lg border border-slate-200 bg-white p-4 text-sm leading-6 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="예: 왕십리역에서 출퇴근 30분 이내, 전세 4억 이하 투룸 찾고 있어. 반려견 가능해야 하고, 전세대출이랑 보증보험 되는 안전한 매물이면 좋겠어. 입주는 7월 초야."
            />
            <div className="mt-4 flex flex-wrap gap-2">
              {examplePrompts.map((example) => (
                <button
                  key={example.label}
                  type="button"
                  className="badge transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                  onClick={() => {
                    setPrompt(example.text);
                    setMessage("");
                  }}
                >
                  {example.label}
                </button>
              ))}
            </div>
            {message ? <p className="mt-4 rounded-md bg-amber-50 px-3 py-2 text-sm font-medium text-amber-800">{message}</p> : null}
            <button type="button" className="primary-button mt-5 w-full" onClick={analyzePrompt} disabled={isAnalyzing}>
              {isAnalyzing ? "조건 정리 중..." : "AI로 조건 정리하기"}
            </button>
          </div>

          <div className={`card p-5 md:p-6 ${!isStructured ? "bg-slate-50" : ""}`}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="text-xl font-bold text-ink">AI가 정리한 매물 탐색 조건</h3>
                <p className="mt-2 text-sm text-slate-600">권리관계와 보증보험 가능 여부는 실제 상담 단계에서 확인 필요합니다.</p>
              </div>
              <span className="badge border-amber-200 bg-amber-50 text-amber-800">데모 데이터</span>
            </div>

            {!isStructured ? (
              <div className="mt-8 flex min-h-96 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
                <p className="max-w-sm text-sm leading-6 text-slate-500">
                  왼쪽에 원하는 집 조건을 입력하면 AI가 매물 제안용 요청서로 바꿔드립니다.
                </p>
              </div>
            ) : (
              <div className="mt-6 space-y-6">
                <ConditionSection title="A. 거래 기본 정보">
                  <SelectField label="거래 유형" value={conditions.dealType} options={conditionOptions.dealType} onChange={(v) => update("dealType", v)} />
                  <SelectField label="주거/매물 유형" value={conditions.propertyType} options={conditionOptions.propertyType} onChange={(v) => update("propertyType", v)} />
                  <SelectField label="찾는 사람 유형" value={conditions.seekerType} options={conditionOptions.seekerType} onChange={(v) => update("seekerType", v)} />
                </ConditionSection>

                <ConditionSection title="B. 지역 조건">
                  <InputField label="기준 위치" value={conditions.baseLocation} onChange={(v) => update("baseLocation", v)} />
                  <SelectField label="희망 지역" value={conditions.preferredArea} options={conditionOptions.preferredArea} onChange={(v) => update("preferredArea", v)} />
                  <SelectField label="출퇴근/이동 기준" value={conditions.commute} options={conditionOptions.commute} onChange={(v) => update("commute", v)} />
                </ConditionSection>

                <ConditionSection title="C. 예산 조건">
                  <InputField label="최대 보증금" value={conditions.maxDeposit} onChange={(v) => update("maxDeposit", v)} />
                  <InputField label="월세 상한" value={conditions.monthlyRent} onChange={(v) => update("monthlyRent", v)} />
                  <InputField label="관리비 상한" value={conditions.maintenanceFee} onChange={(v) => update("maintenanceFee", v)} />
                  <SelectField label="가격 협의 가능 여부" value={conditions.priceFlex} options={conditionOptions.priceFlex} onChange={(v) => update("priceFlex", v)} />
                </ConditionSection>

                <ConditionSection title="D. 입주/계약 일정">
                  <SelectField label="희망 입주 시점" value={conditions.moveIn} options={conditionOptions.moveIn} onChange={(v) => update("moveIn", v)} />
                  <SelectField label="계약 준비 상태" value={conditions.contractStatus} options={conditionOptions.contractStatus} onChange={(v) => update("contractStatus", v)} />
                </ConditionSection>

                <div>
                  <p className="text-sm font-bold text-ink">E. 필수 조건</p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                    {conditionOptions.required.map((item) => (
                      <label key={item} className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">
                        <input type="checkbox" checked={conditions.required.includes(item)} onChange={() => toggleRequired(item)} className="h-4 w-4 accent-blue-600" />
                        {item}
                      </label>
                    ))}
                  </div>
                </div>

                <ConditionSection title="F. 안전/권리 조건">
                  <SelectField label="보증보험 가능성" value={conditions.insurance} options={conditionOptions.safetyLevel} onChange={(v) => update("insurance", v)} />
                  <SelectField label="전세대출 가능성" value={conditions.loan} options={conditionOptions.safetyLevel} onChange={(v) => update("loan", v)} />
                  <SelectField label="안전 우선순위" value={conditions.safetyPriority} options={conditionOptions.safetyPriority} onChange={(v) => update("safetyPriority", v)} />
                </ConditionSection>

                <ConditionSection title="G. 우선순위">
                  <SelectField label="정렬 우선순위" value={conditions.sortPriority} options={conditionOptions.sortPriority} onChange={(v) => update("sortPriority", v)} />
                </ConditionSection>

                <div className="rounded-lg border border-blue-100 bg-blue-50 p-5">
                  <p className="font-bold text-blue-950">H. AI 분석 요약</p>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                    <li>- 거래 유형: {conditions.dealType}</li>
                    <li>- 핵심 조건: {conditions.maxDeposit} 이하 / {conditions.propertyType} / {conditions.preferredArea}</li>
                    <li>- 필수 조건: 반려견 가능, 전세대출 가능, 보증보험 가능</li>
                    <li>- 우선순위: 안전성 &gt; 조건 적합도 &gt; 가격</li>
                    <li>- 확인 필요: 실제 보증보험 가능 여부, 등기부 권리관계, 반려동물 허용 범위, 관리비</li>
                  </ul>
                </div>

                <div>
                  <p className="text-sm font-bold text-ink">I. 데모 이미지/문서 카드</p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {["선호 인테리어", "선호 위치", "참고 매물 사진"].map((label, index) => (
                      <div key={label} className="min-h-32 rounded-lg border border-slate-200 bg-gradient-to-br from-blue-50 via-white to-emerald-50 p-4">
                        <span className="badge bg-white">{index === 0 ? "추후 업로드 예정" : "AI가 참고할 수 있는 자료"}</span>
                        <p className="mt-8 font-bold text-slate-800">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <button type="button" className="primary-button w-full" onClick={startProposal}>
                  조건이 맞습니다. 매물 역제안 시작하기
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="proposals" className="container-pad scroll-mt-20 pb-12 md:pb-16">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold text-blue-700">Property Proposals</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink md:text-4xl">공인중개사 매물 제안 결과</h2>
          </div>
          {proposalState === "ready" ? (
            <select className="field max-w-xs" value={sortKey} onChange={(event) => setSortKey(event.target.value as SortKey)}>
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          ) : null}
        </div>

        {proposalState === "idle" ? (
          <div className="card p-8 text-center">
            <p className="font-bold text-ink">아직 매물 역제안이 시작되지 않았습니다.</p>
            <p className="mt-2 text-sm text-slate-600">조건을 정리한 뒤 매물 역제안을 시작하면 중개사 제안이 이곳에 표시됩니다.</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="card p-5">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-bold text-ink">검증된 공인중개사 15곳에 조건 요청서를 전달했습니다.</p>
                  <p className="mt-1 text-sm text-slate-600">권리관계와 보증보험 가능 여부는 실제 상담 및 서류 확인 후 판단해야 합니다.</p>
                </div>
                <span className="badge border-blue-200 bg-blue-50 text-blue-700">{proposalState === "ready" ? "제안 도착" : "요청 전달 중"}</span>
              </div>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className={`h-full rounded-full bg-blue-600 transition-all duration-700 ${proposalState === "ready" ? "w-full" : "w-2/3"}`} />
              </div>
            </div>

            {proposalState === "ready" ? (
              <>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <Summary label="도착한 제안 수" value="4개" />
                  <Summary label="최고 조건 적합도" value="92%" />
                  <Summary label="최저 보증금" value="3.7억" />
                  <Summary label="보증보험 가능성 높음" value="2개" />
                </div>
                <div className="space-y-5">
                  {sortedProposals.map((proposal) => (
                    <PropertyProposalCard key={proposal.id} proposal={proposal} onSelect={setSelected} />
                  ))}
                </div>
              </>
            ) : null}
          </div>
        )}
      </section>

      {selected ? (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 shadow-soft backdrop-blur">
          <div className="container-pad flex flex-col gap-3 py-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-bold text-ink">{selected.title}</p>
              <p className="text-xs text-slate-600">
                {selected.deposit} / {selected.monthlyRent} · 조건 적합도 {selected.fitScore}% · {selected.agency}
              </p>
            </div>
            <button type="button" className="primary-button" onClick={() => alert("데모 화면입니다. 실제 상담 요청은 연결되지 않습니다.")}>
              상담 요청하기
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ConditionSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-sm font-bold text-ink">{title}</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{children}</div>
    </div>
  );
}

function SelectField({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <label>
      <span className="field-label">{label}</span>
      <select aria-label={label} className="field mt-1" value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function InputField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label>
      <span className="field-label">{label}</span>
      <input aria-label={label} className="field mt-1" value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div className="card p-5">
      <p className="text-xs font-semibold text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-ink">{value}</p>
    </div>
  );
}
