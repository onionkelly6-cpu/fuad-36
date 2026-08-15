import type { Stat, Testimonial } from "@/lib/types";
import { testimonialAvatars } from "@/lib/data/images";

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Sophia Marlowe",
    role: "Bought in Old Harbor",
    quote:
      "Chesterfield Homes found us a waterfront home we didn't think was possible on our timeline. Isabella negotiated like it was her own money on the line, and it showed in the final number.",
    avatar: testimonialAvatars[0],
    rating: 5,
  },
  {
    id: "t2",
    name: "Marcus Delgado",
    role: "First-time buyer, Willowbrook",
    quote:
      "I walked in knowing nothing about mortgages, inspections, or offers. Renee walked me through every step without ever making me feel behind. I'd send anyone to her.",
    avatar: testimonialAvatars[1],
    rating: 5,
  },
  {
    id: "t3",
    name: "Wen Tanaka",
    role: "Investor, three properties closed",
    quote:
      "Marcus reads a pro forma the way most agents read a listing sheet. Every deal he's brought me has performed the way he said it would.",
    avatar: testimonialAvatars[2],
    rating: 5,
  },
  {
    id: "t4",
    name: "Julia Restrepo",
    role: "Bought in Downtown Ashford",
    quote:
      "Priya knew the HOA history of three separate buildings from memory. That kind of detail saved us from a purchase we would have regretted.",
    avatar: testimonialAvatars[3],
    rating: 5,
  },
  {
    id: "t5",
    name: "Tom Baptiste",
    role: "Sold commercial parcel, Stonebridge",
    quote:
      "Devon understood the zoning constraints on our parcel better than the contractor we'd hired. He found us a buyer who actually had a use for the site.",
    avatar: testimonialAvatars[4],
    rating: 4,
  },
];

export const stats: Stat[] = [
  { id: "s1", label: "Properties Sold", value: "500", suffix: "+" },
  { id: "s2", label: "Years of Combined Experience", value: "15", suffix: "+" },
  { id: "s3", label: "Client Satisfaction", value: "98", suffix: "%" },
  { id: "s4", label: "Average Days on Market", value: "21" },
];
