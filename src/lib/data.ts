import { ResumeData } from './types';

export const resumeData: ResumeData = {
  name: 'Naveen Mishra',
  title: 'Full Stack Developer - MERN',
  profile: 'Final-year B.Tech Computer Science student with a strong foundation in software engineering and full-stack development. Proficient in building scalable web applications using modern technologies and RESTful APIs. Solid understanding of data structures, object-oriented programming, and database systems. Actively seeking entry-level software engineering or full-stack development role.',
  contact: {
    email: 'naveenmis2004@gmail.com',
    phone: '9891838609',
    location: 'Greater Noida, Uttar Pradesh',
    linkedin: 'https://www.linkedin.com/in/naveen-mishra-202a84253/',
    github: 'https://github.com/Naveen-mishra11'
  },
  skills: [
    // Frontend
    { name: 'HTML5', level: 90, category: 'Frontend' },
    { name: 'CSS3', level: 75, category: 'Frontend' },
    { name: 'JavaScript (ES6+)', level: 70, category: 'Frontend' },
    { name: 'TypeScript', level: 70, category: 'Frontend' },
    { name: 'React.js', level: 70, category: 'Frontend' },
    { name: 'Next.js', level: 80, category: 'Frontend' },
    { name: 'Redux', level: 75, category: 'Frontend' },
    { name: 'Tailwind CSS', level: 85, category: 'Frontend' },
    { name: 'Bootstrap', level: 80, category: 'Frontend' },
    
    // Backend
    { name: 'Node.js', level: 80, category: 'Backend' },
    { name: 'Express.js', level: 75, category: 'Backend' },
    { name: 'RESTful APIs', level: 85, category: 'Backend' },
    { name: 'Authentication (JWT)', level: 80, category: 'Backend' },
    
    // Database
    { name: 'MongoDB', level: 80, category: 'Database' },
    { name: 'MySQL', level: 75, category: 'Database' },
    
    // Tools
    { name: 'Git & GitHub', level: 85, category: 'Tools' },
    { name: 'Postman', level: 80, category: 'Tools' },
    { name: 'Docker', level: 65, category: 'Tools' },
    { name: 'API Integration', level: 80, category: 'Tools' },
    
    // Languages
    { name: 'Python', level: 70, category: 'Languages' },
    { name: 'Java', level: 70, category: 'Languages' },
  ],
  projects: [
    {
      id: 'talentvue',
      title: 'TALENTVUE – Remote Interview Platform',
      description: 'Developed a full-stack remote interview platform with real-time video calling, live chat, and collaborative coding features. Built responsive user interfaces and scalable backend APIs using modern web technologies. Implemented secure authentication, real-time communication, and production-ready deployment workflows.',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'WebRTC', 'Stream'],
      liveDemo: 'https://talentvue.onrender.com/',
      github: 'https://github.com/Naveen-mishra11/TalentVue'
    },
    {
      id: 'connectlive',
      title: 'CONNECTLIVE – Real-time Collaboration',
      description: 'Developed a real-time video conferencing application with video calls, chat, and screen sharing. Implemented peer-to-peer media streaming using WebRTC. Built scalable backend logic for managing sessions and real-time communication.',
      technologies: ['React', 'Node.js', 'WebRTC', 'WebSockets', 'MongoDB'],
      liveDemo: 'https://zoom-app-upya.onrender.com/',
      github: 'https://github.com/Naveen-mishra11/ConnectLive'
    },
    {
      id: 'zerodha',
      title: 'ZERODHA – Full-stack Trading Platform',
      description: 'Built a full-stack trading platform with authentication, portfolio tracking, and transaction history. Implemented secure user authentication using JWT and bcrypt. Designed RESTful APIs and MongoDB schemas for scalable data handling.',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
      liveDemo: 'https://zerodha-qsxn.onrender.com/',
      github: 'https://github.com/Naveen-mishra11/Zerodha-Clone'
    }
  ],
  education: [
    {
      degree: 'Bachelor of Technology – Computer Science & Engineering (AI/ML)',
      institution: 'KCC Institute of Technology and Management',
      year: '2022 – 2026 (Expected)',
      details: '7.2 CGPA till now'
    }
  ],
  certificates: [
    {
      title: 'Java Web Development with AI',
      issuer: 'HCLTech',
      year: 'March 2025',
      link: '#'
    }
  ]
};