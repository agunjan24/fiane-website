import { FaArrowRight, FaBookOpen, FaFacebook } from "react-icons/fa";
import ScrollReveal from "./ScrollReveal";
import FoodDrivePhotos from "./FoodDrivePhotos";
import {
  FIANE_FACEBOOK_URL,
  FOOD_DRIVE_CHRONICLE_URL,
  foodDriveMeta,
} from "@/data/thanksgivingFoodDrive2026";

/** Autumn leaf accent for the header. */
function Leaf({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className} fill="none">
      <path
        d="M24 4c3 5 7 6 11 5-1 4 0 7 4 9-4 2-5 5-4 9-4-1-7 1-9 5l-2 12-2-12c-2-4-5-6-9-5 1-4 0-7-4-9 4-2 5-5 4-9 4 1 8 0 11-5Z"
        fill="#E8871D"
      />
      <path d="M24 12v32" stroke="#FFF3E6" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Diwali & Thanksgiving Food Drive recap (November 2026). A warm cream,
 * harvest-toned section so it reads apart from the maroon Diwali recap below.
 */
export default function ThanksgivingFoodDrive2026() {
  return (
    <section
      id="thanksgiving-food-drive-2026"
      className="relative py-28 overflow-hidden bg-gradient-to-b from-cream via-saffron-light to-cream"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-saffron/20 rounded-full translate-x-1/3 -translate-y-1/3 blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-india-green/10 rounded-full -translate-x-1/3 translate-y-1/3 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-3xl mx-auto mb-14 text-center">
          <Leaf className="mx-auto mb-5 h-11 w-11" />
          <span className="inline-block px-4 py-1.5 rounded-full border border-saffron-dark/30 bg-white/70 text-xs font-bold uppercase tracking-[0.2em] text-saffron-dark">
            {foodDriveMeta.eyebrow}
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-playfair)] leading-tight text-gray-900">
            Together We Share,{" "}
            <span className="italic text-saffron-dark">Together We Care</span>
          </h2>
          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            {foodDriveMeta.intro}
          </p>
        </ScrollReveal>

        <FoodDrivePhotos />

        <ScrollReveal className="max-w-3xl mx-auto mt-16 text-center">
          <p className="text-xl font-[family-name:var(--font-playfair)] italic text-gray-800 leading-relaxed">
            {foodDriveMeta.thanks}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-saffron-dark rounded-full hover:bg-india-green transition-all hover:shadow-lg hover:shadow-saffron/25"
            >
              Volunteer for the next drive <FaArrowRight size={12} />
            </a>
            <a
              href={FOOD_DRIVE_CHRONICLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-gray-800 border border-gray-300 rounded-full hover:bg-white hover:border-saffron-dark/40 transition-colors"
            >
              <FaBookOpen size={14} /> Read the FIA Chronicle
            </a>
            <a
              href={FIANE_FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-gray-800 border border-gray-300 rounded-full hover:bg-white hover:border-saffron-dark/40 transition-colors"
            >
              <FaFacebook size={14} /> Watch the videos on Facebook
            </a>
          </div>
          <p className="mt-4 text-xs text-gray-500">Tap any photo to view it full size.</p>
        </ScrollReveal>
      </div>
    </section>
  );
}
