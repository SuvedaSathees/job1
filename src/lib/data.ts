export const CATEGORIES = [
  { name: "Data Analyst/Data Scientist", count: 97 },
  { name: "Software Engineer", count: 62 },
  { name: "Operations", count: 52 },
  { name: "Engineering", count: 44 },
  { name: "Finance", count: 38 },
  { name: "Software Development", count: 31 },
  { name: "Technical Support", count: 31 },
  { name: "Digital Marketing", count: 25 },
  { name: "Customer Service", count: 22 },
  { name: "Support", count: 21 },
  { name: "Customer Support", count: 20 },
  { name: "Government-jobs", count: 18 },
];

export const CITIES = [
  { name: "Bengaluru", count: 349 },
  { name: "Chennai", count: 143 },
  { name: "Pune", count: 53 },
  { name: "Hyderabad", count: 42 },
  { name: "Mumbai", count: 31 },
  { name: "Gurugram", count: 19 },
  { name: "Delhi", count: 10 },
  { name: "Kolkata", count: 4 },
  { name: "Ahmedabad", count: 2 },
];

export const COMPANIES = [
  { name: "[24]7.ai", count: 1 },
  { name: "42Gears", count: 1 },
  { name: "ABB", count: 5 },
  { name: "Accelya", count: 1 },
  { name: "Accenture", count: 23 },
  { name: "Adobe", count: 8 },
  { name: "Amazon", count: 41 },
  { name: "Cognizant", count: 19 },
  { name: "Deloitte", count: 14 },
  { name: "Euromonitor International", count: 3 },
  { name: "Flipkart", count: 12 },
  { name: "Google", count: 9 },
  { name: "Infosys", count: 22 },
  { name: "JCPenney", count: 2 },
  { name: "Microsoft", count: 11 },
  { name: "TCS", count: 31 },
  { name: "Wipro", count: 17 },
];

export const JOB_TYPES = ["Full Time", "Part Time", "Internship", "Contract", "Remote"];
export const EXPERIENCE_LEVELS = ["Fresher", "0-1 years", "1-3 years", "3-5 years", "5+ years"];

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  categories: string[];
  tags: string[];
  readTime: string;
  author: string;
  content: string[];
}

export const ARTICLES: Article[] = [
  {
    slug: "career-more-money-it-finance-or-marketing-2026",
    title: "Which Career Has More Money: IT, Finance, or Marketing in 2026?",
    excerpt: "Explore the earning potential of IT, Finance, and Marketing careers in 2026.",
    date: "February 13, 2026",
    categories: ["Finance"],
    tags: ["Finance"],
    readTime: "5 min read",
    author: "Admin",
    content: ["Full article content goes here..."]
  },
  {
    slug: "top-15-high-paying-jobs-india-freshers-2026",
    title: "Top 15 High Paying Jobs in India for Freshers in 2026",
    excerpt: "A list of the best-paying entry-level jobs in India for 2026.",
    date: "February 13, 2026",
    categories: ["Jobs"],
    tags: ["Jobs"],
    readTime: "6 min read",
    author: "Admin",
    content: ["Full article content goes here..."]
  },
  {
    slug: "transition-internship-to-fulltime-2026",
    title: "How to Transition from Internship to Full-Time Job Successfully in 2026",
    excerpt: "Tips for converting your internship into a permanent role.",
    date: "February 10, 2026",
    categories: ["Interview"],
    tags: ["Interview"],
    readTime: "4 min read",
    author: "Admin",
    content: ["Full article content goes here..."]
  },
  {
    slug: "resume-vs-cv-vs-portfolio-freshers-2026",
    title: "Resume vs CV vs Portfolio: What Freshers Should Use in 2026",
    excerpt: "Guidance on which document to choose for job applications.",
    date: "February 10, 2026",
    categories: ["Resume"],
    tags: ["Resume"],
    readTime: "5 min read",
    author: "Admin",
    content: ["Full article content goes here..."]
  },
  {
    slug: "handle-job-rejections-stay-motivated-freshers-2026",
    title: "How to Handle Job Rejections and Stay Motivated as a Fresher in 2026",
    excerpt: "Strategies to cope with rejections and keep moving forward.",
    date: "February 8, 2026",
    categories: ["Tips"],
    tags: ["Tips"],
    readTime: "4 min read",
    author: "Admin",
    content: ["Full article content goes here..."]
  }
,
  // New Job articles
  {
    slug: "introduce-yourself-interview-2026",
    title: "10 Ways You Can Introduce Yourself in an Interview",
    excerpt: "Introducing yourself in an interview is one of the most important moments in the hiring process. A strong self‑introduction creates a positive first impression,...",
    date: "June 19, 2026",
    categories: ["Jobs"],
    tags: ["Job"],
    readTime: "5 min read",
    author: "Admin",
    content: ["Full article content goes here..."]
  },
  {
    slug: "career-roadmaps-top-job-roles-2026",
    title: "Career Roadmaps for Top Job Roles in 2026: Skills, Salary & Growth Path",
    excerpt: "Introduction: Why Career Planning Matters More Than Ever In 2026, choosing a career is no longer about following traditional paths. Rapid technological changes...",
    date: "June 19, 2026",
    categories: ["Jobs"],
    tags: ["Job"],
    readTime: "6 min read",
    author: "Admin",
    content: ["Full article content goes here..."]
  },
  {
    slug: "common-job-search-mistakes-2026",
    title: "Common Job Search Mistakes in 2026 and How to Avoid Them",
    excerpt: "Introduction: Why Job Search Mistakes Matter More Than Ever in 2026 The job market in 2026 is highly competitive, fast‑moving, and driven by technology...",
    date: "June 19, 2026",
    categories: ["Jobs"],
    tags: ["Job"],
    readTime: "5 min read",
    author: "Admin",
    content: ["Full article content goes here..."]
  },
  {
    slug: "smart-job-search-strategies-freshers-2026",
    title: "Smart Job Search Strategies for Freshers in 2026: Where and How to Apply",
    excerpt: "Introduction: Why Job Searching in 2026 Is Different for Freshers The job search landscape in 2026 is far more structured, competitive, and technology‑driven...",
    date: "June 19, 2026",
    categories: ["Jobs"],
    tags: ["Job"],
    readTime: "5 min read",
    author: "Admin",
    content: ["Full article content goes here..."]
  },
  {
    slug: "build-strong-personal-brand-job-seeker-2026",
    title: "How to Build a Strong Personal Brand as a Job Seeker in 2026",
    excerpt: "Introduction In 2026, the hiring process has become more digital, competitive, and skill‑focused than ever before. Recruiters no longer evaluate candidates onl...",
    date: "June 19, 2026",
    categories: ["Jobs"],
    tags: ["Job"],
    readTime: "5 min read",
    author: "Admin",
    content: ["Full article content goes here..."]
  },
  {
    slug: "best-online-platforms-entry-level-jobs-2026",
    title: "Best Online Platforms to Find Entry-Level Jobs and Internships in 2026",
    excerpt: "Introduction Finding an entry‑level job or internship can be challenging for freshers, especially in a highly competitive market. In 2026, success depends not ...",
    date: "June 19, 2026",
    categories: ["Jobs"],
    tags: ["Job"],
    readTime: "5 min read",
    author: "Admin",
    content: ["Full article content goes here..."]
  }
];

export const FAQS = [
  {
    q: "What is My Job Campus?",
    a: "My Job Campus is a platform that provides real-time job updates, career advice, educational news, and current affairs to help job seekers stay informed and get hired faster.",
  },
  {
    q: "Is My Job Campus free to use?",
    a: "Yes! My Job Campus is completely free for job seekers. You can browse job listings, access career resources, and stay updated without any charges.",
  },
  {
    q: "How do I apply for a job on My Job Campus?",
    a: "Simply browse job listings, click on the one you’re interested in, and follow the application instructions provided. Some jobs allow direct applications, while others redirect you to the employer’s website.",
  },
  {
    q: "Are the job listings verified?",
    a: "Yes, we ensure that all job listings come from trusted employers. We verify job postings to minimise scams and provide only genuine opportunities.",
  },
  {
    q: "How often are new jobs posted?",
    a: "New job listings are added daily. Stay updated by bookmarking our site and subscribing to job alerts.",
  },
  {
    q: "Can I upload my resume on My Job Campus?",
    a: "Currently, we don’t store resumes, but we guide you on how to create an effective resume and apply directly to employers.",
  },
  {
    q: "Does My Job Campus guarantee job placement?",
    a: "While we provide verified job listings and career resources, we do not guarantee placements. However, our platform increases your chances of landing a job with expert guidance and the latest job openings.",
  },
  {
    q: "Do you offer career advice and interview tips?",
    a: "Yes! We provide career growth tips, resume hacks, interview preparation strategies, and industry insights to help you succeed.",
  },
  {
    q: "How can I stay updated with job opportunities?",
    a: "Follow us on social media, subscribe to our job alerts, be part of our Telegram groups, and check our website daily for the latest job postings and updates.",
  },
  {
    q: "How do I contact My Job Campus for support?",
    a: "You can reach us through our contact page or email us at support@myjobcampus.com. We’re happy to assist you with any queries.",
  },
];
