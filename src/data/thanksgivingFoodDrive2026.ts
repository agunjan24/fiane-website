import { type LightboxPhoto } from "@/components/PhotoLightbox";

/*
 * Photos are cropped out of the designed carousel slides in the FIANE Drive
 * folder, so they are lower resolution than the other recaps. When the
 * originals arrive, overwrite the files in /public/images/gallery under the
 * same names (and update width/height below); no other change is needed.
 */

export interface FoodDrivePhoto extends LightboxPhoto {
  /** Tailwind object-position class for the cropped tile (full image shows in the lightbox). */
  focus?: string;
}

export interface FoodDrivePartner {
  name: string;
  /** Groups the partner cards under a state heading. */
  region: "worcester" | "rhode-island";
  location: string;
  /** What was delivered and to whom: one or two sentences. */
  blurb: string;
  /** Index into foodDrivePhotos, or omitted when we have no photo yet. */
  photo?: number;
}

export const FIANE_FACEBOOK_URL = "https://www.facebook.com/FIANewEngland";

/** Public heyzine flipbook: FIA-Chronicles, Thanksgiving & Diwali edition. */
export const FOOD_DRIVE_CHRONICLE_URL =
  "https://heyzine.com/flip-book/826c986f83.html";

export const foodDriveMeta = {
  eyebrow: "Diwali & Thanksgiving Food Drive · November 2026",
  intro:
    "This season of light and gratitude, FIA New England came together to " +
    "share with neighbors in need. Volunteers and donors filled shopping " +
    "carts, loaded trucks late into the night, and delivered cereal, rice, " +
    "noodles and pantry staples to five community partners across " +
    "Worcester County and Rhode Island.",
  thanks:
    "To every FIA-NE volunteer and donor who shopped, loaded and delivered: " +
    "you made this holiday food drive possible.",
};

/**
 * Lead photo first, then the three "cart to delivery" steps, then the
 * partner photos. The lightbox pages through them in this order.
 */
export const foodDrivePhotos: FoodDrivePhoto[] = [
  {
    src: "/images/gallery/thanksgiving-cover-carts.jpg",
    alt: "Three FIA New England volunteers standing behind two flatbed carts piled high with boxes of Top Ramen, Quaker Oats, Froot Loops and other cereals in a warehouse store",
    caption: "Two carts, filled to the brim.",
    width: 1422,
    height: 934,
    focus: "object-[50%_30%]",
  },
  {
    src: "/images/gallery/thanksgiving-thankyou-shopping.jpg",
    alt: "A volunteer smiling between two carts loaded with boxes of cereal and noodles in a warehouse store aisle",
    caption: "Shopping: carts loaded with cereal, noodles and rice.",
    width: 436,
    height: 934,
    focus: "object-[50%_45%]",
  },
  {
    src: "/images/gallery/thanksgiving-thankyou-loading.jpg",
    alt: "Volunteers gathered at night around a pickup truck bed full of donation boxes",
    caption: "Loading the truck late into the night.",
    width: 436,
    height: 934,
    focus: "object-[50%_45%]",
  },
  {
    src: "/images/gallery/thanksgiving-thankyou-truck.jpg",
    alt: "A volunteer standing beside a pickup truck whose bed is stacked with cases of food and bags of rice under a blue sky",
    caption: "A full truck bed, ready for delivery.",
    width: 436,
    height: 934,
    focus: "object-[50%_55%]",
  },
  {
    src: "/images/gallery/thanksgiving-worcester-donations.jpg",
    alt: "Boxes of Cheerios, Minute Rice, corn flakes and ramen stacked on a table in front of a Worcester County Food Bank truck reading 'Creating a hunger-free community', above FIA-NE Diwali and Thanksgiving Food Drive signs",
    caption: "Our donation at the Worcester County Food Bank truck.",
    width: 842,
    height: 1086,
  },
  {
    src: "/images/gallery/thanksgiving-thrive-donation.jpg",
    alt: "A Flourish at Thrive staff member holding a large box of Honey Bunches of Oats in front of the Thrive Support & Advocacy sign",
    caption: "Pantry staples arrive at Flourish at Thrive.",
    width: 811,
    height: 1570,
    focus: "object-[50%_35%]",
  },
  {
    src: "/images/gallery/thanksgiving-whyme-group.jpg",
    alt: "Two Why Me & Sherry's House staff members holding boxes of cereal and rice beside an FIA-NE volunteer, with a cart of donations and the Why Me sign behind them",
    caption: "Delivering to Why Me & Sherry's House.",
    width: 684,
    height: 1086,
    focus: "object-[50%_60%]",
  },
  {
    src: "/images/gallery/thanksgiving-worcester-staff.jpg",
    alt: "Worcester County Food Bank staff and an FIA-NE volunteer talking beside the food bank truck with donated cereal boxes",
    caption: "With the Worcester County Food Bank team.",
    width: 530,
    height: 516,
  },
];

/** Partners confirmed on FIA-NE's Facebook posts of Nov 19–22, 2026. */
export const foodDrivePartners: FoodDrivePartner[] = [
  {
    name: "Worcester County Food Bank",
    region: "worcester",
    location: "Shrewsbury, MA",
    blurb:
      "Our donations are now with the Food Bank, supporting its mission of a hunger-free community.",
    photo: 4,
  },
  {
    name: "Flourish at Thrive",
    region: "worcester",
    location: "Worcester, MA",
    blurb:
      "Pantry staples for the families Flourish at Thrive supports this holiday season.",
    photo: 5,
  },
  {
    name: "Why Me & Sherry's House",
    region: "worcester",
    location: "Worcester, MA",
    blurb:
      "Cereal, rice and pantry staples for the families Why Me & Sherry's House serves.",
    photo: 6,
  },
  {
    name: "Rhode Island Community Food Bank",
    region: "rhode-island",
    location: "Providence, RI",
    blurb:
      "Food delivered for Rhode Island families in need at Thanksgiving.",
  },
  {
    name: "Loaves & Fishes",
    region: "rhode-island",
    location: "Rhode Island",
    blurb: "Food delivered for neighbors in need at Thanksgiving.",
  },
];
