/**
 * All landing-page copy lives here so sections stay purely presentational
 * and content can later move to a CMS without touching components.
 */

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Stats", href: "#stats" },
  { label: "Clients", href: "#clients" },
  { label: "Accredian Edge", href: "#edge" },
  { label: "Domains", href: "#domains" },
  { label: "CAT", href: "#cat" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQs", href: "#faqs" },
  { label: "Testimonials", href: "#testimonials" },
];

/** Links shown in the top bar, matching the original site's header;
 * the ⌘K palette additionally carries Domains. */
export const VISIBLE_NAV = [
  "#home",
  "#clients",
  "#edge",
  "#cat",
  "#how-it-works",
  "#faqs",
  "#testimonials",
];

export const HERO = {
  eyebrow: "Accredian Enterprise",
  title: "Next-Gen Expertise For Your Enterprise",
  titleAccent: "Expertise",
  subtitle:
    "Corporate training from the team behind India's top institute-partnered programs. Built around your organisation, measured by outcomes.",
  checks: ["Tailored Solutions", "Industry Insights", "Expert Guidance"],
};

/** Real client marks, self-hosted from public/brand (originals from Accredian). */
// heightClass compensates for each file's canvas padding so the marks read
// optically equal: tight-cropped wide logos (CRIF, ADP) sit small, padded
// square canvases (Reliance, HCL, IBM) need a taller box to match.
export const PARTNERS = [
  { name: "Reliance", src: "/brand/rel.png", heightClass: "h-16" },
  { name: "HCL", src: "/brand/hcl.png", heightClass: "h-14" },
  { name: "IBM", src: "/brand/ibm.png", heightClass: "h-12" },
  { name: "CRIF", src: "/brand/crif.png", heightClass: "h-8" },
  { name: "ADP", src: "/brand/adp.svg", heightClass: "h-8" },
  { name: "Bayer", src: "/brand/bayer.svg", heightClass: "h-11" },
];

export const EDGE_ITEMS = [
  {
    title: "Tailored Solutions",
    description: "Programs customized to your organization's goals and challenges.",
  },
  {
    title: "Expert Guidance",
    description: "Learn from industry leaders with real-world success.",
  },
  {
    title: "Innovative Framework",
    description: "Proprietary methods for impactful, application-driven results.",
  },
  {
    title: "Advanced Technology",
    description: "State-of-the-art LMS for seamless learning experiences.",
  },
  {
    title: "Diverse Offerings",
    description: "Courses across industries, skill levels, and emerging fields.",
  },
  {
    title: "Proven Impact",
    description: "Trusted by leading organizations for measurable ROI.",
  },
  {
    title: "Flexible Delivery",
    description: "Online and offline options tailored to your needs.",
  },
];

export const DOMAINS = [
  {
    code: "PRD",
    title: "Product & Innovation Hub",
    description: "Driving creativity, product excellence, and innovation strategies.",
  },
  {
    code: "GAI",
    title: "Gen-AI Mastery",
    description:
      "Comprehensive training on harnessing Generative AI for business transformation.",
  },
  {
    code: "LDR",
    title: "Leadership Elevation",
    description: "Programs designed to build strong, visionary, and impactful leaders.",
  },
  {
    code: "TDA",
    title: "Tech & Data Insights",
    description:
      "Training in cutting-edge technologies, data analytics, and digital tools.",
  },
  {
    code: "OPS",
    title: "Operations Excellence",
    description:
      "Enhancing efficiency, process optimization, and operational leadership.",
  },
  {
    code: "DGE",
    title: "Digital Enterprise",
    description:
      "Empowering professionals in a fast-paced digital business environment.",
  },
  {
    code: "FIN",
    title: "Fintech Innovation Lab",
    description:
      "Specializing in emerging trends and technologies in the financial sector.",
  },
];

export const SEGMENTS = [
  {
    title: "Program Specific",
    description: "Certificate, Executive, Post Graduate Certificate",
    image: "/img/project-management-v2.webp",
  },
  {
    title: "Industry Specific",
    description: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
    image: "/img/digital-transformation-v2.webp",
  },
  {
    title: "Topic Specific",
    description: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
    image: "/img/data-science-v2.webp",
  },
  {
    title: "Level Specific",
    description: "Senior Leadership, Mid-Career Professionals, Freshers",
    image: "/img/senior-management-v2.webp",
  },
];

export const AUDIENCES = [
  {
    title: "Tech Professionals",
    description: "Enhance expertise, embrace tech, drive innovation.",
  },
  {
    title: "Non-Tech Professionals",
    description: "Adapt digitally, collaborate in tech environments.",
  },
  {
    title: "Emerging Professionals",
    description: "Develop powerful skills for rapid career growth.",
  },
  {
    title: "Senior Professionals",
    description: "Strengthen leadership, enhance strategic decisions.",
  },
];

export const CAT_STEPS = [
  {
    letter: "C",
    title: "Concept",
    description: "Foundational knowledge for deep subject understanding.",
  },
  {
    letter: "A",
    title: "Application",
    description: "Practical implementation through real-world scenarios.",
  },
  {
    letter: "T",
    title: "Tools",
    description: "Resources and techniques for effective skill mastery.",
  },
];

export const DELIVERY_STEPS = [
  {
    index: "1.0",
    title: "Skill Gap Analysis",
    description: "Assess team skill gaps and developmental needs.",
  },
  {
    index: "2.0",
    title: "Customized Training Plan",
    description: "Create a tailored roadmap addressing organizational goals.",
  },
  {
    index: "3.0",
    title: "Flexible Program Delivery",
    description:
      "Deliver adaptable programs aligned with industry and organizational needs.",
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
          "Programs run online, offline, and hybrid. Cohorts can learn live with mentors or at their own pace through our learning platform.",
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
          "Share your requirements through the enquiry form. Our advisors run a skill-gap analysis, then design a training roadmap for your team.",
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
  statement: "Credentials that matter.",
  email: "enterprise@accredian.com",
  address:
    "4th Floor, 250, Phase IV, Udyog Vihar, Sector 18, Gurugram, Haryana",
  companyLinks: [
    { label: "About", href: "https://accredian.com/" },
    { label: "Blog", href: "https://blog.accredian.com/" },
    { label: "Why Accredian", href: "#edge" },
    { label: "Contact Us", href: "mailto:enterprise@accredian.com" },
  ],
  copyright:
    "© 2026 Accredian A Brand of FullStack Education Pvt Ltd. All Rights Reserved",
};
