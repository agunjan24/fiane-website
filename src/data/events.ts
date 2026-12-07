export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  isPast: boolean;
  registrationUrl?: string;
  /** In-page anchor to a dedicated section with more detail (e.g. "#freedom250"). */
  detailsHref?: string;
}

export const events: Event[] = [
  {
    id: "10",
    title: "6th International India Day Parade",
    date: "August 8, 2027",
    time: "To be announced",
    location: "Venue to be announced",
    description:
      "Save the date! FIA New England's 6th International India Day Parade returns to celebrate India's Independence Day with floats, bands, cultural performances, and community pride.",
    image: "/images/save-the-date/india-day-parade-2027.jpg",
    isPast: false,
  },
  {
    id: "9",
    title: "July 4th Independence Day Celebration 2027",
    date: "June 26, 2027",
    time: "To be announced",
    location: "Venue to be announced",
    description:
      "Save the date! Join FIA New England as we celebrate America's Independence Day together with family, friends, and neighbors.",
    image: "/images/save-the-date/july4-celebration-2027.jpg",
    isPast: false,
  },
  {
    id: "12",
    title: "Diwali & Thanksgiving Food Drive",
    date: "November 19, 2026",
    time: "November 19–22",
    location: "Worcester County, MA & Rhode Island",
    description:
      "Volunteers and donors shopped, loaded and delivered pantry staples to five community partners: Worcester County Food Bank, Flourish at Thrive, Why Me & Sherry's House, the Rhode Island Community Food Bank, and Loaves & Fishes.",
    image: "/images/gallery/thanksgiving-cover-carts.jpg",
    isPast: true,
    detailsHref: "#thanksgiving-food-drive-2026",
  },
  {
    id: "11",
    title: "Diwali Celebration & Food Donation Ceremony",
    date: "November 7, 2026",
    time: "Evening",
    location: "Rhode Island State House, Providence, RI",
    description:
      "Brought the Festival of Lights to the Rhode Island State House with the lighting of the lamp, dance, and a children's Ramayana — and donated more than 20,000 pounds of food to Rhode Island families.",
    image: "/images/gallery/diwali-lamp-lighting.jpg",
    isPast: true,
    detailsHref: "#diwali-2026",
  },
  {
    id: "8",
    title: "9/11 25th Anniversary Remembrance Ceremony",
    date: "September 11, 2026",
    time: "Evening",
    location: "Westborough Fire Station, Westborough, MA",
    description:
      "Gathered with Westborough firefighters and the community to honor the lives lost on September 11, 2001, with a moment of silence and wreath-laying at the steel-beam memorial.",
    image: "/images/gallery/sept11-memorial-wreaths.jpg",
    isPast: true,
    detailsHref: "#september-11-remembrance",
  },
  {
    id: "1",
    title: "Holi Festival Celebration 2026",
    date: "March 28, 2026",
    time: "11:00 AM - 4:00 PM",
    location: "Boston Common, Boston, MA",
    description:
      "A vibrant Holi celebration with colors, music, dance performances, and traditional Indian food. Fun for the whole family.",
    image: "/images/holi.svg",
    isPast: true,
  },
  {
    id: "2",
    title: "Community Health & Wellness Camp",
    date: "April 12, 2026",
    time: "9:00 AM - 2:00 PM",
    location: "Burlington Community Center, Burlington, MA",
    description:
      "Free health screenings, wellness workshops, and consultations with healthcare professionals. Open to all community members.",
    image: "/images/health.svg",
    isPast: true,
  },
  {
    id: "3",
    title: "5th International India Day Parade",
    date: "August 9, 2026",
    time: "10:00 AM - 5:00 PM",
    location: "Boston Harbor, Christopher Columbus Waterfront Park",
    description:
      "Celebrated India's 80th Independence Day with our grand parade featuring cultural performances, floats, food stalls, and community pride.",
    image: "/images/parade.svg",
    isPast: true,
    detailsHref: "#india-day-parade",
  },
  {
    id: "4",
    title: "MLK Day Community Health Camp",
    date: "January 19, 2026",
    time: "9:00 AM - 1:00 PM",
    location: "Burlington, MA",
    description:
      "Free community health camp organized in honor of Martin Luther King Jr. Day, featuring health screenings and wellness resources.",
    image: "/images/health.svg",
    isPast: true,
  },
  {
    id: "5",
    title: "4th International India Day Parade",
    date: "August 10, 2025",
    time: "10:00 AM - 5:00 PM",
    location: "Boston Harbor, Christopher Columbus Waterfront Park",
    description:
      "A celebration of India's 79th Independence Day themed 'United World, Shared Dreams: Peace, Prosperity, and Progress.'",
    image: "/images/parade.svg",
    isPast: true,
  },
  {
    id: "6",
    title: "International Women's Day Celebration",
    date: "March 8, 2025",
    time: "5:00 PM - 9:00 PM",
    location: "JFK Presidential Library and Museum, Boston",
    description:
      "Honoring women leaders from diverse fields with cultural performances, keynote speakers, and networking.",
    image: "/images/women-day.svg",
    isPast: true,
  },
  {
    id: "7",
    title: "America's 250th Independence Day Celebration",
    date: "June 27, 2026",
    time: "All Day",
    location: "Northborough, MA",
    description:
      "Celebrated America's 250th Independence Day by planting 250 fruit-bearing trees — one for every year of the nation's freedom — with veterans, elected officials, and families.",
    image: "/images/gallery/tree-planting.jpg",
    isPast: true,
    detailsHref: "#freedom250",
  },
];
