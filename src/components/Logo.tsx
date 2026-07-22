/** Real Accredian wordmark (colour on light surfaces, white on dark) + system tag. */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={light ? "/brand/accredainnew.webp" : "/brand/logo.webp"}
        alt="Accredian"
        width={358}
        height={105}
        className="h-6 w-auto sm:h-7"
      />
      {/* the wordmark file carries its tagline strip at the bottom, so the
          word's optical center sits above the box center, nudge to match */}
      <span
        className={`tag -translate-y-[2px] self-center border-l pl-2.5 leading-none ${
          light
            ? "border-graphite-2 text-graphite-muted"
            : "border-rule text-accent"
        }`}
      >
        Enterprise
      </span>
    </span>
  );
}
