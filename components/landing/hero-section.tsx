import Link from "next/link";
import { DeviceMockup } from "@/components/landing/device-mockup";
import { Section } from "@/components/landing/section";

export function HeroSection() {
  return (
    <Section className="pb-16 pt-12 sm:pb-24 sm:pt-16">
      <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div className="flex flex-col gap-7">
          <div className="space-y-4">
            <h1 className="toss-display">5분이면 내 가게 모바일 사이트.</h1>
            <p className="toss-body-lg">비워둔 곳은 고드가 채워드려요.</p>
          </div>
          <div className="flex flex-col gap-4">
            <Link
              href="https://app.godweb.com"
              target="_blank"
              rel="noreferrer"
              className="toss-btn toss-btn-primary w-full sm:w-fit"
            >
              내 사이트 데모 만들기
            </Link>
            <Link href="/partners" className="toss-link w-fit">
              디자이너·대행사이신가요? 파트너로 함께하기 →
            </Link>
          </div>
          <p className="toss-caption">
            이미 127명의 사장님이 GOD으로 데모를 만들었어요.
          </p>
        </div>
        <div className="flex justify-center lg:justify-end">
          <DeviceMockup />
        </div>
      </div>
    </Section>
  );
}
