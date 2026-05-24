import { Section, SectionHeading } from "@/components/landing/section";

const plans = [
  {
    name: "무료 데모",
    price: "0원",
    highlight: false,
    features: [
      "2페이지 한정",
      "godweb.com/슬러그 형태",
      "데모 영구 보존",
      "검색엔진 노출 X",
    ],
  },
  {
    name: "정식 발행",
    price: "월 9,900원",
    highlight: true,
    features: ["페이지 추가 가능", "SEO 활성화", "문의 폼", "방문자 통계"],
  },
  {
    name: "커스텀 도메인",
    price: "월 19,900원",
    highlight: false,
    features: ["자체 도메인 연결", "위 모든 기능 포함"],
  },
];

export function Pricing() {
  return (
    <Section id="pricing">
      <SectionHeading title="요금" />
      <div className="grid gap-5 lg:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={
              plan.highlight
                ? "toss-card border-2 border-[var(--toss-blue-500)]"
                : "toss-card"
            }
          >
            <div className="mb-5 space-y-1">
              <h3 className="toss-subtitle">{plan.name}</h3>
              <p className="text-2xl font-bold tracking-tight text-[var(--toss-grey-900)]">
                {plan.price}
              </p>
              <p className="toss-caption">(베타 기간 무료, 가격은 변경될 수 있어요)</p>
            </div>
            <ul className="space-y-2">
              {plan.features.map((feature) => (
                <li key={feature} className="toss-body flex items-start gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--toss-blue-500)]" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
