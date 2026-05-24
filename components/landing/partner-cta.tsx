import Link from "next/link";
import { Section } from "@/components/landing/section";

export function PartnerCta() {
  return (
    <Section>
      <div className="toss-card flex flex-col gap-6 bg-[var(--toss-grey-100)] sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <p className="toss-subtitle">디자이너이신가요? 대행사이신가요?</p>
          <p className="toss-body">
            당신의 테마를 GOD에 올리면, 고객이 알아서 데모를 만들어 상담을 신청합니다.
          </p>
        </div>
        <Link href="/partners" className="toss-btn toss-btn-weak shrink-0">
          파트너 신청하기 →
        </Link>
      </div>
    </Section>
  );
}
