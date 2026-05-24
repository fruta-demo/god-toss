import { Section, SectionHeading } from "@/components/landing/section";

const rows = [
  {
    label: "입력 항목 수",
    god: "한두 줄이면 끝",
    normal: "20개 이상 채워야 함",
  },
  {
    label: "빈 항목",
    god: "고드가 자동으로 채워요",
    normal: "빈 채로 발행됩니다",
  },
  {
    label: "디자인",
    god: "어떻게 채워도 디자인이 깨지지 않아요",
    normal: "사장님이 직접 맞춰야 합니다",
  },
  {
    label: "결과 확인",
    god: "5분이면 진짜 사이트로 봐요",
    normal: "시안 보고 수정하고 일주일",
  },
];

function CompareColumn({
  title,
  variant,
}: {
  title: string;
  variant: "god" | "normal";
}) {
  const isGod = variant === "god";
  return (
    <div
      className={
        isGod
          ? "toss-card border border-[var(--toss-blue-50)] bg-[var(--toss-blue-50)]"
          : "toss-card-compact"
      }
    >
      <h3 className="toss-subtitle mb-5">{title}</h3>
      <div className="space-y-5">
        {rows.map((row) => (
          <div key={row.label} className="border-b border-[var(--toss-grey-200)] pb-5 last:border-0 last:pb-0">
            <p className="toss-caption mb-1">{row.label}</p>
            <p className={isGod ? "toss-body font-medium text-[var(--toss-grey-900)]" : "toss-body"}>
              {isGod ? row.god : row.normal}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function WhyGod() {
  return (
    <Section alt>
      <SectionHeading
        title="다른 빌더랑 뭐가 다른가요?"
        subtitle="더 좋다는 말 대신, 차이만 보여드릴게요."
      />
      <div className="grid gap-5 lg:grid-cols-2">
        <CompareColumn title="GOD" variant="god" />
        <CompareColumn title="보통의 사이트 빌더" variant="normal" />
      </div>
    </Section>
  );
}
