// Shared section wrapper so every section has the same width and spacing.
// `tone` picks the background:
//   "base"  = soft off-white (the normal page background)
//   "shade" = slightly darker off-white (a quiet break between two sections)
//   "sea"   = a full deep pine green band with white text
// Each section writes its own heading inside (use the `section-title` class
// from app/globals.css so all headings match).

type Tone = "base" | "shade" | "sea";

const TONE_CLASSES: Record<Tone, string> = {
  base: "",
  shade: "bg-shade",
  // `surface-sea` switches the keyboard focus ring to cream on green.
  sea: "surface-sea bg-sea text-on-sea",
};

export default function Section({
  id,
  tone = "base",
  // Vertical padding of the section. Pass your own padding classes to change
  // it (this replaces the default, it does not add to it).
  className = "py-[72px] md:py-[104px]",
  children,
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-20 ${TONE_CLASSES[tone]}`}>
      <div className={`wrap ${className}`}>
        {children}
      </div>
    </section>
  );
}
