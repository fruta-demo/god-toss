import Link from "next/link";

export function LandingFooter() {
  return (
    <footer className="border-t border-[var(--toss-grey-200)] bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <p className="text-base font-bold text-[var(--toss-grey-900)]">GOD</p>
          <p className="toss-caption">made with GOD</p>
        </div>
        <div className="space-y-1">
          <p className="toss-body">회사 정보 placeholder</p>
          <a href="mailto:hello@godweb.com" className="toss-link">
            hello@godweb.com
          </a>
        </div>
        <div className="flex gap-5">
          <Link href="#" className="toss-body text-[var(--toss-grey-700)] hover:text-[var(--toss-grey-900)]">
            이용약관
          </Link>
          <Link href="#" className="toss-body text-[var(--toss-grey-700)] hover:text-[var(--toss-grey-900)]">
            개인정보처리방침
          </Link>
        </div>
      </div>
    </footer>
  );
}
