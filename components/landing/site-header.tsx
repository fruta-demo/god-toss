import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--toss-grey-200)] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="text-base font-bold tracking-tight text-[var(--toss-grey-900)]">
          GOD
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="#pricing" className="toss-body hidden text-[var(--toss-grey-700)] sm:inline">
            요금
          </Link>
          <Link href="#faq" className="toss-body hidden text-[var(--toss-grey-700)] sm:inline">
            FAQ
          </Link>
          <Link href="/partners" className="toss-link">
            파트너
          </Link>
        </nav>
      </div>
    </header>
  );
}
