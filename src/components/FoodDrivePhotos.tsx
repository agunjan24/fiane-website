"use client";

import { useState } from "react";
import Image from "next/image";
import { FaExpand, FaMapMarkerAlt } from "react-icons/fa";
import PhotoLightbox from "./PhotoLightbox";
import ScrollReveal from "./ScrollReveal";
import {
  foodDrivePartners,
  foodDrivePhotos,
  type FoodDrivePhoto,
} from "@/data/thanksgivingFoodDrive2026";

function Tile({
  photo,
  sizes,
  label,
  onOpen,
}: {
  photo: FoodDrivePhoto;
  sizes: string;
  /** Overlay text; defaults to the caption. */
  label?: React.ReactNode;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View photo: ${photo.caption}`}
      className="group relative block w-full h-full overflow-hidden rounded-2xl bg-saffron-light cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron-dark"
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        className={`object-cover ${photo.focus ?? ""} transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/0 to-transparent" />
      <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white/90 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        <FaExpand size={12} />
      </span>
      <span className="absolute bottom-0 left-0 p-3 sm:p-4 text-left text-xs sm:text-sm text-white leading-snug">
        {label ?? photo.caption}
      </span>
    </button>
  );
}

/** Photo indexes for the three steps, with their short tile labels. */
const STEPS = [
  { photo: 1, label: "Shop" },
  { photo: 2, label: "Load" },
  { photo: 3, label: "Deliver" },
] as const;

const REGIONS = [
  { key: "worcester", label: "Worcester County, Massachusetts" },
  { key: "rhode-island", label: "Rhode Island" },
] as const;

/**
 * Photo-driven body of the food drive recap: lead photo, the
 * shop → load → deliver strip, and one card per partner. A single lightbox
 * pages through every photo in data order.
 */
export default function FoodDrivePhotos() {
  const [open, setOpen] = useState<number | null>(null);
  const lead = foodDrivePhotos[0];

  return (
    <>
      {/* Lead photo + cart-to-delivery strip */}
      <div className="grid lg:grid-cols-5 gap-4">
        <ScrollReveal className="lg:col-span-3" animation="reveal-scale">
          <div className="relative aspect-[3/2]">
            <Tile
              photo={lead}
              sizes="(max-width: 1024px) 100vw, 60vw"
              onOpen={() => setOpen(0)}
            />
          </div>
        </ScrollReveal>

        <ScrollReveal className="lg:col-span-2" delay={100}>
          <div className="h-full flex flex-col">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-saffron-dark">
              From shopping cart to delivery
            </h3>
            <ol className="mt-3 grid grid-cols-3 gap-3 flex-1 min-h-[16rem]">
              {STEPS.map(({ photo: i, label }, n) => (
                <li key={i} className="relative">
                  <Tile
                    photo={foodDrivePhotos[i]}
                    sizes="(max-width: 1024px) 33vw, 13vw"
                    onOpen={() => setOpen(i)}
                    label={
                      <>
                        <span className="block text-[0.65rem] font-bold uppercase tracking-widest text-saffron">
                          Step {n + 1}
                        </span>
                        <span className="block font-semibold text-sm sm:text-base">
                          {label}
                        </span>
                      </>
                    }
                  />
                </li>
              ))}
            </ol>
          </div>
        </ScrollReveal>
      </div>

      {/* Partners */}
      <h3 className="mt-16 mb-6 text-center text-2xl sm:text-3xl font-bold font-[family-name:var(--font-playfair)] text-gray-900">
        Where the food went
      </h3>
      {REGIONS.map((region) => {
        const partners = foodDrivePartners.filter((p) => p.region === region.key);
        return (
          <section key={region.key} aria-labelledby={`food-drive-${region.key}`} className="mt-8 first-of-type:mt-0">
            <h4
              id={`food-drive-${region.key}`}
              className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-india-green"
            >
              <FaMapMarkerAlt size={12} /> {region.label}
            </h4>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {partners.map((partner, n) => (
                <li key={partner.name}>
                  <ScrollReveal animation="reveal-scale" delay={n * 100} className="h-full">
                    <div className="h-full flex flex-col overflow-hidden rounded-2xl bg-white border border-saffron-dark/15 shadow-sm">
                      {partner.photo !== undefined && (
                        <div className="relative aspect-[4/3] sm:aspect-[4/5]">
                          <Tile
                            photo={foodDrivePhotos[partner.photo]}
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            onOpen={() => setOpen(partner.photo!)}
                          />
                        </div>
                      )}
                      <div className="flex-1 p-6">
                        <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                          {partner.location}
                        </span>
                        <p className="mt-1 text-xl font-bold font-[family-name:var(--font-playfair)] text-gray-900">
                          {partner.name}
                        </p>
                        <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                          {partner.blurb}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <PhotoLightbox
        photos={foodDrivePhotos}
        index={open}
        onChange={setOpen}
        onClose={() => setOpen(null)}
      />
    </>
  );
}
