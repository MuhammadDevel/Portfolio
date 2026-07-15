import {
    SiPython,
    SiPostgresql,
    SiNumpy,
    SiPandas,
    SiGithub,
    SiPowerbi,
    SiJupyter,
} from "react-icons/si";
import { FaFileExcel } from "react-icons/fa";
import { TbMathFunction } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";

export const PROFILE_DATA = {
    name: "Muhammad Zaidi",
    tagline: "Turning data into actionable insights through analytics, visualization, and problem-solving. Passionate about building data-driven solutions with Python, SQL, Excel, and Power BI.",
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
        comment: "Core programming language for data analysis, automation, and problem solving.",
    },
    {
        id: "02",
        icon: SiNumpy,
        title: "NumPy",
        comment: "High-performance numerical computing and efficient array operations.",
    },
    {
        id: "03",
        icon: SiPandas,
        title: "Pandas",
        comment: "Data cleaning, transformation, manipulation, and exploratory data analysis (EDA).",
    },
    {
        id: "04",
        icon: TbMathFunction,
        title: "Data Visualization",
        comment: "Creating meaningful visualizations using Matplotlib, Seaborn, and Plotly.",
    },
    {
        id: "05",
        icon: SiPostgresql,
        title: "PostgreSQL",
        comment: "Writing SQL queries for data extraction, filtering, joins, and database management.",
    },
    {
        id: "06",
        icon: FaFileExcel,
        title: "Excel",
        comment: "Data cleaning, pivot tables, formulas, charts, and business reporting.",
    },
    {
        id: "07",
        icon: SiPowerbi,
        title: "Power BI",
        comment: "Building interactive dashboards and reports for data-driven decision making.",
    },
    {
        id: "08",
        icon: SiJupyter,
        title: "Jupyter Notebook",
        comment: "Interactive environment for data exploration, analysis, and experimentation.",
    },
    {
        id: "09",
        icon: VscVscode,
        title: "VS Code",
        comment: "Primary development environment for writing, testing, and managing code.",
    },
    {
        id: "10",
        icon: SiGithub,
        title: "Git & GitHub",
        comment: "Version control, collaboration, and project management.",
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
    introduction:
        "Hi, I'm Muhammad, an Artificial Intelligence student with a strong passion for Data Analytics, Artificial Intelligence, and Machine Learning. I enjoy transforming raw data into meaningful insights that support smarter decision-making.",

    background:
        "My journey into technology began with web development, where I built a strong foundation through self-learning. As I explored different fields, I discovered my passion for AI and Data Analytics, which inspired me to pursue a Bachelor's degree in Artificial Intelligence. Since then, I have focused on developing practical analytical and problem-solving skills through university coursework, online learning, and personal projects.",

    skills:
        "I work with Python, SQL, Excel, Power BI, Pandas, NumPy, Matplotlib, Seaborn, and Plotly to clean, analyze, visualize, and communicate data effectively. I continuously expand my knowledge by building projects and exploring modern analytics techniques.",

    projects:
        "My projects focus on data cleaning, exploratory data analysis (EDA), interactive dashboards, and data visualization. Each project helps me strengthen my practical understanding of analytics while improving my ability to extract valuable insights from real-world datasets.",

    interests:
        "I'm passionate about uncovering patterns in data, solving analytical problems, and learning how businesses use data to make strategic decisions. Beyond analytics, I continue exploring Artificial Intelligence and Machine Learning to broaden my technical expertise.",

    careerGoals:
        "My goal is to build a successful career as a Data Analyst, contribute to data-driven decision-making, and continuously grow my expertise in Artificial Intelligence and Machine Learning by working on impactful real-world projects.",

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