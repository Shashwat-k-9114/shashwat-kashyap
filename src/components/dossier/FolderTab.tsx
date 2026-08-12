export function FolderTab({
  exhibit,
  title,
}: {
  exhibit: string;
  title: string;
}) {
  return (
    <div className="inline-flex flex-col">
      <div
        className="w-fit rounded-t-sm border border-b-0 border-paper-line bg-paper-raised px-4 py-1 font-mono text-[11px] uppercase tracking-widest text-paper-accent"
        style={{ clipPath: "polygon(8% 0, 100% 0, 92% 100%, 0 100%)" }}
      >
        {exhibit}
      </div>
      <h1 className="rounded-sm rounded-tl-none border border-paper-line bg-paper-raised px-6 py-4 text-4xl font-semibold tracking-tight text-paper-ink shadow-sm sm:text-5xl">
        {title}
      </h1>
    </div>
  );
}
