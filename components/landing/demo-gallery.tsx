import Link from "next/link";
import { DeviceMockup } from "@/components/landing/device-mockup";
import { Section, SectionHeading } from "@/components/landing/section";
import { demos } from "@/lib/landing/demos";

export function DemoGallery() {
  return (
    <Section>
      <SectionHeading title="이미 만들어진 데모를 직접 만져보세요" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {demos.map((demo) => (
          <div key={demo.slug} className="toss-card flex flex-col items-center gap-4 text-center">
            <DeviceMockup label={demo.title} compact />
            <div className="space-y-2">
              <span className="toss-badge-weak">{demo.industry}</span>
              <h3 className="toss-subtitle">{demo.title}</h3>
            </div>
            <Link
              href={`/${demo.slug}`}
              target="_blank"
              rel="noreferrer"
              className="toss-link"
            >
              열어보기 →
            </Link>
          </div>
        ))}
      </div>
    </Section>
  );
}
