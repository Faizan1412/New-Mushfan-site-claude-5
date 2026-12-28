import { Star } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials, type Testimonial } from "@/data/content";

function Review({ review, featured }: { review: Testimonial; featured?: boolean }) {
  return (
    <figure
      className={`flex h-full flex-col rounded-3xl p-7 ${
        featured ? "bg-ink text-white sm:p-10" : "border border-line bg-white"
      }`}
    >
      <div role="img" aria-label={`Rated ${review.rating} out of 5`} className="flex gap-1 text-flame">
        {Array.from({ length: review.rating }, (_, i) => (
          <Star key={i} size={18} />
        ))}
      </div>

      <blockquote
        className={
          featured
            ? "mt-6 font-display text-2xl leading-snug font-semibold sm:text-[2rem]"
            : "mt-5 text-ink-2"
        }
      >
        <p>&ldquo;{review.quote}&rdquo;</p>
      </blockquote>

      <figcaption className="mt-auto flex items-center gap-3 pt-6">
        <span
          aria-hidden="true"
          className="grid h-12 w-12 flex-none place-items-center rounded-full bg-peach font-display font-bold text-ink"
        >
          {review.name
            .split(" ")
            .map((part) => part[0])
            .join("")}
        </span>
        <span>
          <span className="block font-bold">{review.name}</span>
          <span className={`block text-[0.9375rem] ${featured ? "text-mist" : "text-ink-3"}`}>
            {review.role}, {review.business.toLowerCase()}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const lead = testimonials.find((review) => review.id === "t3") ?? testimonials[0];
  const rest = testimonials.filter((review) => review !== lead);

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="section">
      <div className="shell">
        <h2 id="reviews-title" className="h-section">
          What clients say
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <Reveal className="md:col-span-2 lg:row-span-2">
            <Review review={lead} featured />
          </Reveal>
          {rest.map((review) => (
            <Reveal key={review.id}>
              <Review review={review} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
