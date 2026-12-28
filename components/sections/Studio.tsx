import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

const PHOTOS = [
  {
    src: "/images/about/studio-1.jpg",
    alt: "Interview set with two armchairs, studio microphones, softboxes and a ring light",
    className: "col-span-2 aspect-[3/2] lg:col-span-7 lg:row-span-2 lg:aspect-auto",
    sizes: "(min-width: 1024px) 60vw, 100vw",
  },
  {
    src: "/images/about/studio-3.jpg",
    alt: "Shooting floor with a teleprompter, softbox lights, green screen and acoustic wall",
    className: "aspect-[4/3] lg:col-span-5 lg:aspect-auto",
    sizes: "(min-width: 1024px) 40vw, 50vw",
  },
  {
    src: "/images/about/studio-2.jpg",
    alt: "Studio seen from the meeting table, with green screens on both sides",
    className: "aspect-[4/3] lg:col-span-5 lg:aspect-auto",
    sizes: "(min-width: 1024px) 40vw, 50vw",
  },
];

export function StudioPhotos() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-12 lg:grid-rows-[18rem_18rem]">
      {PHOTOS.map((photo) => (
        <Reveal key={photo.src} className={`media media-zoom ${photo.className}`}>
          <Image src={photo.src} alt={photo.alt} fill sizes={photo.sizes} className="object-cover" />
        </Reveal>
      ))}
    </div>
  );
}

export function Studio() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="section">
      <div className="shell">
        <div className="mb-10 grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-14">
          <h2 id="studio-title" className="h-section">
            We shoot it in our own studio
          </h2>
          <div>
            <p className="lede text-ink-2">
              Lights, microphones, teleprompter and green screen are already set up, so the people
              planning your campaign are the same people filming it.
            </p>
            <Link href="/about" className="text-link mt-4 min-h-11">
              About the studio
              <ArrowRight />
            </Link>
          </div>
        </div>
        <StudioPhotos />
      </div>
    </section>
  );
}
