interface DeviceMockupProps {
  label?: string;
  compact?: boolean;
}

export function DeviceMockup({ label = "데모 미리보기", compact }: DeviceMockupProps) {
  const width = compact ? "w-[140px]" : "w-[240px]";
  return (
    <div className={`mx-auto ${width}`}>
      <div className="rounded-[2rem] border-[3px] border-[var(--toss-grey-900)] bg-[var(--toss-grey-900)] p-2 shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
        <div className="mb-2 flex justify-center">
          <div className="h-1 w-16 rounded-full bg-[var(--toss-grey-800)]" />
        </div>
        <div className="flex aspect-[9/19] flex-col items-center justify-center rounded-[1.25rem] bg-[var(--toss-grey-100)] px-3 text-center">
          <p className="toss-caption text-[var(--toss-grey-500)]">{label}</p>
          {/* TODO: 실제 데모 임베드 */}
        </div>
      </div>
    </div>
  );
}
