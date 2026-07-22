import Reveal from "./Reveal";

type SectionHeadingProps = {
  title: string;
  lede?: string;
};

/**
 * Shared section head: left-aligned hanging heading in the display face.
 * The last word carries the brand accent, same as the headings on the
 * original site ("Our Domain Expertise", "The Accredian Edge").
 */
export default function SectionHeading({ title, lede }: SectionHeadingProps) {
  const words = title.trim().split(" ");
  const lastWord = words.pop();

  return (
    <Reveal className="max-w-2xl">
      <h2 className="font-display text-3xl font-semibold tracking-[-0.015em] text-ink [text-wrap:balance] sm:text-4xl">
        {words.join(" ")} <span className="text-accent">{lastWord}</span>
      </h2>
      {lede && <p className="mt-3 max-w-prose text-base text-muted">{lede}</p>}
    </Reveal>
  );
}
