// Personal Information
const personalInfo = {
    name: "Kashimpatel Biradar",
    role: "Full Stack Web Developer",
    email: "kashimwebdeveloper@gmail.com",
    phone: "9380013128",
    resumeLink: "https://drive.google.com/file/d/1vsXCUDfClWpfrcmn0WtqIO9XtuGhnRkd/view?usp=sharing",
    description: "I am a passionate and results-driven Full Stack Java Developer with strong expertise in building scalable web applications and enterprise-level solutions. With hands-on experience in Java, Spring Boot, Hibernate, REST APIs, and front-end technologies like HTML, CSS, JavaScript, and React, I enjoy creating efficient and user-friendly solutions. I am always eager to learn new technologies and contribute to innovative projects."
};

// Typing Animation Text
const typingTexts = [
    "Full Stack Web Developer",
    "Java Developer",
    "Frontend Developer",
    "Backend Developer",
    "Problem Solver"
];

// Projects Data
const projects = [
    {
        title: "AI Portfolio",
        description: "A modern and responsive portfolio website showcasing my achievements, skills, and projects. Built with clean code architecture and modern design principles.",
        technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
        image: "images/portfolio-project.jpg", // Add your project image
        liveLink: "#",
        githubLink: "#",
        featured: true
    },
    {
        title: "Mini Projects Collection",
        description: "A collection of mini projects hosted on Netlify, showcasing various web development skills and experiments.",
        technologies: ["HTML", "CSS", "JavaScript", "Netlify"],
        image: "images/netlify-projects.jpg", // Add your project image
        liveLink: "https://app.netlify.com/teams/kashimwebdeveloper/projects",
        githubLink: "#",
        featured: true
    },
    {
        title: "GitHub Repositories",
        description: "Collection of all my open-source projects and code repositories on GitHub. Explore my work in web development, Java applications, and more.",
        technologies: ["Java", "JavaScript", "React", "Spring Boot"],
        image: "images/github-repos.jpg", // Add your project image
        liveLink: "https://github.com/afrozOp?tab=repositories",
        githubLink: "https://github.com/afrozOp?tab=repositories",
        featured: true
    }
    // Add more projects here as needed
];

// Experience and Education Data
const experience = [
    {
        type: "education",
        title: "B.E. Electrical and Electronics",
        organization: "Secab Institute of Engineering and Technology, VTU",
        duration: "Dec 2021 – Jun 2025",
        description: "Currently pursuing Bachelor's degree in Electrical and Electronics Engineering with a focus on technical problem-solving and innovation.",
        percentage: "75.55%",
        location: "Karnataka, India"
    },
    {
        type: "education",
        title: "PU - PCMB",
        organization: "St. Joseph's PU College, Vijayapura",
        duration: "Jun 2019 – Jul 2021",
        description: "Completed Pre-University education in Physics, Chemistry, Mathematics, and Biology stream with excellent academic performance.",
        percentage: "81.83%",
        location: "Vijayapura, Karnataka"
    },
    {
        type: "education",
        title: "Class X",
        organization: "St. Joseph's English Medium High School",
        duration: "Jun 2018 – Apr 2019",
        description: "Completed secondary education with strong foundation in core subjects and extracurricular activities.",
        percentage: "78.72%",
        location: "Karnataka, India"
    }
];

// Skills Data with Icons
const skills = [
    {
        category: "Frontend Technologies",
        items: [
            { name: "HTML5", icon: "fab fa-html5", color: "#e34f26" },
            { name: "CSS3", icon: "fab fa-css3-alt", color: "#1572b6" },
            { name: "JavaScript", icon: "fab fa-js-square", color: "#f7df1e" },
            { name: "React", icon: "fab fa-react", color: "#61dafb" }
        ]
    },
    {
        category: "Backend Technologies",
        items: [
            { name: "Java", icon: "fab fa-java", color: "#007396" },
            { name: "Core Java", icon: "fas fa-code", color: "#007396" },
            { name: "J2EE", icon: "fas fa-server", color: "#007396" },
            { name: "JDBC", icon: "fas fa-database", color: "#336791" },
            { name: "OOPs", icon: "fas fa-object-group", color: "#007396" },
            { name: "Strings", icon: "fas fa-text-width", color: "#007396" }
        ]
    },
    {
        category: "Database Technologies",
        items: [
            { name: "MySQL", icon: "fas fa-database", color: "#4479a1" }
        ]
    },
    {
        category: "Tools & Others",
        items: [
            { name: "Git", icon: "fab fa-git-alt", color: "#f05032" },
            { name: "GitHub", icon: "fab fa-github", color: "#181717" },
            { name: "VS Code", icon: "fas fa-code", color: "#007acc" },
            { name: "Spring Boot", icon: "fas fa-leaf", color: "#6db33f" }
        ]
    }
];

// Contact Information
const contactInfo = [
    {
        type: "email",
        label: "Email",
        value: "kashimwebdeveloper@gmail.com",
        icon: "fas fa-envelope",
        link: "mailto:kashimwebdeveloper@gmail.com"
    },
    {
        type: "phone",
        label: "Phone",
        value: "+91 9380013128",
        icon: "fas fa-phone",
        link: "tel:+919380013128"
    },
    {
        type: "linkedin",
        label: "LinkedIn",
        value: "Kashimpatel Biradar",
        icon: "fab fa-linkedin",
        link: "https://www.linkedin.com/in/kashimpatel-biradar-19b88a37b/"
    },
    {
        type: "github",
        label: "GitHub",
        value: "afrozOp",
        icon: "fab fa-github",
        link: "https://github.com/afrozOp"
    }
];

// Code Animation Content
const codeAnimationLines = [
    "const developer = {",
    "  name: 'Kashimpatel Biradar',",
    "  role: 'Full Stack Developer',",
    "  skills: ['Java', 'JavaScript', 'React'],",
    "  passion: 'Building amazing web apps',",
    "  currentFocus: 'Learning new technologies',",
    "  goal: 'Creating innovative solutions'",
    "};"
];

// Navigation Links
const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" }
];

// Social Media Links
const socialLinks = [
    {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/kashimpatel-biradar-19b88a37b/",
        icon: "fab fa-linkedin"
    },
    {
        name: "GitHub",
        url: "https://github.com/afrozOp",
        icon: "fab fa-github"
    },
    {
        name: "Email",
        url: "mailto:kashimwebdeveloper@gmail.com",
        icon: "fas fa-envelope"
    }
];

// Animation Settings
const animationSettings = {
    typingSpeed: 100,
    deletingSpeed: 50,
    delayBetweenTexts: 2000,
    codeAnimationSpeed: 100
};

// Export all constants (for ES6 modules, if needed)
// export { personalInfo, typingTexts, projects, experience, skills, contactInfo, codeAnimationLines, navLinks, socialLinks, animationSettings };
