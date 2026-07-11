export interface EventItem {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: EventItem[] = [
  {
    title: "Google I/O",
    image: "/images/event1.png",
    slug: "google-io-2026",
    location: "Mountain View, CA",
    date: "May 20-22, 2026",
    time: "9:00 AM",
  },
  {
    title: "React Summit",
    image: "/images/event2.png",
    slug: "react-summit-2026",
    location: "Amsterdam, Netherlands",
    date: "September 10-11, 2026",
    time: "8:30 AM",
  },
  {
    title: "AWS re:Invent",
    image: "/images/event3.png",
    slug: "aws-reinvent-2026",
    location: "Las Vegas, NV",
    date: "December 1-4, 2026",
    time: "10:00 AM",
  },
  {
    title: "Hack the North",
    image: "/images/event4.png",
    slug: "hack-the-north-2026",
    location: "Waterloo, Ontario",
    date: "September 18-20, 2026",
    time: "6:00 PM",
  },
  {
    title: "TechCrunch Disrupt",
    image: "/images/event5.png",
    slug: "techcrunch-disrupt-2026",
    location: "San Francisco, CA",
    date: "October 27-29, 2026",
    time: "9:30 AM",
  },
  {
    title: "Local Dev Meetup",
    image: "/images/event6.png",
    slug: "local-dev-meetup",
    location: "Seattle, WA",
    date: "August 14, 2026",
    time: "7:00 PM",
  },
];
