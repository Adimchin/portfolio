import { marqueeWords } from "@/data/site";

/*
  Scrolling strip of stack names. The list is rendered twice so the
  CSS animation can loop without a visible jump. The second copy is
  hidden from screen readers — they only need to hear it once.
*/
export default function Marquee() {
  return (
    <div className="overflow-hidden border-b-2 border-ink bg-accent py-3.5 text-accent-ink">
      <div className="animate-marquee flex w-max items-center">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex items-center font-display text-lg font-bold tracking-wide uppercase"
          >
            {marqueeWords.map((word) => (
              <li key={word} className="flex items-center">
                <span className="px-6">{word}</span>
                <span aria-hidden="true">✦</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
