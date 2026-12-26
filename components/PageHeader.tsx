export default function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="bg-white border-b border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-3">
        <div className="eyebrow">{eyebrow}</div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-emeraldDeep tracking-tight leading-tight">
          {title}
        </h1>
        <p className="text-sm sm:text-base text-muted max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
