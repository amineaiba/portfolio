// Shared section wrapper, so every section has the same width, spacing and
// heading layout:
//   - a thin line on top,
//   - on wide screens, a small label on the start side ("01 Services") and the
//     content on the other side,
//   - on phones, the label sits above the content.
// `number` is the small italic number before the label.
// `wide` puts `children` under the heading at full width (used by Work, whose
// cards need the whole page width).
// `className` adds classes to the <section>, e.g. a background band.

export default function Section({
  id,
  number,
  label,
  title,
  wide = false,
  className = "",
  children,
}: {
  id?: string;
  number?: string;
  label: string;
  title?: React.ReactNode;
  wide?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  // Without a title, the section is labelled by the small label text.
  const headingId = id ? `${id}-h` : undefined;

  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      aria-label={title ? undefined : label}
      className={`scroll-mt-20 border-t border-line py-16 md:py-[110px] ${className}`}
    >
      <div className="wrap grid gap-4 md:grid-cols-[200px_minmax(0,1fr)] md:gap-12">
        <p className="pt-2.5 text-[15px] font-medium text-muted">
          {number && <i className="me-2.5 font-serif text-[16px]">{number}</i>}
          {label}
        </p>
        <div>
          {title && (
            <h2 id={headingId} className="section-title">
              {title}
            </h2>
          )}
          {!wide && children}
        </div>
      </div>
      {wide && <div className="wrap">{children}</div>}
    </section>
  );
}
