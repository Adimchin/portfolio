type SectionHeadingProps = {
  index: string;
  title: string;
  id: string;
};

/* Section opener: mono index, serif title, rule across the page. */
export default function SectionHeading({ index, title, id }: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <p className="field-label text-copper">{index}</p>
      <h2 id={id} className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        {title}
      </h2>
      <div className="mt-6 border-t-2 border-ink" />
      <div className="mt-[3px] border-t border-line" />
    </div>
  );
}
