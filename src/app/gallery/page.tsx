import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import { CtaButton } from "@/components/Button";
import { CtaSection } from "@/components/CtaSection";
import { PhotoCarousel } from "@/components/PhotoCarousel";
import { SectionHeading } from "@/components/SectionHeading";
import { VideoPlayer } from "@/components/VideoPlayer";
import { eventHighlight, galleryEvents } from "@/data/galleryEvents";
import { homeGallery } from "@/data/reviews";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "NYC Photo Booth Gallery | Magic Mirror Brooklyn",
  description:
    "Photos and video from real Magic Mirror Brooklyn events — weddings, mitzvahs, proms, showers and brand activations across NYC and the tri-state area.",
  path: "/gallery",
  image: "/img/og/wedding-photo-booth.jpg",
  imageAlt: "Real Magic Mirror Brooklyn event photos",
});

const captions = [
  "Wedding reception, Brooklyn",
  "Mirror booth touchscreen",
  "Props and prints",
  "Wedding, New York",
  "Instant 4x6 prints",
  "LED-lit booth",
  "Red carpet setup",
  "Tri-state wedding",
  "Birthday party, Brooklyn",
];

const galleryImages = homeGallery.map((img, i) => ({
  ...img,
  caption: captions[i],
}));

const videos = [
  {
    src: "/video/mirror-photo-booth.mp4",
    poster: "/img/mirror-booth-poster.jpg",
    label: "Mirror photo booth",
  },
  {
    src: "/video/360-photo-booth.mp4",
    poster: "/img/360-booth-poster.jpg",
    label: "360 photo booth",
  },
  {
    src: "/video/roaming-photo-booth.mp4",
    poster: "/img/roamer-poster.jpg",
    label: "Roaming photo booth",
  },
  {
    src: "/video/branded-photo-booth.mp4",
    poster: "/img/branded-poster.jpg",
    label: "Branded photo booth",
  },
];

// One real photo from every event above — no generic mockups.
const eventTemplates = galleryEvents.map((event) => eventHighlight(event));

export default function GalleryPage() {
  return (
    <>
      <section className="bg-ink px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Gallery
          </p>
          <h1 className="mt-4 text-3xl leading-tight text-cream sm:text-4xl lg:text-5xl">
            Photo Booth Gallery — Real NYC Events
          </h1>
          <p className="mt-5 text-base leading-relaxed text-cream/70 sm:text-lg">
            Weddings, mitzvahs, proms, bridal showers and{" "}
            <Link href="/brand-activations" className="underline underline-offset-2">
              brand activations
            </Link>{" "}
            across New York and the tri-state area.
          </p>
          <div className="mt-8 flex justify-center">
            <CtaButton>Get a Free Quote</CtaButton>
          </div>
        </div>
      </section>

      {galleryEvents.map((event, i) => {
        // Photos and clips never share a strip: GIFs render as looping
        // video, so they belong with the real video clips, not the stills.
        const stillPhotos = event.photos.filter((img) => !img.src.endsWith(".gif"));
        const gifClips = event.photos.filter((img) => img.src.endsWith(".gif"));
        const hasClips = gifClips.length > 0 || (event.videos && event.videos.length > 0);

        return (
          <section
            key={event.id}
            className={`${i % 2 === 0 ? "bg-white" : "bg-cream"} px-4 py-20 sm:px-6 sm:py-24 lg:px-8`}
          >
            <div className="mx-auto max-w-7xl">
              <SectionHeading
                eyebrow="Real event"
                heading={event.title}
                sub={event.sub}
              />
              {stillPhotos.length > 0 && (
                <div className="mt-14">
                  <PhotoCarousel images={stillPhotos} />
                </div>
              )}
              {hasClips && (
                <div className="mt-10 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:gap-5">
                  {gifClips.map((clip) => (
                    <video
                      key={clip.src}
                      src={clip.src.replace(/\.gif$/, ".mp4")}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label={clip.alt}
                      className="h-80 w-auto shrink-0 snap-center rounded-card bg-surface ring-1 ring-black/5 lg:h-96"
                    />
                  ))}
                  {event.videos?.map((video) => (
                    <video
                      key={video.src}
                      src={video.src}
                      poster={video.poster}
                      controls
                      preload="none"
                      playsInline
                      loop
                      muted
                      aria-label={video.label}
                      className="h-80 w-auto shrink-0 snap-center rounded-card bg-surface ring-1 ring-black/5 lg:h-96"
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}

      <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="And more"
            heading="More from events across NYC"
            sub="Weddings, mitzvahs and parties across the five boroughs and the tri-state area."
          />
          <div className="mt-14">
            <PhotoCarousel images={galleryImages} />
          </div>
        </div>
      </section>

      {SITE.galleriesUrl && (
        <section className="bg-cream px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Full event galleries"
              heading="Every photo from every event"
              sub="Browse and download complete galleries from past events — and order prints of your favorites."
            />
            <div className="mt-10 flex justify-center">
              <a
                href={SITE.galleriesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-pill bg-gold font-semibold tracking-tight text-ink shadow-[0_6px_24px_-8px_rgba(229,173,31,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-light hover:shadow-[0_10px_32px_-8px_rgba(229,173,31,0.85)] active:translate-y-0 min-h-14 px-8 text-base sm:text-[17px]"
              >
                Browse full event galleries
              </a>
            </div>
          </div>
        </section>
      )}

      <section className="bg-ink px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="On video"
            heading="The booths in motion"
            sub="Footage from real events. The mirror, the 360 platform, the roamer and the branded activation booth."
            tone="dark"
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {videos.map((video) => (
              <VideoPlayer key={video.src} {...video} />
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <CtaButton>Get a Free Quote</CtaButton>
          </div>
        </div>
      </section>

      <section className="bg-cream px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Print templates"
            heading="Every layout designed for the event"
            sub="Names, dates, colors, monograms or a company logo — your template is built for you, not picked from a dropdown."
          />
          <div className="mt-14">
            <PhotoCarousel images={eventTemplates} />
          </div>
          <div className="mt-12 flex justify-center">
            <CtaButton>Get a Free Quote</CtaButton>
          </div>
        </div>
      </section>

      <CtaSection
        heading="Want your event to look like this?"
        sub="Tell us the date and venue and we will come back with pricing for the booth that fits your room."
      />
    </>
  );
}
