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
    <section className="bg-gradient-to-br from-white via-canvas to-navySoft/70 border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amberSoft text-amberDark text-[11px] font-display font-bold tracking-widest uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-amber" />
          <span>{eyebrow}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight leading-tight">
          {title}
        </h1>
        <p className="text-sm sm:text-base text-muted max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
