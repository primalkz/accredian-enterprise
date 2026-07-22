import Reveal from "./Reveal";

type SectionHeadingProps = {
  /** Heading text; wrap the blue part in the `highlight` prop */
  title: string;
  highlight?: string;
  subtitle?: string;
  subtitleHighlight?: string;
};

/**
 * Shared section header: "Our <blue>Track Record</blue>" + a smaller
 * subtitle that can also carry a blue fragment, matching the reference site.
 */
export default function SectionHeading({
  title,
  highlight,
  subtitle,
  subtitleHighlight,
}: SectionHeadingProps) {
  const [titleBefore, titleAfter] = highlight
    ? splitOnce(title, "{x}")
    : [title, ""];
  const [subBefore, subAfter] = subtitleHighlight
    ? splitOnce(subtitle ?? "", "{x}")
    : [subtitle ?? "", ""];

  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <h2 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
        {titleBefore}
        {highlight && <span className="text-brand-600">{highlight}</span>}
        {titleAfter}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-ink-500 sm:text-lg">
          {subBefore}
          {subtitleHighlight && (
            <span className="text-brand-600">{subtitleHighlight}</span>
          )}
          {subAfter}
        </p>
      )}
    </Reveal>
  );
}

function splitOnce(text: string, marker: string): [string, string] {
  const index = text.indexOf(marker);
  if (index === -1) return [text, ""];
  return [text.slice(0, index), text.slice(index + marker.length)];
}
