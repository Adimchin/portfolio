type SectionHeadingProps = {
  index: string;
  title: string;
  id: string;
};

/* Shared heading style so every section opens the same way:
   a mono index label, then a big display title. */
export default function SectionHeading({ index, title, id }: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <p className="font-mono text-sm font-bold tracking-[0.25em] text-accent uppercase">
        {index}
      </p>
      <h2
        id={id}
        className="mt-2 font-display text-4xl font-bold tracking-tight uppercase sm:text-5xl"
      >
        {title}
      </h2>
    </div>
  );
}
