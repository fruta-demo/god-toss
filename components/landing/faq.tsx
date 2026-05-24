import { Section, SectionHeading } from "@/components/landing/section";

const items = [
  {
    q: "사진이 없어도 되나요?",
    a: "고드가 업종에 맞는 무료 이미지를 자동으로 채웁니다. 나중에 교체할 수 있어요.",
  },
  {
    q: "내 도메인을 쓸 수 있나요?",
    a: "유료 플랜에서 가능합니다.",
  },
  {
    q: "디자인 수정도 되나요?",
    a: "텍스트와 이미지는 관리자 페이지에서 자유롭게. 큰 구조 변경은 테마를 바꾸시면 됩니다.",
  },
  {
    q: "기존 사이트가 있어요. 옮길 수 있나요?",
    a: "URL을 보내주시면 콘텐츠를 자동으로 옮겨드리는 기능을 준비 중입니다.",
  },
  {
    q: "정말 5분 안에 되나요?",
    a: "평균 1~5분. 길어지면 이메일로 링크를 보내드려요.",
  },
  {
    q: "데이터는 안전한가요?",
    a: "모든 데이터는 Supabase에 저장되며, 사장님 본인만 접근할 수 있습니다.",
  },
];

export function Faq() {
  return (
    <Section id="faq" alt>
      <SectionHeading title="자주 묻는 질문" />
      <div className="mx-auto max-w-2xl space-y-3">
        {items.map((item) => (
          <details
            key={item.q}
            className="toss-card-compact group open:border-[var(--toss-blue-500)] open:bg-white"
          >
            <summary className="toss-subtitle cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              {item.q}
            </summary>
            <p className="toss-body mt-3 pt-3 border-t border-[var(--toss-grey-200)]">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}
