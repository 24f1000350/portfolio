// Every personal detail on the site lives in this file. Edit here, rebuild, done.
// A value of null means "not available": the site hides it or says "Coming Soon".

export const profile = {
  name: 'Aman Kushwaha',
  firstName: 'Aman',
  lastName: 'Kushwaha',
  monogram: 'AK',
  roles: ['Developer', 'Data Science Enthusiast', 'Educator'],
  identity: ['Developer', 'Aspiring Data Scientist', 'AI & Machine Learning Enthusiast', 'Educator', 'Founder of Maa Saraswati Classes'],
  tagline: 'Building Technology. Exploring Intelligence. Shaping Minds.',
  headline: ['Turning Ideas Into Technology.', 'Turning Knowledge Into Impact.'],
  intro: 'I explore the intersection of software development, data science, artificial intelligence, and education — building meaningful digital experiences and helping others understand the world through technology and logic.',
  website: 'https://amankushwaha.me',
  phoneDisplay: '+91 8882149057',
  phoneHref: 'tel:+918882149057',
  email: null, // e.g. 'you@example.com'
  github: 'https://github.com/24f1000350',
  linkedin: 'https://www.linkedin.com/in/aman-kushwaha-43744a291',
  resumeUrl: null, // put resume.pdf in /public and set '/resume.pdf'
}

// Contact form delivery. On Netlify it works with no setting here.
// Elsewhere, paste a form endpoint (for example from Formspree).
export const contactForm = { endpoint: null }

export const about = {
  paragraphs: [
    'I am Aman Kushwaha, a developer and data science student at IIT Madras. Alongside my academic journey, I work on software development, explore artificial intelligence and machine learning, and run Maa Saraswati Classes.',
    'I enjoy building practical applications, solving problems, exploring emerging technologies, and sharing knowledge through teaching.',
  ],
}

export const pillars = [
  { id: 'technology', title: 'Technology', text: 'Developing practical software solutions.', color: '#5b8cff' },
  { id: 'intelligence', title: 'Intelligence', text: 'Exploring data science, AI and machine learning.', color: '#a98bff' },
  { id: 'education', title: 'Education', text: 'Helping students develop logical thinking and understanding.', color: '#45dbe6' },
]

export const education = {
  institute: 'Indian Institute of Technology Madras (IIT Madras)',
  program: 'BS in Data Science and Applications',
  timeline: [
    { when: '2024', title: 'Admitted', text: 'Joined the BS in Data Science and Applications program at IIT Madras.' },
    { when: 'Now', title: 'Diploma Level', text: 'My current academic level in the program.', current: true },
    { when: '2028', title: 'Expected graduation', text: 'The year I expect to complete the degree.' },
  ],
  interests: ['Programming', 'Data Science', 'Machine Learning', 'Artificial Intelligence', 'Web Development', 'Data Analytics'],
}

// `icon` names map to src/components/icons.js
export const skillGroups = [
  { id: 'programming', title: 'Programming & Development', skills: [['Python', 'Terminal'], ['JavaScript', 'Braces'], ['HTML', 'Code'], ['CSS', 'Paintbrush'], ['SQL', 'Database']] },
  { id: 'backend', title: 'Backend Development', skills: [['Flask', 'FlaskConical'], ['REST APIs', 'Webhook'], ['SQLite', 'Database'], ['Redis', 'Zap'], ['Celery', 'Timer']] },
  { id: 'frontend', title: 'Frontend Development', skills: [['React', 'Atom'], ['Vue.js', 'Component'], ['Bootstrap', 'LayoutGrid'], ['Vite', 'Rocket']] },
  { id: 'data', title: 'Data Science & AI', skills: [['Python Data Analysis', 'ChartLine'], ['Pandas', 'Table'], ['NumPy', 'Grid3x3'], ['Scikit-learn', 'FlaskRound'], ['Machine Learning', 'BrainCircuit'], ['Classification', 'Shapes'], ['Predictive Modelling', 'TrendingUp']] },
  // Add Docker or other tools here only once you have actually used them.
  { id: 'tools', title: 'Tools & Platforms', skills: [['Git', 'GitBranch'], ['GitHub', 'Github'], ['VS Code', 'SquareCode'], ['Linux', 'SquareTerminal']] },
]

// repo / demo: paste a full URL when you have one.
export const projects = [
  {
    id: 'placement', visual: 'pipeline', title: 'Placement Portal System', accent: '#5b8cff',
    summary: 'A placement management application developed using Flask, Jinja2, Bootstrap, and SQLite.',
    tech: ['Flask', 'Jinja2', 'Bootstrap', 'SQLite'],
    features: ['Admin, company, and student roles', 'Company and placement-drive approval', 'Student applications', 'Application tracking', 'Shortlisting and rejection', 'Notifications', 'Search and filtering'],
    repo: null, demo: null,
  },
  {
    id: 'ppa', visual: 'architecture', title: 'PPA – Placement Preparation Application (MAD2 Project)', accent: '#45dbe6',
    summary: 'A full-stack application built around Flask APIs and Vue.js.',
    tech: ['Flask', 'Vue.js', 'SQLite', 'Redis', 'Celery', 'Bootstrap'],
    features: ['API development', 'Authentication', 'Frontend integration', 'Background tasks', 'Application architecture'],
    featureLabel: 'Focus areas',
    repo: null, demo: null,
  },
  {
    id: 'exam', visual: 'slots', title: 'Examination Management Platform', accent: '#7f9dff',
    summary: 'A Flask-based application for organising examinations across admins, examiners and students.',
    tech: ['Flask'],
    features: ['Admin role', 'Examiner role', 'Student role', 'Examination slots', 'Examiner profiles', 'Booking management'],
    repo: null, demo: null,
  },
  {
    id: 'face', visual: 'clusters', title: 'Face Expression Classification', accent: '#a98bff',
    summary: 'A machine learning project that classifies facial-expression feature data into ten expression categories.',
    tech: ['Machine Learning', 'Logistic Regression'],
    features: ['Feature engineering', 'Classification', 'Logistic Regression', 'Model evaluation', 'Leave-people-out validation'],
    featureLabel: 'Highlights',
    repo: null, demo: null,
  },
]

export const venture = {
  role: 'Founder',
  name: 'Maa Saraswati Classes',
  location: 'Faridabad, Haryana, India',
  description: 'I run Maa Saraswati Classes, an educational initiative focused on building strong conceptual understanding and logical thinking.',
  experienceYears: 5,
  subjects: [['Mathematics', 'Classes 9–10'], ['Science', 'Classes 9–10'], ['Mathematics', 'Classes 11–12']],
  philosophy: 'Not Just Learning – We Build Logical Thinking.',
  intersection: [
    ['Education', 'Teaching for understanding, so students can reason through a problem.'],
    ['Leadership and entrepreneurship', 'Running my own educational initiative as its founder.'],
    ['Technology', 'Studying data science and building software alongside the classroom.'],
  ],
}

export const interests = [
  { name: 'Artificial Intelligence', icon: 'Sparkles', color: '#a98bff', note: 'How machines can reason, perceive and assist.', links: ['Machine Learning', 'Educational Technology'] },
  { name: 'Machine Learning', icon: 'BrainCircuit', color: '#a98bff', note: 'Models that learn patterns from data, and how to evaluate them honestly.', links: ['Artificial Intelligence', 'Data Science'] },
  { name: 'Data Science', icon: 'ChartLine', color: '#a98bff', note: 'Turning raw data into questions that can be answered.', links: ['Machine Learning', 'Problem Solving'] },
  { name: 'Full-Stack Development', icon: 'Layers', color: '#5b8cff', note: 'Connecting interfaces, APIs and databases into one working product.', links: ['Software Engineering', 'Building Useful Digital Products'] },
  { name: 'Software Engineering', icon: 'Workflow', color: '#5b8cff', note: 'Structure and architecture that keep code easy to change.', links: ['Full-Stack Development', 'Problem Solving'] },
  { name: 'Problem Solving', icon: 'Puzzle', color: '#45dbe6', note: 'Breaking a hard question into steps that can be checked.', links: ['Software Engineering', 'Data Science'] },
  { name: 'Educational Technology', icon: 'GraduationCap', color: '#45dbe6', note: 'Where software can help a student understand, not just memorise.', links: ['Artificial Intelligence', 'Building Useful Digital Products'] },
  { name: 'Building Useful Digital Products', icon: 'Package', color: '#5b8cff', note: 'Making things that solve a real need for real people.', links: ['Full-Stack Development', 'Educational Technology'] },
]

export const sections = [
  ['home', 'Home'], ['about', 'About'], ['education', 'Education'], ['skills', 'Skills'],
  ['projects', 'Projects'], ['experience', 'Experience'], ['contact', 'Contact'],
]
