/** Text-mark version of the Accredian logo used in the navbar and footer. */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex flex-col leading-none select-none">
      <span
        className={`text-2xl font-extrabold lowercase tracking-tight ${
          light ? "text-white" : "text-brand-600"
        }`}
      >
        accredian
      </span>
      <span
        className={`mt-0.5 text-[9px] font-medium uppercase tracking-[0.22em] ${
          light ? "text-white/70" : "text-ink-500"
        }`}
      >
        credentials that matter
      </span>
    </span>
  );
}
