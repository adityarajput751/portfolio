import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  sphinx,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services: TService[] = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Content Creator",
    icon: creator,
  },
];

const technologies: TTechnology[] = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "React Native",
    icon: reactjs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  // {
  //   name: "docker",
  //   icon: docker,
  // },
];

const experiences: TExperience[] = [
  {
    title: "Market Research Analyst",
    companyName: "Mordor Intelligence",
    icon: starbucks,
    iconBg: "#383E56",
    date: "June 2022 - November 2022",
    points: [
      "Gathering consumer, competitor, and marketplace data, I consolidate insights into actionable items, reports, and presentations. By aligning with business objectives, I design surveys to unveil prospective customers' preferences.",
      "This approach ensures informed decision-making and strategic planning, empowering businesses to adapt effectively in dynamic markets.",
    ],
  },
  {
    title: "Associate Software Engineer",
    companyName: "Kiwitech",
    icon: tesla,
    iconBg: "#E6DEDD",
    date: "November 2022 - August 2023",
    points: [
      "Developing and maintaining mobile applications and web applications using React Native, React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "React Native Developer",
    companyName: "Primafelicitas",
    icon: shopify,
    iconBg: "#383E56",
    date: "September 2023 - Present",
    points: [
      "Developing and maintaining mobile applications using React Native and other related technologies.",
      "Deploy IOS and Android applications on google play store and App store.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "React Native Developer",
    companyName: "Sphinx Worldbiz",
    icon: sphinx,
    iconBg: "#E6DEDD",
    date: "Dec 2024 - Present",
    points: [
      "Working on HRMS mobile app and using geo tracking application of employees. Used Background location functionality.",
      "Working on a Job Portal application using Formik and Redux, where data is stored locally when the device is offline, and all pending API operations are automatically performed once the network is available.",
      "Worked on a sample delivery application of a refinery. In this app drivers get a notification to collect samples from the unit and deliver samples to the lab.",
      "Worked on an application in which users can manifest the dream and get the AI generated steps to complete that dream. Added chat functionality for users to communicate with AI about what users want to do or achieve in their life.",
    ],
  },
];

const testimonials: TTestimonial[] = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects: TProject[] = [
  {
    name: "Health Application",
    description:"This Health Application is a dynamic health tracking platform for both corporate and individual users. Designed AI algorithms to analyze daily activities and routines, providing customized workout and diet recommendations. Integrated competitive features such as leaderboards, competitions, and wellness programs to engage and motivate users.",
    tags: [
      {
        name: "React Native",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "Node JS",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    sourceCodeLink: "",
  },
  {
    name: "AI Storytelling App",
    description:"This is an AI-based storytelling and story creation application. Within this app, I focused on various key features including voice cloning, avatar creation, story casting, and story creation functionalities.",
    tags: [
      {
        name: "React Native",
        color: "blue-text-gradient",
      },
      {
        name: "Node JS",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    sourceCodeLink: "",
  },
  {
    name: "Crypto Wallet",
    description:"Crypto Wallet, a comprehensive cryptocurrency wallet app akin to Binance, enabling secure transactions for a global user base. Engineered features for depositing and withdrawing various cryptocurrencies, enhancing user financial management.",
        tags: [
      {
        name: "React Native",
        color: "blue-text-gradient",
      },
      {
        name: "node js",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    sourceCodeLink: "",
  },
];

export { services, technologies, experiences, testimonials, projects };
