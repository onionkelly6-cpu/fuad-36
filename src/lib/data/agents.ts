import type { Agent, AgentReview } from "@/lib/types";
import { agentHeadshots } from "@/lib/data/images";

export const agents: Agent[] = [
  {
    id: "a1",
    slug: "isabella-hart",
    name: "Isabella Hart",
    title: "Senior Broker · Luxury & Waterfront",
    photo: agentHeadshots[0],
    email: "isabella.hart@chester-field-homes.com",
    bio: "Isabella has spent the last decade placing discerning buyers into the region's finest waterfront and hillside estates. Known for her patient, detail-first approach, she treats every closing like it's her own home on the line.",
    specialties: ["Luxury Homes", "Waterfront", "Relocation"],
    yearsExperience: 14,
    rating: 4.9,
    reviewsCount: 87,
    languages: ["English", "Italian"],
    social: { instagram: "#", linkedin: "#" },
  },
  {
    id: "a2",
    slug: "marcus-chen",
    name: "Marcus Chen",
    title: "Agent · New Construction & Investment",
    photo: agentHeadshots[1],
    email: "marcus.chen@chester-field-homes.com",
    bio: "Marcus built his career advising investors and builders through new-construction launches. He reads a spec sheet the way most people read a headline, and his clients lean on him for the numbers as much as the negotiation.",
    specialties: ["New Construction", "Investment Properties", "1031 Exchanges"],
    yearsExperience: 9,
    rating: 4.8,
    reviewsCount: 63,
    languages: ["English", "Mandarin"],
    social: { linkedin: "#", twitter: "#" },
  },
  {
    id: "a3",
    slug: "renee-alvarado",
    name: "Renee Alvarado",
    title: "Agent · First-Time Buyers & Family Homes",
    photo: agentHeadshots[2],
    email: "renee.alvarado@chester-field-homes.com",
    bio: "Renee remembers exactly what it felt like to buy her first home with more excitement than experience, and she's made it her mission to guide first-time buyers through the process without the jargon or the pressure.",
    specialties: ["First-Time Buyers", "Family Homes", "School District Search"],
    yearsExperience: 7,
    rating: 5.0,
    reviewsCount: 104,
    languages: ["English", "Spanish"],
    social: { instagram: "#", linkedin: "#" },
  },
  {
    id: "a4",
    slug: "devon-whitfield",
    name: "Devon Whitfield",
    title: "Senior Agent · Commercial & Land",
    photo: agentHeadshots[3],
    email: "devon.whitfield@chester-field-homes.com",
    bio: "Devon spent six years in commercial development before moving to brokerage, and it shows in how he underwrites a deal. He works with landowners, retailers, and small developers across the region.",
    specialties: ["Commercial", "Land Acquisition", "Zoning & Development"],
    yearsExperience: 16,
    rating: 4.7,
    reviewsCount: 41,
    languages: ["English"],
    social: { linkedin: "#" },
  },
  {
    id: "a5",
    slug: "priya-nandakumar",
    name: "Priya Nandakumar",
    title: "Agent · Downtown Condos & Urban Living",
    photo: agentHeadshots[4],
    email: "priya.nandakumar@chester-field-homes.com",
    bio: "Priya lives downtown and sells downtown, from loft conversions to full-service high-rises, and knows which buildings hold their value and which HOAs to ask hard questions about.",
    specialties: ["Condos & Lofts", "Urban Living", "HOA Due Diligence"],
    yearsExperience: 6,
    rating: 4.9,
    reviewsCount: 52,
    languages: ["English", "Hindi", "Tamil"],
    social: { instagram: "#", twitter: "#" },
  },
];

export function getAgents(): Agent[] {
  return agents;
}

export function getAgentBySlug(slug: string): Agent | undefined {
  return agents.find((agent) => agent.slug === slug);
}

export function getAgentById(id: string): Agent | undefined {
  return agents.find((agent) => agent.id === id);
}

export const agentReviews: AgentReview[] = [
  { id: "r1", agentId: "a1", name: "Sophia Marlowe", quote: "Isabella found us a home on the water we didn't think we could get. She negotiated like it was her own money.", rating: 5, date: "2026-03-02" },
  { id: "r2", agentId: "a1", name: "Grant Ellison", quote: "Responsive, sharp, and never pushy. Exactly what you want in a luxury deal.", rating: 5, date: "2026-01-18" },
  { id: "r3", agentId: "a2", name: "Wen Tanaka", quote: "Marcus walked us through the pro forma line by line. First investment property and I felt fully prepared.", rating: 5, date: "2025-11-27" },
  { id: "r4", agentId: "a3", name: "Marcus Delgado", quote: "Renee made our first purchase feel manageable instead of terrifying. Could not recommend her more.", rating: 5, date: "2026-02-09" },
  { id: "r5", agentId: "a3", name: "Aisha Coleman", quote: "Patient with every single question we had, and we had a lot of them.", rating: 5, date: "2025-12-14" },
  { id: "r6", agentId: "a4", name: "Tom Baptiste", quote: "Devon understood our zoning constraints better than our own contractor did.", rating: 4, date: "2025-10-30" },
  { id: "r7", agentId: "a5", name: "Julia Restrepo", quote: "Priya knew the HOA history of three different buildings off the top of her head. Saved us from a bad purchase.", rating: 5, date: "2026-04-01" },
];

export function getReviewsForAgent(agentId: string): AgentReview[] {
  return agentReviews.filter((review) => review.agentId === agentId);
}
