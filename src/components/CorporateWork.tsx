import Image from "next/image";
import { SectionHeading } from "./SectionHeading";

const projects = [
  {
    client: "Beautycon",
    event: "Beauty convention",
    src: "/img/gallery-bcon-04.jpg",
    alt: "Finished portrait of the guest in orange against Beautycon’s floral logo wall",
    detail: "The checkerboard booth faced a floral logo wall. In the finished portrait, the flowers frame the guest and leave room for the Beautycon name.",
  },
  {
    client: "Google Cloud × Figma",
    event: "Community mixer",
    src: "/img/gallery-gcf-01.jpg",
    alt: "Group photo beneath the Google Cloud and Figma sign on a blue and orange flower wall",
    detail: "We placed the logo sign high on the flower wall so it stayed visible even when eight guests squeezed into one photo.",
  },
  {
    client: "ServiceNow",
    event: "Conference",
    src: "/img/gallery-snow-01.jpg",
    alt: "Three group poses on a blue ServiceNow print with a green campaign message",
    detail: "Three poses filled three corners of the print. The fourth carried the campaign line, “The world works with ServiceNow.”",
  },
  {
    client: "FitchGroup",
    event: "Employee awards",
    src: "/img/gallery-fitch-02.jpg",
    alt: "FitchGroup Employee Awards 2025 strip with three photos against a rose wall",
    detail: "Colleagues posed with props against a rose wall. A narrow black print strip kept all three shots together with the awards name and year.",
  },
];

export function CorporateWork() {
  return (
    <section className="bg-cream px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Selected work" heading="What guests took home" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map(({ client, event, src, alt, detail }) => (
            <article key={client} className="overflow-hidden rounded-card bg-white">
              <div className="relative aspect-[4/5] bg-ink">
                <Image src={src} alt={alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-contain p-3" />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">{event}</p>
                <h3 className="mt-2 text-xl text-ink">{client}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
