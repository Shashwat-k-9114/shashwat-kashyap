export function StickyNote({
  children,
  rotate = -4,
  className = "",
}: {
  children: string;
  rotate?: number;
  className?: string;
}) {
  return (
    <div
      style={{ transform: `rotate(${rotate}deg)` }}
      className={`pointer-events-none w-40 select-none bg-[#fff3a3] px-3 py-3 font-hand text-lg leading-snug text-paper-ink shadow-md ${className}`}
    >
      {children}
    </div>
  );
}
