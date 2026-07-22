/**
 * All landing-page copy lives here so sections stay purely presentational
 * and content can later move to a CMS without touching components.
 */

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Stats", href: "#stats" },
  { label: "Clients", href: "#clients" },
  { label: "Accredian Edge", href: "#edge" },
  { label: "CAT", href: "#cat" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQs", href: "#faqs" },
  { label: "Testimonials", href: "#testimonials" },
];

export const HERO = {
  titleLines: [
    [
      { text: "Next-Gen ", highlight: false },
      { text: "Expertise", highlight: true },
    ],
    [
      { text: "For Your ", highlight: false },
      { text: "Enterprise", highlight: true },
    ],
  ],
  subtitle: "Cultivate high-performance teams through expert learning.",
  checks: ["Tailored Solutions", "Industry Insights", "Expert Guidance"],
  image:
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
};

export const PARTNERS = [
  "Reliance",
  "HCL",
  "IBM",
  "CRIF",
  "ADP",
  "Bayer",
  "Genpact",
  "Wipro",
];

export const EDGE_ITEMS = [
  {
    title: "Tailored Solutions",
    description: "Programs customized to your organization's goals and challenges.",
    icon: "Puzzle",
  },
  {
    title: "Expert Guidance",
    description: "Learn from industry leaders with real-world success.",
    icon: "UserCheck",
  },
  {
    title: "Innovative Framework",
    description: "Proprietary methods for impactful, application-driven results.",
    icon: "Lightbulb",
  },
  {
    title: "Advanced Technology",
    description: "State-of-the-art LMS for seamless learning experiences.",
    icon: "MonitorSmartphone",
  },
  {
    title: "Diverse Offerings",
    description: "Courses across industries, skill levels, and emerging fields.",
    icon: "LayoutGrid",
  },
  {
    title: "Proven Impact",
    description: "Trusted by leading organizations for measurable ROI.",
    icon: "TrendingUp",
  },
  {
    title: "Flexible Delivery",
    description: "Online and offline options tailored to your needs.",
    icon: "CalendarClock",
  },
];

export const DOMAINS = [
  {
    title: "Product & Innovation Hub",
    description: "Driving creativity, product excellence, and innovation strategies.",
    icon: "Rocket",
  },
  {
    title: "Gen-AI Mastery",
    description:
      "Comprehensive training on harnessing Generative AI for business transformation.",
    icon: "Sparkles",
  },
  {
    title: "Leadership Elevation",
    description: "Programs designed to build strong, visionary, and impactful leaders.",
    icon: "Users",
  },
  {
    title: "Tech & Data Insights",
    description:
      "Training in cutting-edge technologies, data analytics, and digital tools.",
    icon: "BarChart3",
  },
  {
    title: "Operations Excellence",
    description:
      "Enhancing efficiency, process optimization, and operational leadership.",
    icon: "Settings",
  },
  {
    title: "Digital Enterprise",
    description:
      "Empowering professionals in a fast-paced digital business environment.",
    icon: "Globe",
  },
  {
    title: "Fintech Innovation Lab",
    description:
      "Specializing in emerging trends and technologies in the financial sector.",
    icon: "Landmark",
  },
];

export const SEGMENTS = [
  {
    title: "Program Specific",
    description: "Certificate, Executive, Post Graduate Certificate",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=640&q=80",
  },
  {
    title: "Industry Specific",
    description: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=640&q=80",
  },
  {
    title: "Topic Specific",
    description: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=640&q=80",
  },
  {
    title: "Level Specific",
    description: "Senior Leadership, Mid-Career Professionals, Freshers",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=640&q=80",
  },
];

export const AUDIENCES = [
  {
    title: "Tech Professionals",
    description: "Enhance expertise, embrace tech, drive innovation.",
    icon: "MonitorCheck",
  },
  {
    title: "Non-Tech Professionals",
    description: "Adapt digitally, collaborate in tech environments.",
    icon: "Briefcase",
  },
  {
    title: "Emerging Professionals",
    description: "Develop powerful skills for rapid career growth.",
    icon: "GraduationCap",
  },
  {
    title: "Senior Professionals",
    description: "Strengthen leadership, enhance strategic decisions.",
    icon: "Award",
  },
];

export const CAT_STEPS = [
  {
    title: "Concept",
    description: "Foundational knowledge for deep subject understanding.",
    icon: "BookOpen",
  },
  {
    title: "Application",
    description: "Practical implementation through real-world scenarios.",
    icon: "Wrench",
  },
  {
    title: "Tools",
    description: "Resources and techniques for effective skill mastery.",
    icon: "Boxes",
  },
];

export const DELIVERY_STEPS = [
  {
    title: "Skill Gap Analysis",
    description: "Assess team skill gaps and developmental needs.",
    icon: "SearchCheck",
  },
  {
    title: "Customized Training Plan",
    description: "Create a tailored roadmap addressing organizational goals.",
    icon: "ClipboardList",
  },
  {
    title: "Flexible Program Delivery",
    description:
      "Deliver adaptable programs aligned with industry and organizational needs.",
    icon: "Presentation",
  },
];

export const FAQ_TABS = [
  {
    label: "About the Course",
    faqs: [
      {
        question: "What types of corporate training programs does Accredian offer?",
        answer:
          "Accredian provides industry-specific, customizable training programs tailored to meet your organization's unique needs, covering domains like leadership, tech, data, and fintech.",
      },
      {
        question: "What domain specializations are available?",
        answer:
          "We offer expertise in various domains, including Leadership Development, Tech & Data, Fintech, Digital Business, Product Innovation, Operations Management, and Generative AI.",
      },
    ],
  },
  {
    label: "About the Delivery",
    faqs: [
      {
        question: "What formats are the programs delivered in?",
        answer:
          "Programs are delivered in flexible online, offline, and hybrid formats, so cohorts can learn live with mentors or at their own pace through our learning platform.",
      },
      {
        question: "Who are the instructors for these programs?",
        answer:
          "Our courses are delivered by industry leaders, experienced mentors, and domain experts with real-world insights.",
      },
    ],
  },
  {
    label: "Miscellaneous",
    faqs: [
      {
        question: "What is the ideal team size for corporate training?",
        answer:
          "Our programs are flexible and can cater to teams of any size, from small groups to large organizational cohorts.",
      },
      {
        question: "How do we get started with Accredian Enterprise?",
        answer:
          "Simply share your requirements through the Enquire Now form and our advisors will run a skill-gap analysis, then design a training roadmap for your team.",
      },
    ],
  },
];

export const TESTIMONIALS = [
  {
    company: "ADP",
    quote:
      "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process.",
  },
  {
    company: "Bayer",
    quote:
      "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way.",
  },
  {
    company: "CRIF",
    quote:
      "Choosing Accredian for the learning & development of our employees was a beneficial decision. The value derived from the course is immense & their support team is always there to help our employees.",
  },
];

export const COURSE_DOMAINS = [
  "Leadership Development",
  "Tech & Data",
  "Generative AI",
  "Product & Innovation",
  "Fintech",
  "Digital Business",
  "Operations Management",
];

export const DELIVERY_MODES = ["Online", "Offline", "Hybrid"];

export const FOOTER = {
  email: "enterprise@accredian.com",
  address:
    "Office Address: 4th Floor, 250, Phase IV, Udyog Vihar, Sector 18, Gurugram, Haryana",
  companyLinks: [
    { label: "About", href: "#home" },
    { label: "Blog", href: "#home" },
    { label: "Why Accredian", href: "#edge" },
  ],
  copyright:
    "© 2026 Accredian A Brand of FullStack Education Pvt Ltd. All Rights Reserved",
};
