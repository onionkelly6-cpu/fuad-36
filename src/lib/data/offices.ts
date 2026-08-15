export interface Office {
  id: string;
  name: string;
  address: string;
  email: string;
  phone: string;
  hours: { days: string; time: string }[];
}

export const offices: Office[] = [
  {
    id: "crosby",
    name: "Chesterfield Homes (HQ)",
    address: "14 3rd ST, Crosby, MN 56441",
    email: "info@chester-field-homes.com",
    phone: "+1 (858) 212-5148",
    hours: [
      { days: "Monday to Friday", time: "8:30 AM to 6:00 PM" },
      { days: "Saturday", time: "9:00 AM to 4:00 PM" },
      { days: "Sunday", time: "By appointment" },
    ],
  },
];
