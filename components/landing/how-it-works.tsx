import { Section, SectionHeading } from "@/components/landing/section";

const steps = [
  { num: "01", title: "테마 고르기", desc: "업종에 맞는 테마를 골라요." },
  {
    num: "02",
    title: '"어떤 가게인가요?" 한 줄 적기',
    desc: "가게 이름과 한 줄 소개만 적으면 돼요.",
  },
  { num: "03", title: "5분 기다리기", desc: "그 사이 우리는 미니 게임을 준비해뒀어요." },
];

export function HowItWorks() {
  return (
    <Section alt>
      <SectionHeading title="마법이 아닙니다. 3단계입니다." />
      <div className="grid gap-4 sm:grid-cols-3">
        {steps.map((step) => (
          <div key={step.num} className="toss-card flex flex-col gap-3">
            <span className="toss-caption font-semibold text-[var(--toss-blue-600)]">
              {step.num}
            </span>
            <h3 className="toss-subtitle">{step.title}</h3>
            <p className="toss-body">{step.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
