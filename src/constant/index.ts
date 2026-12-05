import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  reactjs,
  nodejs,
  mongodb,
  git,
  daily_song,
  cg,
  fastapi,
  snake,
  ut,
  ttsh,
  genibuilder,
  cpp,
  java,
  nextjs,
  python,
  docker,
  x_coach,
  aicup_2025,
  daily_joke,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Experience",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Computer Vision",
    icon: web,
  },
  {
    title: "AI Agents & LLMs",
    icon: mobile,
  },
  {
    title: "Full-Stack Web",
    icon: backend,
  },
  {
    title: "Competitive Programming",
    icon: creator,
  },
];

const technologies = [
  {
    name: "Python",
    icon: python,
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
    name: "Java",
    icon: java,
  },
  {
    name: "CPP",
    icon: cpp,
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
    name: "FastAPI",
    icon: fastapi,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "NextJS",
    icon: nextjs,
  },
  {
    name: "Docker",
    icon: docker,
  },
];

const experiences = [
  // {
  //   title: "React.js Developer",
  //   company_name: "Starbucks",
  //   icon: starbucks,
  //   iconBg: "#383E56",
  //   date: "March 2020 - April 2021",
  //   points: [
  //     "Developing and maintaining web applications using React.js and other related technologies.",
  //     "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
  //     "Implementing responsive design and ensuring cross-browser compatibility.",
  //     "Participating in code reviews and providing constructive feedback to other developers.",
  //   ],
  // },
  // {
  //   title: "React Native Developer",
  //   company_name: "Tesla",
  //   icon: tesla,
  //   iconBg: "#E6DEDD",
  //   date: "Jan 2021 - Feb 2022",
  //   points: [
  //     "Developing and maintaining web applications using React.js and other related technologies.",
  //     "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
  //     "Implementing responsive design and ensuring cross-browser compatibility.",
  //     "Participating in code reviews and providing constructive feedback to other developers.",
  //   ],
  // },
  // {
  //   title: "Web Developer",
  //   company_name: "Shopify",
  //   icon: shopify,
  //   iconBg: "#383E56",
  //   date: "Jan 2022 - Jan 2023",
  //   points: [
  //     "Developing and maintaining web applications using React.js and other related technologies.",
  //     "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
  //     "Implementing responsive design and ensuring cross-browser compatibility.",
  //     "Participating in code reviews and providing constructive feedback to other developers.",
  //   ],
  // },
  {
    title: "AI Agent Engineer Intern",
    company_name: "Genibuilder",
    icon: genibuilder,
    iconBg: "#ffffff",
    date: "Jun 2026 - Present",
    points: [
      "Develop a multi-tenant SaaS for clinics, built around an AI customer-service agent.",
      "Full-stack development (React, FastAPI, PostgreSQL): payments and e-invoicing, an internal admin console and cloud deployment.",
      "Test the AI agent with multi-turn conversation simulations and measure inference latency across serving setups.",
    ],
  },
  {
    title: "B.S. in Computer Science",
    company_name: "University of Taipei",
    icon: ut,
    iconBg: "#ffffff",
    date: "Sep 2023 - Jun 2027 (Expected)",
    points: [
      "Average 93.87/100, ranked 1st of 47.",
      "Leading a 6-person team building the department's classroom booking system; previously built the department's SSO login frontend.",
      "Java Programming teaching assistant.",
      "ICPC Asia Taichung Regional bronze; CPE 6/7 problems solved, rank 13 of 2,738 (top 0.5%).",
    ],
  },
  {
    title: "High School",
    company_name: "Taipei Municipal Datong High School",
    icon: ttsh,
    iconBg: "#ffffff",
    date: "Sep 2020 - Jun 2023",
    points: [
      "Director of the school's baseball club, responsible for organizing and leading club activities.",
      "Got a good grade in the C++ programming language.",
    ],
  },
];

const projects = [
  {
    name: "X-Coach",
    description:
      "AI exercise form analysis web app. Detects form errors in 16 movements from MediaPipe pose and marks them on the video timeline, with GraphRAG-grounded LLM advice.",
    tags: [
      {
        name: "MediaPipe",
        color: "blue-text-gradient",
      },
      {
        name: "FastAPI",
        color: "green-text-gradient",
      },
      {
        name: "GraphRAG",
        color: "pink-text-gradient",
      },
    ],
    image: x_coach,
    source_code_link: "https://github.com/lucas6028/x-coach",
  },
  {
    name: "Aortic Valve Detection",
    description:
      "AI CUP 2025 Fall, 3rd place. Detected aortic valves in CT slices with YOLOv8, adding back the valve-free slices the baseline ignored.",
    tags: [
      {
        name: "YOLOv8",
        color: "blue-text-gradient",
      },
      {
        name: "PyTorch",
        color: "green-text-gradient",
      },
      {
        name: "ComputerVision",
        color: "pink-text-gradient",
      },
    ],
    image: aicup_2025,
    source_code_link:
      "https://github.com/lucas6028/AI_CUP_2025_Aortic_Valve_Detection",
  },
  {
    name: "Daily Song",
    description:
      "Display top tracks, recommend tracks, and daily challenge. Listen to music we recommend to you.",
    tags: [
      {
        name: "TypeScript",
        color: "blue-text-gradient",
      },
      {
        name: "SpotifyAPI",
        color: "green-text-gradient",
      },
      {
        name: "NextJS",
        color: "pink-text-gradient",
      },
    ],
    image: daily_song,
    source_code_link: "https://github.com/lucas6028/daily-song",
  },
  {
    name: "Daily Joke",
    description:
      "Web app that serves a joke a day: browse by category, pull a random one and rate them. Built with Next.js and Supabase, with web push notifications.",
    tags: [
      {
        name: "NextJS",
        color: "blue-text-gradient",
      },
      {
        name: "Supabase",
        color: "green-text-gradient",
      },
      {
        name: "Redis",
        color: "pink-text-gradient",
      },
    ],
    image: daily_joke,
    source_code_link: "https://github.com/lucas6028/daily-joke",
  },
  {
    name: "Snake Game",
    description:
      "This is a classic Snake game implemented in Java using Swing for the graphical user interface. The game supports both single-player and two-player modes.",
    tags: [
      {
        name: "Java",
        color: "blue-text-gradient",
      },
      {
        name: "JFrame",
        color: "green-text-gradient",
      },
      {
        name: "Graphic2D",
        color: "pink-text-gradient",
      },
    ],
    image: snake,
    source_code_link: "https://github.com/lucas6028/snake-game",
  },
  {
    name: "Computer Graphics",
    description:
      "The project is a C++ program that uses OpenGL and the GLUI library to create a graphical user interface for rendering and manipulating 3D objects.",
    tags: [
      {
        name: "C++",
        color: "blue-text-gradient",
      },
      {
        name: "OpenGL",
        color: "green-text-gradient",
      },
      {
        name: "GLUT",
        color: "pink-text-gradient",
      },
    ],
    image: cg,
    source_code_link: "https://github.com/lucas6028/computer-graphics",
  },
];

export { services, technologies, experiences, projects };
