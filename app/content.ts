// All copy and links live here.
export const site = {
  name: "Vivian Komuhendo",
  description: "Transforming ideas into scalable products and digital experiences that deliver results.",
  email: "viviankomuhendo@gmail.com",
  linkedin: "https://www.linkedin.com/in/vivian-komuhendo-391517374/",
};

export const nav = [
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Selected works", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const services = [
  { title: "AI agents", text: "Agentic software for businesses" },
  { title: "Mobile applications", text: "Android and iPhone" },
  { title: "Websites", text: "Bespoke software" },
  { title: "Video editing", text: "Content creation" },
];

export const strengths = [
  { title: "User-centered design", text: "Intuitive interfaces crafted for real user needs." },
  { title: "Agentic software", text: "Autonomous AI workflows built for modern businesses." },
  { title: "Responsive & modern UI", text: "Fast, adaptable layouts across desktop and mobile." },
  { title: "Mobile apps", text: "Native-feel Android and iOS applications built to scale." },
];

export const experience = [
  {
    logo: "/logos/tubayo.svg", name: "Tubayo", width: 274,
    title: "Client & Travel Marketplace", role: "Partner / Platform",
    text: "Scalable marketplace infrastructure & booking experiences.",
  },
  {
    logo: "/logos/tai.svg", name: "TAI", width: 211,
    title: "AI Engineer · Tubayo AI", role: "AI Engineering",
    text: "Autonomous AI agent workflows and intelligent system integration.",
  },
  {
    logo: "/logos/yaka.svg", name: "Yaka Property Care Collectives", width: 232,
    title: "Property & Living Platform", role: "Product design & build",
    text: "Digital operations & property care workflow platform.",
  },
];

export const about = {
  lead: "I am passionate about creating scalable, visually compelling systems that deliver value without the pain of complex interfaces, steep learning curves, or bloated setups.",
  paragraphs: [
    "Backed by hands-on experience building Agentic AI products and services, I have a keen eye for spotting repetitive tasks and outdated business processes—and turning them into seamless, automated workflows.",
    "Beyond AI, I design and build custom websites and mobile applications, and run a video editing studio focused on brand storytelling—combining technical precision with visual narrative to help businesses operate smarter and stand out.",
  ],
  pillars: [
    { title: "Agentic workflows", text: "Eliminating repetitive bottlenecks with intelligent automation." },
    { title: "Bespoke software", text: "Clean, scalable websites and mobile apps built without bloat." },
    { title: "Brand storytelling", text: "High-impact video editing that turns technical value into clear narrative." },
  ],
};

export const works = [
  { kind: "AI engineering", title: "TAI (Tubayo AI)", image: "/work/tai.webp", href: "https://www.taiagents.com/", text: "Autonomous AI agent workflows and intelligent automation built for hospitality and operations." },
  { kind: "Marketplace platform", title: "Tubayo", image: "/work/tubayo.webp", href: "https://www.tubayo.com/", text: "Scalable travel marketplace architecture and seamless booking user experiences." },
  { kind: "Web & operations", title: "Yaka Property Care", image: "/work/yaka.webp", href: "https://yakapropertycare.com/", text: "Bespoke digital operations and fine-living property care platform." },
  { kind: "Video editing studio", title: "Watchmen Schools: 2026 in review", image: "/work/watchmen-schools.webp", video: "/work/watchmen-schools.mp4", text: "High-impact brand narratives and visual content edited to make businesses stand out." },
];
