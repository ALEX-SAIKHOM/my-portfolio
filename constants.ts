import { Education, Project, Skill, Experience, Certificate } from './types';

export const PERSONAL_INFO = {
  name: "Alexander Saikhom",
  email: "alexsaikhom13@gmail.com",
  phone: "+91 90891 85022",
  address: "Khangabok Makha Leikai Part-3, Thoubal, Manipur",
  role: "Computer Science Engineer",
  objective: "A motivated and dedicated B-Tech student of Computer Science seeking to leverage academic knowledge, hands on experience, and passion for technology to contribute effectively to a dynamic organization while continuously enhancing skills and embracing new challenges in the field of computer science."
};

export const EDUCATION: Education[] = [
  {
    id: 1,
    school: "North Eastern Regional Institute of Science and Technology (NERIST)",
    degree: "B-Tech in Computer Science & Engineering",
    period: "2021 - 2026",
    description: "Arunachal Pradesh, India"
  },
  {
    id: 2,
    school: "North Eastern Regional Institute of Science and Technology (NERIST)",
    degree: "Secondary (Agriculture Engineering)",
    period: "2019 - 2021",
    grade: "CGPA: 8.34"
  },
  {
    id: 3,
    school: "Brighter Academy Khumbong",
    degree: "Matriculation",
    period: "2018",
    grade: "Percentage: 63.3%",
    description: "Manipur, India"
  }
];

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    company: "NIT Patna",
    role: "Deep Learning Intern",
    period: "Internship",
    description: "Analyzing the outcomes of different deep learning models using different explainable AI techniques."
  }
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Amazon Home Page Clone",
    description: "A responsive frontend clone of the Amazon homepage demonstrating proficiency in HTML, CSS, and layout design skills. Features a modern navigational structure and product grids.",
    techStack: ["HTML", "CSS", "Git"],
    link: "https://github.com/ALEX-SAIKHOM/AMAZON-CLONE.git",
    image: "https://picsum.photos/seed/amazon/600/400"
  }
];

export const SKILLS: Skill[] = [
  {
    category: "Programming & Languages",
    items: ["JavaScript", "HTML", "CSS", "Java (Basics)", "Python (Basics)"]
  },
  {
    category: "Tools & Technologies",
    items: ["Git", "GitHub", "VS Code", "Microsoft Excel", "Photoshop"]
  },
  {
    category: "Core Concepts",
    items: ["Deep Learning", "IoT", "Data Structures", "OOPs"]
  }
];

export const CERTIFICATES: Certificate[] = [
  { id: 1, title: "Indian Institute of Banking and Finance (IIBF)", issuer: "IIBF" },
  { id: 2, title: "Techgyan: Java Programming", issuer: "IIT Kharagpur" },
  { id: 3, title: "Introduction to Internet of Things", issuer: "NPTEL" },
  { id: 4, title: "The Joy of Computing using Python (Elite+ Silver)", issuer: "NPTEL (IIT Ropar)" },
  { id: 5, title: "NCC A&B Certificate Holder", issuer: "NCC" }
];