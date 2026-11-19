export interface Office {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: { days: string; time: string }[];
}

export const offices: Office[] = [
  {
    id: "long-beach",
    name: "Home Heaven (HQ)",
    address: "Long Beach, CA 90807",
    phone: "+1 (870) 360-1034",
    hours: [
      { days: "Monday to Friday", time: "8:30 AM to 6:00 PM" },
      { days: "Saturday", time: "9:00 AM to 4:00 PM" },
      { days: "Sunday", time: "By appointment" },
    ],
  },
];
