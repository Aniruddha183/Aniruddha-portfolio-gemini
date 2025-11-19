import { Experience, Project, Education, SkillCategory } from './types';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  Terminal, 
  Database, 
  Cloud, 
  Code, 
  Server, 
  Layout 
} from 'lucide-react';

export const PERSONAL_INFO = {
  name: "Aniruddha Teke",
  title: "Full Stack Web Developer",
  email: "aniruddhateke@gmail.com",
  phone: "9356778533",
  bio: "Passionate Full Stack Developer specializing in building scalable web applications using the MERN stack, Next.js, and Cloud technologies. Experienced in DevOps operations and cross-functional collaboration.",
  social: {
    linkedin: "#", // Placeholder as actual URL wasn't fully in OCR, assuming standard
    github: "#"
  }
};

export const EXPERIENCES: Experience[] = [
  {
    id: 1,
    role: "Full Stack Web Developer",
    company: "FitnEarn",
    location: "Remote",
    period: "Feb 2024 – Present",
    description: [
      "Developed web applications using ReactJS and NextJS, while managing DevOps operations.",
      "Leveraged various cloud technologies, including AWS and GCP, to store and manage data from the website.",
      "Collaborated with cross-functional teams, including UI/UX and App Development, to ensure a seamless user experience for the product."
    ]
  },
  {
    id: 2,
    role: "Front End Developer",
    company: "TechDarshak",
    location: "Pune, India",
    period: "Sep 2023 – Dec 2023",
    description: [
      "Utilized Node.js frameworks such as Fastify to create and build APIs.",
      "Gained hands-on experience with the React Native framework.",
      "Integrated APIs into the website using Axios and ReactJS."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Online Classes & Live Session Management",
    tech: ["Next.js", "AWS", "React", "DigitalOcean", "VPS", "MongoDB"],
    description: [
      "Developed a comprehensive full-stack web application utilizing Next.js and React for the frontend.",
      "Implemented AWS S3 for storing class images and videos.",
      "Integrated MongoDB for managing session and user data.",
      "Created an Admin Panel to facilitate user, session, content, and class management."
    ]
  },
  {
    id: 2,
    title: "Fitness and Well-being Website",
    tech: ["Next.js", "AWS", "GCP", "MongoDB", "TypeScript", "EC2", "Jenkins"],
    description: [
      "Developed a full-stack fitness website successfully launched with a user base in the hundreds.",
      "Implemented CI/CD pipelines using Jenkins and GitHub webhooks.",
      "Deployed frontend to EC2 and backend APIs to AWS Lambda for scalable serverless architecture."
    ]
  },
  {
    id: 3,
    title: "React Restaurant Website",
    tech: ["React.js", "CSS", "Netlify"],
    description: [
      "Made the website from scratch using ReactJS.",
      "Used Hooks, States, and component features of ReactJS."
    ]
  },
  {
    id: 4,
    title: "Chrome Extension",
    tech: ["HTML", "CSS", "JavaScript"],
    description: [
      "An extension which shows you random text jokes on click.",
      "Deployed the extension to the Chrome Web Store."
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    id: 1,
    institution: "VIIT College",
    degree: "B.Tech Electronics and Telecommunication",
    location: "Pune, Maharashtra",
    period: "June 2020 – June 2024"
  },
  {
    id: 2,
    institution: "Shraddha Institute of Career Development",
    degree: "XII HSC Board",
    location: "Ichalkaranji, Kolhapur",
    period: "Feb 2018 – Feb 2020"
  },
  {
    id: 3,
    institution: "Vyankatrao High School",
    degree: "X SSC Board",
    location: "Ichalkaranji, Kolhapur",
    period: "March 2016 – March 2018"
  }
];

export const SKILLS: SkillCategory[] = [
  {
    name: "Languages",
    skills: ["JavaScript", "C/C++", "SQL", "HTML/CSS", "Node.js"]
  },
  {
    name: "Frameworks",
    skills: ["React", "Next.js", "React Native", "TailwindCSS"]
  },
  {
    name: "Databases",
    skills: ["MongoDB", "MySQL", "Oracle", "Firebase"]
  },
  {
    name: "DevOps & Cloud",
    skills: ["AWS", "GCP", "Docker", "Jenkins", "Git", "GitHub"]
  }
];

export const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];