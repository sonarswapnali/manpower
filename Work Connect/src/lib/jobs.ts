export type Job = {
  id: string;
  titleKey: string;
  locationKey: string;
  categoryKey: string;
  salary: string;
};

export const jobs: Job[] = [
  {
    id: "1",
    titleKey: "job.title.helper",
    locationKey: "loc.pune",
    categoryKey: "cat.factory",
    salary: "₹15,000 – ₹18,000",
  },
  {
    id: "2",
    titleKey: "job.title.electrician",
    locationKey: "loc.mumbai",
    categoryKey: "cat.skilled",
    salary: "₹22,000 – ₹28,000",
  },
  {
    id: "3",
    titleKey: "job.title.security",
    locationKey: "loc.pune",
    categoryKey: "cat.security",
    salary: "₹14,000 – ₹17,000",
  },
  {
    id: "4",
    titleKey: "job.title.housekeeping",
    locationKey: "loc.nashik",
    categoryKey: "cat.housekeeping",
    salary: "₹12,000 – ₹15,000",
  },
  {
    id: "5",
    titleKey: "job.title.driver",
    locationKey: "loc.mumbai",
    categoryKey: "cat.driver",
    salary: "₹18,000 – ₹22,000",
  },
  {
    id: "6",
    titleKey: "job.title.welder",
    locationKey: "loc.aurangabad",
    categoryKey: "cat.skilled",
    salary: "₹20,000 – ₹26,000",
  },
  {
    id: "7",
    titleKey: "job.title.packer",
    locationKey: "loc.pune",
    categoryKey: "cat.factory",
    salary: "₹13,000 – ₹16,000",
  },
  {
    id: "8",
    titleKey: "job.title.loader",
    locationKey: "loc.nashik",
    categoryKey: "cat.factory",
    salary: "₹14,000 – ₹17,000",
  },
];
