import type { Cor } from "@/lib/content";

export default function SectionTitle({
  n,
  cor,
  id,
  children,
}: {
  n: number;
  cor: Cor;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="section-title">
      <span className="section-num block block-sm c-yellow" aria-hidden="true">
        {n}
      </span>
      <h2 id={id} className={`display block tilt c-${cor}`}>
        <span className="sr-only">{n}. </span>
        {children}
      </h2>
    </div>
  );
}
