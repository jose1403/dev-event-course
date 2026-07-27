export interface Event {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: Event[] = [
  {
    title: "React Conf 2026",
    image: "/images/event1.png",
    slug: "react-conf-2026",
    location: "San Francisco, CA",
    date: "October 15-17, 2026",
    time: "9:00 AM - 6:00 PM"
  },
  {
    title: "JS World Conference",
    image: "/images/event2.png",
    slug: "js-world-2026",
    location: "Amsterdam, Netherlands",
    date: "June 8-10, 2026",
    time: "10:00 AM - 7:00 PM"
  },
  {
    title: "Hackathon Global",
    image: "/images/event3.png",
    slug: "hackathon-global-2026",
    location: "New York, NY",
    date: "November 20-22, 2026",
    time: "8:00 AM - 11:59 PM"
  },
  {
    title: "DevOps Summit",
    image: "/images/event4.png",
    slug: "devops-summit-2026",
    location: "London, UK",
    date: "September 5-7, 2026",
    time: "9:00 AM - 5:00 PM"
  },
  {
    title: "AI & ML Conference",
    image: "/images/event5.png",
    slug: "ai-ml-conf-2026",
    location: "Seattle, WA",
    date: "December 1-3, 2026",
    time: "9:30 AM - 6:30 PM"
  },
  {
    title: "Web3 Developer Meetup",
    image: "/images/event6.png",
    slug: "web3-meetup-2026",
    location: "Berlin, Germany",
    date: "August 12-14, 2026",
    time: "10:00 AM - 8:00 PM"
  }
];
