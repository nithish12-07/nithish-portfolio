import profilePhoto from '../assets/profile.jpg';

/**
 * Central portfolio configuration & verified resume data for Nithish Raja S.
 * Update `linkedinUrl`, `githubUrl`, or `certifications[].image` here when assets are ready.
 */
export const PORTFOLIO_DATA = {
  personal: {
    name: 'Nithish Raja S',
    initials: 'NR',
    headline: 'Building Intelligent Solutions Through Code, AI & Innovation.',
    title: 'B.Tech Artificial Intelligence and Data Science Student | Aspiring Software Developer | AI & ML Enthusiast',
    rotatingRoles: [
      'Software Developer',
      'AI & ML Enthusiast',
      'Full-Stack Developer',
    ],
    heroIntro:
      'I am an Artificial Intelligence and Data Science student passionate about software development, machine learning, full-stack development, and robotics. I enjoy transforming innovative ideas into practical technology solutions.',
    aboutParagraph:
      'I am a B.Tech Artificial Intelligence and Data Science student at Indra Ganesan College of Engineering. I have a strong interest in software development, practical AI applications, machine learning, and emerging technologies. My experience includes developing CCTV-based intelligent systems, exploring conversational video intelligence, and working on humanoid robotics. I continuously explore new technologies and aim to develop impactful real-world solutions.',
    location: 'Tamil Nadu, India',
    email: 'sflowersnraja@gmail.com',
    phone: '+91 7449222345',
    phoneHref: 'tel:+917449222345',
    profilePhoto,
    resumeUrl: '/Nithish_Raja_S_Resume.pdf',
    resumeFileName: 'Nithish_Raja_S_Resume.pdf',
    // Social links — replace `linkedinUrl` with your exact profile URL when ready.
    linkedinLabel: 'Nithish Raja S',
    linkedinUrl: '',
    githubLabel: 'nithish12-07',
    githubUrl: 'https://github.com/nithish12-07',
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
  ],

  aboutHighlights: [
    {
      label: 'Degree',
      value: 'B.Tech AI & Data Science',
      subtext: 'Indra Ganesan College of Engineering (2025–2029)',
    },
    {
      label: 'Academic Performance',
      value: '7.86 GPA',
      subtext: 'After 3 semesters',
    },
    {
      label: 'Location',
      value: 'Tamil Nadu, India',
      subtext: 'Open to internships & collaborations',
    },
    {
      label: 'Core Focus',
      value: 'Software, AI & Robotics',
      subtext: 'Practical intelligent systems',
    },
  ],

  skillCategories: [
    {
      id: 'languages',
      title: 'Programming Languages',
      icon: 'Code2',
      accent: 'from-blue-500 to-cyan-400',
      items: ['Python', 'C', 'SQL'],
    },
    {
      id: 'ai',
      title: 'AI & Emerging Technologies',
      icon: 'BrainCircuit',
      accent: 'from-purple-500 to-indigo-500',
      items: ['Generative AI', 'Machine Learning'],
    },
    {
      id: 'development',
      title: 'Development',
      icon: 'Layers',
      accent: 'from-sky-500 to-blue-600',
      items: ['Full-Stack Development'],
    },
    {
      id: 'robotics',
      title: 'Robotics & Embedded Systems',
      icon: 'Cpu',
      accent: 'from-violet-500 to-purple-600',
      items: [
        'NVIDIA Jetson Nano',
        'ESP32',
        'PCA9685 Servo Driver',
        'IMU Sensor Integration',
      ],
    },
    {
      id: 'interests',
      title: 'Career Interests',
      icon: 'Compass',
      accent: 'from-indigo-500 to-blue-500',
      items: [
        'Software Development',
        'Artificial Intelligence',
        'Data Science',
        'Robotics',
      ],
    },
  ],

  projects: [
    {
      id: 'monkey-detection',
      title: 'Monkey Detection and Audible Alert System Using CCTV',
      shortTitle: 'CCTV Monkey Detection & Alert System',
      achievementBadge: "1st Prize – Project Expo '26",
      category: 'Computer Vision & Smart Surveillance',
      illustrationType: 'cctv-alert',
      summary:
        'A CCTV-based intelligent monitoring system that detects monkeys in live video feeds and triggers an audible alarm to discourage them from remaining in the monitored area.',
      highlights: [
        'Developed a CCTV-based system that detects monkeys in the monitored video feed.',
        'Triggers an audible alarm when a monkey is detected, intended to startle the animal and discourage it from remaining in the monitored area.',
        'Combines visual monitoring with automated sound alerts to support timely responses.',
        "Presented at Indra Ganesan College of Engineering Project Expo '26 and awarded First Prize.",
      ],
      tags: ['Python', 'Computer Vision', 'CCTV Monitoring', 'Automated Audio Alert'],
      // Leave empty until real repository/demo links are provided
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'multi-stream-video',
      title: 'Multi-Stream Video Intelligence with Conversational Query in CCTV',
      shortTitle: 'Multi-Stream Conversational Video Intelligence',
      achievementBadge: null,
      category: 'AI Video Intelligence & Generative AI',
      illustrationType: 'multi-stream',
      summary:
        'Explores multi-stream CCTV video analysis paired with conversational querying, enabling users to ask natural questions about events captured across camera feeds.',
      highlights: [
        'Focuses on analysing information from multiple CCTV video streams within a unified video-intelligence workflow.',
        'Explores conversational querying, allowing users to ask questions about information captured in CCTV footage.',
        'Aims to make CCTV video review and information retrieval more interactive and accessible.',
      ],
      tags: ['Generative AI', 'Multi-Stream CCTV', 'Conversational Query', 'Video Intelligence'],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'humanoid-aura',
      title: 'Humanoid Robot (AURA) – 12-DOF Robotic System',
      shortTitle: 'Humanoid Robot (AURA) – 12-DOF',
      achievementBadge: null,
      category: 'Humanoid Robotics & Embedded AI',
      illustrationType: 'aura-robot',
      summary:
        'A 12-degree-of-freedom humanoid robot built on a split compute architecture pairing NVIDIA Jetson Nano for vision and speech with ESP32 + PCA9685 for real-time actuation and IMU sensing.',
      highlights: [
        'Developing a 12-degree-of-freedom humanoid robot integrating machine-learning-oriented vision with speech input/output and high-level behaviour.',
        'Uses a split architecture: Jetson Nano handles vision, speech, and high-level behaviour, while ESP32 manages IMU readings and servo control through a PCA9685 driver.',
        'Integrates 12 MG995 servo joints with a camera, microphone, speaker, display, and gyroscope-based IMU.',
        'Completed standing-pose servo calibration across all 12 joints.',
      ],
      tags: ['Jetson Nano', 'ESP32', 'PCA9685', '12x MG995 Servos', 'Gyroscope IMU', 'Speech & Vision'],
      githubUrl: '',
      liveUrl: '',
    },
  ],

  education: [
    {
      period: '2025 – 2029',
      status: 'Currently Pursuing',
      degree: 'B.Tech – Artificial Intelligence and Data Science',
      institution: 'Indra Ganesan College of Engineering',
      detail: 'GPA: 7.86 after completing 3 semesters.',
    },
    {
      period: '2023 – 2025',
      status: 'Completed',
      degree: 'Higher Secondary Education (Class XII)',
      institution: 'Dhanalakshmi Srinivasan Matriculation Higher Secondary School',
      detail: 'Higher Secondary academic foundation prior to undergraduate engineering.',
    },
  ],

  certifications: [
    {
      id: 'cert-python',
      area: 'Python',
      subtitle: 'Certification Area',
      // Replace `image` with '/certificates/python-cert.jpg' when adding your certificate image
      image: '',
    },
    {
      id: 'cert-genai',
      area: 'Generative AI',
      subtitle: 'Certification Area',
      image: '',
    },
    {
      id: 'cert-fullstack',
      area: 'Full-Stack Development',
      subtitle: 'Certification Area',
      image: '',
    },
    {
      id: 'cert-marketing',
      area: 'Marketing',
      subtitle: 'Certification Area',
      image: '',
    },
  ],

  achievements: [
    {
      type: 'Achievement',
      highlight: true,
      title: "First Prize – Project Expo '26",
      organization: "Indra Ganesan College of Engineering (Engineers' Day Celebration)",
      description:
        'Awarded 1st Prize for the Monkey Detection and Audible Alert System Using CCTV.',
    },
    {
      type: 'Achievement',
      highlight: false,
      title: 'National-Level Hackathons',
      organization: 'Participant',
      description:
        'Participated in national-level hackathons, collaborating on problem-solving and rapid prototyping.',
    },
    {
      type: 'Achievement',
      highlight: false,
      title: 'Inter-College Technical Symposiums',
      organization: 'Participant',
      description:
        'Participated in technical symposiums conducted by other colleges.',
    },
  ],

  experience: [
    {
      type: 'Experience',
      title: 'Marketing Experience',
      organization: 'Whiteline Property Developers',
      description:
        'Gained hands-on marketing and communication experience with Whiteline Property Developers.',
    },
  ],
};
