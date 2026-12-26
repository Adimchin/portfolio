import Image from "next/image";

/*
  Hero photo panel.

  The photo file lives at public/profile.jpg. The crop is deliberate:
  the panel is taller than the square photo (4:5), so object-cover
  trims the sides, and object-[65%_top] trims more from the left
  than the right. That keeps Fortune centred as the subject and
  crops out the other person at the far left edge of the original.

  The NF monogram sits underneath as a fallback in case the photo
  file is ever removed.
*/
export default function ProfilePhoto() {
  return (
    <div className="relative">
      {/* Offset accent block behind the panel, for the layered look. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl bg-accent-bright"
      />
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border-2 border-ink bg-panel">
        {/* Monogram fallback — covered by the photo when it loads. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-grid"
        >
          <span className="font-display text-[7rem] leading-none font-bold tracking-tight text-panel-ink sm:text-[9rem]">
            NF
          </span>
          <span className="rounded-full border border-panel-ink px-4 py-1 font-mono text-xs tracking-[0.25em] text-panel-ink uppercase">
            Full-stack developer
          </span>
        </div>

        <Image
          src="/profile.jpg"
          alt="Portrait of Nkoro Fortune"
          fill
          priority
          sizes="(max-width: 1024px) 384px, 448px"
          className="object-cover object-[65%_top]"
        />
      </div>

      {/* Sticker badge overlapping the corner. */}
      <div className="sticker-pop absolute -bottom-5 -left-3 rounded-xl border-2 border-ink bg-accent px-4 py-2 font-mono text-xs font-bold tracking-widest text-accent-ink uppercase shadow-[4px_4px_0_0_var(--ink)] sm:-left-6">
        Build it · Ship it · Improve it
      </div>
    </div>
  );
}
