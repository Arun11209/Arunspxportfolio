// Icon values are string keys resolved against the iconMap defined in
// src/lib/iconMap.js — keeps this file framework-agnostic plain data.

export const skillGroups = [
  {
    id: "languages",
    title: "Languages",
    items: [
      { name: "Java", icon: "FaJava" },
      { name: "Python", icon: "SiPython" },
      { name: "C", icon: "SiC" },
      { name: "SQL", icon: "TbSql" },
      { name: "JavaScript", icon: "SiJavascript" },
      { name: "HTML5", icon: "FaHtml5" },
      { name: "CSS3", icon: "FaCss3Alt" },
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks & Libraries",
    items: [
      { name: "React.js", icon: "FaReact" },
      { name: "Node.js", icon: "FaNodeJs" },
      { name: "Express.js", icon: "SiExpress" },
      { name: "Tailwind CSS", icon: "SiTailwindcss" },
      { name: "TensorFlow", icon: "SiTensorflow" },
      { name: "Spring Boot", icon: "SiSpringboot" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    items: [
      { name: "MongoDB", icon: "SiMongodb" },
      { name: "MySQL", icon: "SiMysql" },
      { name: "PostgreSQL", icon: "SiPostgresql" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    items: [
      { name: "Git", icon: "FaGitAlt" },
      { name: "GitHub", icon: "FaGithub" },
      { name: "VS Code", icon: "VscVscode" },
      { name: "Jupyter Notebook", icon: "SiJupyter" },
      { name: "Google Colab", icon: "SiGooglecolab" },
      { name: "Power BI", icon: "FaChartPie" },
      { name: "Excel", icon: "FaFileExcel" },
      { name: "Docker", icon: "FaDocker" },
    ],
  },
];

// Flat marquee strip — a broader "toolbox" view for the scrolling band.
export const techMarquee = [
  "React", "Node.js", "Python", "JavaScript", "Express", "MongoDB", "SQL",
  "TensorFlow", "Git", "GitHub", "Docker", "Tailwind CSS", "Power BI",
  "PostgreSQL", "MySQL", "VS Code",
];

// Radar chart — self-rated proficiency across broad domains (0-100).
export const skillRadar = [
  { subject: "Frontend", value: 88 },
  { subject: "Backend", value: 80 },
  { subject: "Data Science / ML", value: 82 },
  { subject: "Databases", value: 78 },
  { subject: "DevOps & Tools", value: 72 },
  { subject: "Problem Solving", value: 90 },
];

export const nonTechnicalSkills = ["Problem Solving", "Critical Thinking", "Adaptability", "Communication"];
