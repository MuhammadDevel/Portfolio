import {
    SiPython,
    SiPostgresql,
    SiNumpy,
    SiPandas,
    SiGithub,
    SiHtml5
} from "react-icons/si";
import { FaFileExcel } from "react-icons/fa";
import { TbMathFunction } from "react-icons/tb"; // matplotlib, seaborn, plotly

export const PROFILE_DATA = {
    name: "Muhammad Devel",
    tagline: "Turning data into insights – a passionate Data Analyst focused on Python, SQL & visualization.",
    jobTitle: "Data Analyst",
    location: "Karachi, Pakistan",

    skills: [
        "Python",
        "SQL",
        "Data Analysis",
        "Data Visualization",
        "Power BI",
        "Excel",
        "Pandas & NumPy",
        "Git & GitHub",
    ],

    email: "muhammad.devel9@gmail.com",
    phone: "0331-2913985",
    whatsapp: "+92-312913985"
};

export const SKILLS = [
    {
        id: "01",
        icon: SiPython,
        title: "Python",
        comment: "Core language for data analysis, automation, and data-driven problem solving.",
    },
    {
        id: "02",
        icon: SiNumpy,
        title: "NumPy",
        comment: "Efficient numerical computing and array-based data processing.",
    },
    {
        id: "03",
        icon: SiPandas,
        title: "Pandas",
        comment: "Data cleaning, manipulation, and exploratory data analysis (EDA).",
    },
    {
        id: "04",
        icon: TbMathFunction,
        title: "Visualization (Matplotlib, Seaborn, Plotly)",
        comment: "Creating interactive and static charts to extract meaningful insights from data.",
    },
    {
        id: "05",
        icon: SiPostgresql,
        title: "PostgreSQL",
        comment: "Writing SQL queries for data extraction, filtering, and database management.",
    },
    {
        id: "06",
        icon: FaFileExcel,
        title: "Excel",
        comment: "Data cleaning, pivot tables, formulas, and quick analysis for business insights.",
    },
    {
        id: "07",
        icon: SiGithub,
        title: "Git & GitHub",
        comment: "Version control and project collaboration for data projects.",
    },
];

export const WORK_EXPERIENCE = [
    {
        id: "01",
        company: "Tech Solutions Inc.",
        position: "Senior Frontend Developer",
        duration: "2018 - Present",
        description: "Led the front-end development team in designing and implementing user interfaces for various web applications. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Impedit officiis ea a ipsum, sed amet aliquid nihil voluptatibus. Est voluptas odio animi eaque ex excepturi. Officiis quidem velit nulla? Facere! Lorem, ipsum dolor sit amet consectetur adipisicing elit. Iusto id nemo ratione a amet? Natus nesciunt ipsa nostrum illo repellendus, exercitationem est dolorem, nihil pariatur sit animi quibusdam, deserunt inventore.",
    },
    {
        id: "02",
        company: "CodeCrafters LLC",
        position: "Frontend Developer",
        duration: "2016 - 2018",
        description: "Developed responsive and interactive user interfaces for client projects using modern web technologies. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Impedit officiis ea a ipsum, sed amet aliquid nihil voluptatibus. Est voluptas odio animi eaque ex excepturi. Officiis quidem velit nulla? Facere! Lorem, ipsum dolor sit amet consectetur adipisicing elit. Iusto id nemo ratione a amet? Natus nesciunt ipsa nostrum illo repellendus, exercitationem est dolorem, nihil pariatur sit animi quibusdam, deserunt inventore.",
    },
    {
        id: "03",
        company: "Digital Innovations Co.",
        position: "UI/UX Designer",
        duration: "2014 - 2016",
        description: "Designed and developed user interfaces for web applications, focusing on usability and aesthetics. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Impedit officiis ea a ipsum, sed amet aliquid nihil voluptatibus. Est voluptas odio animi eaque ex excepturi. Officiis quidem velit nulla? Facere! Lorem, ipsum dolor sit amet consectetur adipisicing elit. Iusto id nemo ratione a amet? Natus nesciunt ipsa nostrum illo repellendus, exercitationem est dolorem, nihil pariatur sit animi quibusdam, deserunt inventore.",
    },
];

export const ABOUT_ME_DATA = {
    introduction: "Hi, I'm Muhammad, an aspiring Data Analyst passionate about turning raw data into meaningful insights and visual stories.",
    background: "I'm currently building my foundation in data analysis through hands-on practice with real datasets, focusing on Python, SQL, and data visualization tools.",
    skills: "I work with Python, Pandas, NumPy, PostgreSQL, Excel, and data visualization tools like Matplotlib, Seaborn, and Plotly to analyze and present data effectively.",
    projects: "I have built personal projects focused on data cleaning, exploratory data analysis (EDA), and visualization dashboards to strengthen my practical understanding.",
    interests: "Outside of data, I enjoy exploring patterns, improving analytical thinking, and learning how data is used in business decision-making.",
    careerGoals: "My goal is to become a skilled Data Analyst, work on real-world datasets, and grow into a professional who helps businesses make data-driven decisions.",

    stats: {
        yearsOfExperience: "Fresher",
        numberOfProjects: 0,
        certificationsEarned: 0,
    },
};

export const PROJECT_LIST = [
    {
        title: "Project One",
        description: "A brief description of your project showcasing features or tech used.",
        liveLink: "https://urban-zaika.vercel.app",
        githubLink: "https://github.com/MuhammadDevel/UrbanZaika",
        image: "/project-1.jpg",
    },
    {
        title: "Project Two",
        description: "Another project description that highlights key points.",
        liveLink: "https://fresh-marts.netlify.app",
        githubLink: "https://github.com/MuhammadDevel/Fresh-Mart",
        image: "/project-2.jpg",
    },
    {
        title: "Project Three",
        description: "Another project description that highlights key points.",
        liveLink: "https://aura-fix-ai.vercel.app",
        githubLink: "https://github.com/MuhammadDevel/AuraFix",
        image: "/project-3.jpg",
    },
    // Add more projects as needed
];