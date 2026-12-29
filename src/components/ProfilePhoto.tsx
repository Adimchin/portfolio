import Image from "next/image";

/*
  Portrait as a printed plate: thin frame, figure caption under it,
  grey until hovered (see .plate-photo in globals.css).
  The source photo is 400x400, so it is shown at plate size,
  never stretched across the hero.
*/
export default function ProfilePhoto() {
  return (
    <figure>
      <div className="border border-line bg-surface p-2">
        <Image
          src="/profile.jpg"
          alt="Portrait of Nkoro Fortune"
          width={400}
          height={500}
          priority
          className="plate-photo aspect-[4/5] w-full object-cover object-[65%_top]"
        />
      </div>
      <figcaption className="field-label mt-3 flex justify-between text-muted">
        <span>
          <span className="text-copper">Fig. 0</span> — The developer
        </span>
        <span>Aba, NG</span>
      </figcaption>
    </figure>
  );
}
