// Shared section wrapper, so every section has the same width, spacing and
// heading layout.
//   - Default: two columns on wide screens. The heading is on the start side
//     and the content on the other side.
//   - `wide`: the heading on top and `children` under it at full width (used
//     by Work, whose cards need the whole page width).
//   - `label`: a small text for sections that need one (project pages, the
//     client quote). It takes the start column, and the heading moves above
//     the content.
// `className` adds classes to the <section>, e.g. a background band.

export default function Section({
  id,
  label,
  title,
  wide = false,
  className = "",
  children,
}: {
  id?: string;
  label?: string;
  title?: string;
  wide?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  // Without a title, the section is named by the small label text.
  const headingId = id ? `${id}-h` : undefined;

  const heading = title && (
    <h2 id={headingId} className="section-title">
      {title}
    </h2>
  );
  const smallLabel = label && <p className="text-[15px] font-medium text-muted md:pt-2.5">{label}</p>;

  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      aria-label={title ? undefined : label}
      className={`scroll-mt-16 md:py-24 ${label ? "py-10" : "py-16"} ${className}`}
    >
      {wide ? (
        <div className="wrap">
          {smallLabel}
          {heading}
          {children}
        </div>
      ) : (
        <div
          className={`wrap grid md:gap-12 ${label ? "gap-2" : "gap-6"} ${
            label ? "md:grid-cols-[200px_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]"
          }`}
        >
          {smallLabel || heading}
          <div>
            {label && heading}
            {children}
          </div>
        </div>
      )}
    </section>
  );
}
