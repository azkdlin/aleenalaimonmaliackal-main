/**
 * All portfolio content lives here. Edit, add or remove entries freely —
 * every section renders from these lists. Empty lists show a quiet
 * "to be added" note; set `show: false` on a section to hide it entirely.
 */

import gpsLogo from "@/assets/gregorian-public-school-logo.jpg";
import srmLogo from "@/assets/srm-logo.png";
import mbsLogo from "@/assets/muthoot-business-school-logo.png";
import muthootGroupLogo from "@/assets/muthoot-group-logo.jpg";
import ethicalHackingCertificate from "@/assets/ethical-hacking-certificate.png";
import projectManagerCertificate from "@/assets/project-manager-certificate.png";
import dbmsCertificate from "@/assets/dbms-certificate.png";
import udemyCertificate from "@/assets/udemy-ai-certificate.png";
import kshitikshaLogo from "@/assets/kshitiksha-foundation-logo.jpg";
import ascovaLogo from "@/assets/ascova-logo.png";
import muthootInternshipCertificate from "@/assets/muthoot-internship-certificate.png";
import caligoCertificate from "@/assets/caligo-certificate.jpeg";
import speakIndiaCertificate from "@/assets/speak-india-certificate.png";
import bpdMeeting1 from "@/assets/muthoot-office-meeting-1.jpeg";
import bpdMeeting2 from "@/assets/muthoot-office-meeting-2.jpeg";
import caligoTeam1 from "@/assets/caligo-team-marian.jpeg";
import caligoTeam2 from "@/assets/caligo-team-event.jpeg";
import speakIndiaStage from "@/assets/speak-india-speaking.jpeg";
import speakIndiaTokens from "@/assets/speak-india-debate-tokens.jpeg";
import speakIndiaTeam from "@/assets/speak-india-team.jpeg";
import speakIndiaSpeaker from "@/assets/speak-india-event-speaker.jpeg";
import speakIndiaStageWide from "@/assets/speak-india-stage.jpeg";
import leadershipLabImage from "@/assets/personal-leadership-map.webp";

export const PROFILE = {
  wordmark: "ALM",
  name: "Aleena L Maliackal",
  headline: "PGDM (Global) Student · Business-Minded Technologist",
  tagline: "Business-Minded Technologist",
  intro:
    "PGDM (Global) student with a BCA background, blending technical and business skills to turn data into practical decisions.",
  email: "aleenalaimon2025@gmail.com",
  phone: "+91 8089809775",
  phoneHref: "tel:+918089809775",
  whatsapp: "", // e.g. "https://wa.me/918089809775" — leave empty to hide
  location: "Cochin, Kerala",
  linkedin: "https://www.linkedin.com/in/aleenalaimon",
  github: "https://github.com/azkdlin",
  otherProfiles: [] as { label: string; url: string }[],
  resume: "/Aleena_Resume.pdf",
};

export const HIGHLIGHTS = [
  { value: "4", label: "Professional roles" },
  { value: "8.05", label: "BCA GPA" },
  { value: "9", label: "Certifications & courses" },
];

export const ABOUT = {
  paragraphs: [
    "Born in Kottayam and brought up in Kochi, Kerala, I am currently pursuing PGDM (Global) at Muthoot Business School, following a Bachelor's degree in Computer Applications from SRM Institute of Science and Technology.",
    "I am passionate about the intersection of business and technology, particularly data analytics and business analysis. With strengths in communication, strategic thinking and creativity, I aspire to turn data-driven insights into meaningful business decisions.",
  ],
  growth: "I believe in giving my best, embracing change and turning setbacks into opportunities to become a better version of myself every day.",
};


export const EDUCATION = [
  { degree: "PGDM (Global)", school: "Muthoot Business School", specialization: "", years: "2026 – 2028", status: "Ongoing", note: "", desc: "Expanding my perspective on business, leadership and strategy while building the skills to turn knowledge into meaningful impact.", logo: mbsLogo },
  { degree: "Bachelor of Computer Applications", school: "SRM Institute of Science & Technology", specialization: "", years: "2023 – 2026", status: "Completed", note: "GPA 8.05", desc: "Developed a strong foundation in technology and problem-solving, while discovering my interest in the intersection of business and technology.", logo: srmLogo },
  { degree: "AISSCE CBSE (XII)", school: "Gregorian Public School", specialization: "", years: "2023", status: "Completed", note: "78.05%", desc: "Strengthened my ability to adapt, explore new interests and prepare for the next phase of my academic journey.", logo: gpsLogo },
  { degree: "AISSE CBSE (X)", school: "Gregorian Public School", specialization: "", years: "2021", status: "Completed", note: "78%", desc: "Built my academic foundation, developing discipline, consistency and a willingness to learn.", logo: gpsLogo },
];

export type IconKey = "users" | "flag" | "chart" | "laptop" | "languages";
export const SKILLS: { group: string; icon: IconKey; items: string[] }[] = [
  { group: "Professional & interpersonal", icon: "users", items: ["Communication", "Stakeholder Communication", "Problem-Solving", "Attention to Detail", "Creativity"] },
  { group: "Leadership & teamwork", icon: "flag", items: ["Leadership", "Teamwork & Collaboration", "Project Management", "Stakeholder Management"] },
  { group: "Business & analytical", icon: "chart", items: ["Data Analysis & Reporting", "Business Performance Analysis"] },
  { group: "Technical & digital", icon: "laptop", items: ["Microsoft Excel", "Google Sheets", "PowerPoint"] },
  { group: "Languages", icon: "languages", items: ["English — Advanced", "Malayalam — Native", "Hindi, Tamil & French — Beginner"] },
];

// Editable examples — replace with your own goals.
export const GOALS = {
  shortTerm: [
    "Build mastery in analytics, research and B2C business skills.",
    "Gain practical experience through roles in analytics and marketing.",
    "Complete my PGDM with distinction and strong academic performance.",
    "Secure a ₹15 LPA role, preferably at a MAANG company, as a Business Analyst or Market Research Analyst.",
  ],
  longTerm: [
    "Build an international career in the GCC or Europe and establish a permanent base there.",
    "Transition from a conventional 9-to-5 career to focus fully on my entrepreneurial ventures and build a lasting legacy.",
    "Pursue a law degree at Harvard.",
    "Establish and scale a successful Airbnb and property-rental enterprise.",
  ],
};


// Editable — customise what you want to gain from internships.
export const INTERNSHIP_OBJECTIVES = [
  { title: "Industry exposure", desc: "Understand how large organisations operate day to day." },
  { title: "Applying classroom concepts", desc: "Use management and analytics concepts on real problems." },
  { title: "Professional communication", desc: "Communicate clearly with teams and stakeholders." },
  { title: "Research & analysis", desc: "Strengthen research, reporting and analytical capability." },
  { title: "Teamwork & problem-solving", desc: "Work across functions to solve practical problems." },
  { title: "Organisational practices", desc: "Learn processes, culture and governance in practice." },
];

export type InternshipProject = { title: string; description: string; tags: string[] };
export type Internship = {
  org: string; logo?: string; role: string; department?: string; place?: string; dates: string;
  responsibilities: string[]; projects: string[]; projectDetails?: InternshipProject[]; analysis?: string[];
  ongoingProjects?: string[]; learnings: string[]; skills: string[]; certificate?: string;
  media: { src: string; caption: string }[];
};
export const INTERNSHIPS: Internship[] = [
  {
    org: "Muthoot Management Academy", logo: muthootGroupLogo, role: "HR L&D Intern", department: "Human Resources · Learning & Development", dates: "Ongoing",
    responsibilities: [
      "Adapt and format learning presentations using Muthoot Group templates to support employee training programmes.",
      "Coordinate with Head Office on training and assessment activities for Junior Relationship Executives progressing to Assistant Manager roles.",
      "Maintain employee assessment scores and training records using Microsoft Excel and Google Sheets.",
      "Support learning administration, training coordination and assessment tracking across ongoing initiatives.",
    ],
    projects: [], ongoingProjects: ["Preparing pre-training learning content for the Muthoot Group's employee LMS by editing videos, recording voice-overs and verifying scripts, helping employees build foundational knowledge before in-person training sessions."],
    learnings: [], skills: ["PowerPoint", "Excel", "Google Sheets", "Training Coordination", "Video Editing & Post-Production", "Voice-over Recording", "Script Review & Quality Assurance"], media: [],
  },
  {
    org: "The Muthoot Group", logo: muthootGroupLogo, role: "Business Analyst Intern", department: "Business Performance & Operations", place: "Cochin, Kerala", dates: "June 2026 – August 2026",
    responsibilities: [
      "Developed an understanding of business performance management in financial services, including how targets, business levers, KRAs, MIS reports and incentive programmes work together.",
      "Applied practical Excel, data validation, documentation and presentation skills to support reporting and performance analysis.",
      "Contributed to customer profiling, regulatory data verification and branch-level business development activities.",
      "Communicated and coordinated with customers, branch teams, managers and student volunteers to support survey and business initiatives.",
    ],
    projects: [],
    projectDetails: [
      { title: "Q4 FY26 Investor Report Analysis", description: "Reviewed Muthoot Finance's Q4 FY26 investor report, analysed interest-income information, developed an interest-income projection for the coming year and prepared an organisational hierarchy chart.", tags: ["Financial Analysis", "Excel", "PowerPoint"] },
      { title: "BPD Functions, Levers, KRAs and MIS", description: "Studied the responsibilities of Business Performance Department teams, the business levers and targets they monitor, employee KRAs and the MIS reports used to review performance.", tags: ["Business Performance", "MIS Reports", "KRAs"] },
      { title: "Golden Fortnight Incentive Campaign", description: "Supported the design of a 14-day incentive campaign to help recover the Q1 FY27 target, including drafting the internal office memorandum and campaign presentation after gathering feedback from Cluster Branch Managers.", tags: ["Campaign Design", "IOM", "PowerPoint"] },
      { title: "Customer Profiling Survey — Phases 1 and 2", description: "Coordinated a customer profiling exercise across Kerala and five other cities, supporting survey validation, volunteer guidance and customer calls to understand customer profiles and service preferences.", tags: ["Data Validation", "Survey Analysis", "Excel"] },
      { title: "Gold Loan SUV Scheme Tracking", description: "Coordinated with Regional Managers to monitor branch-level progress on the Gold Loan SUV scheme and maintained an interest tracker with regular follow-ups.", tags: ["Branch Coordination", "Follow-up", "Excel"] },
    ],
    analysis: [
      "Customers place the greatest value on fast loan processing, followed by loan amount per gram, interest rates, service quality and branch convenience.",
      "Business/Trade customers form the largest identified segment at 26.24%, indicating an opportunity for more focused customer engagement.",
      "Reliable reporting depends on accurate, validated information moving efficiently between branches, Head Office and Finance.",
      "Employees respond more positively to individual rewards than branch-level rewards, as personal recognition can provide a stronger motivation to improve performance.",
    ],
    learnings: [], skills: ["Business Performance Analysis", "Financial Analysis", "Microsoft Excel", "Data Validation", "MIS Reporting", "Survey Coordination", "Stakeholder Communication", "Presentation Development"], certificate: muthootInternshipCertificate, media: [
      { src: bpdMeeting1, caption: "Working session with the Business Performance team" },
      { src: bpdMeeting2, caption: "Reviewing Muthoot Finance investor presentation and internship work" },
    ],
  },
  {
    org: "Kshithiksha Foundation (NGO)", logo: kshitikshaLogo, role: "Content Writing & Marketing Intern", place: "Remote", dates: "07 May 2025 – 07 June 2025",
    responsibilities: [
      "Created blog posts, articles and campaign content for digital platforms.",
      "Developed storytelling content to support fundraising and awareness campaigns.",
      "Crafted donor-focused communication and researched audience-oriented content.",
    ],
    projects: [], learnings: [], skills: ["Writing", "Storytelling", "Research"], certificate: "/Kshithiksha_Internship_Certificate.pdf", media: [],
  },
  {
    org: "Kalpadakkal Constructions", role: "Business Representative", place: "Cochin, Kerala", dates: "March 2021 – Present",
    responsibilities: [
      "Represent the family-owned company in B2B settings, including business meets and client interactions.",
      "Act as spokesperson, communicating the company's work, values and ethics on behalf of the CEO.",
      "Manage and maintain the company portfolio for prospective clients and partners.",
    ],
    projects: [], learnings: [], skills: ["B2B Communication", "Client Relations"], media: [],
  },
];

export const CERTIFICATIONS: { title: string; issuer: string; date: string; desc: string; image?: string; credential?: string; status: "Completed" | "Ongoing"; category: "Course certifications" | "Event certifications" }[] = [
  { title: "Ethical Hacking Internship — CoHort 10", issuer: "EduSkills", image: ethicalHackingCertificate, date: "", desc: "", status: "Completed", category: "Course certifications" },
  { title: "DBMS Course", issuer: "NPTEL - Swayam", image: dbmsCertificate, date: "", desc: "", status: "Completed", category: "Course certifications" },
  { title: "Project Manager Job Simulation", issuer: "Siemens Mobility", image: projectManagerCertificate, date: "", desc: "", status: "Completed", category: "Course certifications" },
  { title: "Artificial Intelligence Principles and Practices — Part 1", issuer: "Udemy", image: udemyCertificate, date: "19 August 2025", desc: "10.5 hours of learning in AI principles and practices.", status: "Completed", category: "Course certifications" },
  { title: "Artificial Intelligence — Part 2: Game Playing Agents", issuer: "Udemy", date: "", desc: "", status: "Ongoing", category: "Course certifications" },
  { title: "Power BI", issuer: "Microsoft", date: "", desc: "", status: "Ongoing", category: "Course certifications" },
  { title: "Best Management Team — Caligo 2026", issuer: "Marian Institute of Management", image: caligoCertificate, date: "16–17 September 2026", desc: "Certificate of participation in the National Level Management Fest.", status: "Completed", category: "Event certifications" },
  { title: "Speak for India — Block Level Competition", issuer: "Federal Bank & Mathrubhumi", image: speakIndiaCertificate, date: "11 November 2026", desc: "Participated in the Kerala Edition 2026–27 intercollegiate debate competition at St. Albert’s College, Kochi.", status: "Completed", category: "Event certifications" },
];

export type Entry = { title: string; meta?: string; desc: string; contribution?: string; image?: string };
// Group assignments, team presentations, collaborative projects…
export const LEARNING_TEAM_INFO = {
  name: "ASCOVA",
  tagline: "Ascend · Evolve · Apex",
  logo: ascovaLogo,
  desc: "ASCOVA takes its name from three ideas — Ascend, Evolve and Apex — a team built to keep rising, adapt with every challenge and aim for the peak. The six-member learning team brings together two BCom graduates, a BPharm–MPharm graduate, a BBA graduate and two BCA graduates (including myself), blending commerce, healthcare, management and technology perspectives into every group assignment, discussion and presentation.",
};
export const LEARNING_TEAM: Entry[] = [];

export type ProjectDetail = { heading: string; items?: { label?: string; text: string }[]; paragraphs?: string[]; note?: string };
export type Project = {
  title: string; context: string; objective: string; approach: string; contribution: string;
  tools: string[]; outcomes: string; takeaways: string; link?: string; linkLabel?: string; report?: string;
  skillsDeveloped?: { label: string; description: string }[]; details?: ProjectDetail[]; image?: string; dataHighlights?: { value: string; label: string }[];
};
export const PROJECTS: Project[] = [
  {
    title: "Customer Profile Survey – Phase 1 & Phase 2", context: "Muthoot Finance Ltd. | Business Performance Department",
    objective: "To understand customer profiles, satisfaction levels, service expectations, and interest in the Safe Custody facility, enabling Muthoot Finance to identify customer needs and improve customer retention and service delivery.",
    approach: "Coordinated the two phases of the survey, covering Kerala in Phase 1 and Hyderabad, Madurai, Vijayawada, Bangalore and Chennai in Phase 2. The work included aligning with project coordinators, branches and student volunteers; guiding branch visits; validating survey entries in Excel; and conducting customer calls to clarify responses and gather in-depth feedback. Worked alongside branch staff and surveyors fluent in Telugu, Tamil and Hindi to cross-check responses and minimise information lost in translation.",
    contribution: "Supported the survey from field coordination through data validation and customer follow-up. Trained and guided student volunteers, worked with branch teams to maintain consistent data collection, checked entries for completeness and accuracy, and contacted customers directly when additional context or clarification was needed.",
    details: [
      { heading: "Survey execution", items: [
        { label: "Coordination", text: "Coordinated Phase 1 in Kerala and Phase 2 across Hyderabad, Madurai, Vijayawada, Bangalore and Chennai with project coordinators, branches and student volunteers." },
        { label: "Volunteer guidance", text: "Trained student volunteers and guided them through branch visits and survey procedures." },
        { label: "Data validation", text: "Reviewed survey entries in Excel for completeness, consistency and accuracy." },
        { label: "Customer follow-up", text: "Called customers directly to gather in-depth details and clarify incomplete or unclear responses." },
        { label: "Multilingual coordination", text: "Worked with branch staff and surveyors fluent in Telugu, Tamil and Hindi, cross-verifying responses to preserve meaning across languages." },
      ] },
      { heading: "Key learnings", items: [
        { label: "Communication and interpersonal skills", text: "Strengthened through regular interaction with customers, branch staff and student surveyors." },
        { label: "Excel and data quality", text: "Developed practical skills in data organisation, validation and reporting." },
        { label: "Team coordination", text: "Learned to align branches, customers and student volunteers to support consistent field-level data collection." },
        { label: "Cross-language collaboration", text: "Built confidence working with local teams and cross-checking responses across languages." },
      ] },
      { heading: "Contribution to the organisation", items: [
        { label: "Customer profiling support", text: "Helped coordinate data collection, validation and customer follow-up across locations, contributing to 658 survey responses." },
        { label: "Improved data quality", text: "Helped identify and clarify incomplete or inconsistent entries through validation and direct customer calls." },
        { label: "Customer insights", text: "Helped surface the factors influencing customer choice, including processing speed, loan amount per gram, interest rates, service and branch convenience." },
        { label: "Segment opportunity", text: "The survey highlighted Business/Trade as a substantial customer segment for more focused engagement." },
        { label: "Documentation", text: "Supported the preparation of survey summaries and validation notes for the Business Performance Department." },
      ] },
    ],
    dataHighlights: [
      { value: "133", label: "Phase 1 responses" },
      { value: "525", label: "Phase 2 responses" },
      { value: "658", label: "Total responses" },
    ],
    skillsDeveloped: [
      { label: "Data Management & Validation", description: "Validated survey entries in Excel for completeness, consistency and accuracy." },
      { label: "Customer Communication", description: "Conducted direct customer calls to clarify responses and gather in-depth details." },
      { label: "Team Coordination", description: "Aligned project coordinators, branches and student volunteers across locations." },
      { label: "Volunteer Training", description: "Guided student volunteers and supported their branch visits." },
      { label: "Cross-cultural Communication", description: "Worked with multilingual branch staff and surveyors across Telugu, Tamil and Hindi interactions." },
      { label: "Analytical Thinking", description: "Reviewed customer responses to identify service preferences and customer segments." },
      { label: "Documentation & Reporting", description: "Organised survey information and supported clear reporting of findings." },
    ],
    tools: ["Microsoft Excel", "Survey Coordination", "Customer Interviews", "Data Validation"],
    outcomes: "The two phases recorded 658 responses in total: 133 in Phase 1 and 525 in Phase 2.",
    takeaways: "The exercise strengthened my ability to coordinate people and information across locations, maintain data quality, communicate with customers and translate field-level feedback into useful business insights.",
    report: "/Aleena_Internship_Report_Muthoot_Finance.pdf",
  },
  {
    title: "Setu", context: "Final year BCA project",
    objective: "To develop a voice-based AI assistant that bridges the communication gap between schools and parents with limited English literacy by providing simplified, multilingual, audio-based access to school notices, examination schedules, fee details, and scholarship information.",
    approach: "Designed a simple, voice-first interface to make the application accessible to users with limited digital literacy. Integrated AI-powered speech recognition, document processing, and text-to-speech technologies. Implemented a Digital School Bag to store school documents for future reference. Developed a Progressive Web Application (PWA) with offline-capable features to improve accessibility in low-connectivity environments.",
    contribution: "Project Lead — led the end-to-end development of Setu, coordinating project planning, technical implementation and documentation; contributed extensively to frontend and backend development, integrating the application components into a functional system; designed an intuitive, voice-first UI/UX focused on accessibility, simplicity and ease of use; integrated AI-powered speech recognition, document understanding, response generation and text-to-speech capabilities; worked on the SQLite database and the Digital School Bag feature for persistent document storage and retrieval; conducted functional, integration, usability and performance testing to evaluate system reliability; prepared comprehensive project documentation covering system architecture, workflows, database design, testing and future enhancements.",
    skillsDeveloped: [
      { label: "Project Management", description: "Planning and coordinating the end-to-end project." },
      { label: "Frontend & Backend Development", description: "Building and integrating application components." },
      { label: "AI Integration", description: "Integrating speech recognition, document understanding and text-to-speech." },
      { label: "Database Management", description: "Working with SQLite and persistent document storage." },
      { label: "UI/UX Design", description: "Designing a simple, accessible voice-first experience." },
      { label: "Testing & Documentation", description: "Conducting functional testing and preparing project documentation." },
    ],
    tools: ["AI Speech Recognition", "Text-to-Speech", "Progressive Web App", "SQLite", "UI/UX Design"], outcomes: "Developed a voice-first prototype that makes common school information easier to access through simplified, multilingual audio interactions.", takeaways: "The project strengthened my ability to lead a multidisciplinary technology project, translate user needs into product decisions and coordinate development, testing and documentation.", report: "/Setu_Project_Report.pdf",
  },
];

export const IDEAS_IN_ACTION: Project[] = [
  {
    title: "Personal Leadership Map", context: "Leadership Lab | Classroom experience",
    objective: "An exercise to reflect on my leadership identity, understand the experiences and values that shape me, and identify the strengths, challenges and guiding principles that influence how I lead.",
    approach: "Mapped the personal experiences, values, strengths, challenges and support systems that shape my leadership approach, using reflection to identify the direction I want to grow towards.",
    contribution: "Used the activity to connect self-awareness with practical leadership behaviours and define a personal North Star for the kind of leader I aspire to become.",
    details: [
      { heading: "Leadership reflection", items: [
        { label: "Self-awareness", text: "Examining my experiences, strengths, weaknesses, values and purpose, and recognising how they influence my leadership approach." },
        { label: "Core principles", text: "Identifying the values that guide my actions and decisions, including empathy, discipline and curiosity." },
        { label: "Strengths and values", text: "Recognising adaptability, integrity and a growth mindset, alongside a commitment to continuous learning, independence and meaningful impact." },
        { label: "Saboteurs and challenges", text: "Identifying tendencies such as perfectionism, hyper-achievement and overthinking that can sometimes create unnecessary pressure and stress." },
        { label: "Support systems", text: "Acknowledging how my mother, friends, PGDM peers, family and mentors challenge my perspectives and support my growth." },
        { label: "Leadership direction", text: "Using reflection, feedback, learning from setbacks and taking action to move forward with greater confidence and purpose." },
      ], note: "My North Star: To become an influential leader who creates opportunities and empowers others." },
    ],
    skillsDeveloped: [
      { label: "Self-awareness", description: "Reflecting on personal values, strengths and growth areas." },
      { label: "Emotional intelligence", description: "Recognising the role of empathy and perspective-taking in leadership." },
      { label: "Reflective thinking", description: "Using feedback and setbacks as inputs for development." },
      { label: "Personal development", description: "Setting a purposeful direction for continuous growth." },
    ],
    tools: ["Leadership Reflection", "Self-assessment", "Personal Values Mapping"], outcomes: "Created a personal leadership map that connects values, strengths, growth areas and support systems to a clear leadership aspiration.", takeaways: "Effective leadership begins with self-awareness and grows through reflection, feedback, accountability and the ability to empower others.", image: leadershipLabImage,
  },
  {
    title: "Design Thinking: Entrepreneurship Enabled by Design Thinking", context: "MARGA – Entrepreneurial Business Pitch | Team ASCOVA",
    objective: "Develop an EV highway charging lounge concept that turns the waiting time at public charging stations into a comfortable and productive travel experience.",
    approach: "Explored the needs of EV travellers and property owners, shaped an integrated charging-and-hospitality concept, assessed its market and financial feasibility, and developed a pilot proposal with a digital-platform contingency plan.",
    contribution: "Contributed to the team-based business pitch by connecting customer empathy, market research, business modelling, financial analysis and strategic planning into a coherent entrepreneurial proposal.",
    details: [
      { heading: "Business concept and value proposition", items: [
        { label: "The business idea", text: "Addressing the 20–40+ minute wait that EV travellers can experience at highway charging stations with a combined charging and hospitality destination." },
        { label: "Value proposition", text: "Bringing multi-brand EV charging, an air-conditioned lounge, food and beverages, and clean traveller facilities together in one convenient stop." },
      ] },
      { heading: "Business model and strategic planning", items: [
        { label: "Business model and feasibility", text: "Developing a pilot-stage model and assessing market opportunity through TAM, SAM and SOM, alongside unit economics, revenue potential and break-even requirements." },
        { label: "Risk and customer analysis", text: "Using empathy mapping to understand the needs of EV travellers and property owners while identifying business risks and possible mitigations." },
        { label: "Strategic planning", text: "Developing a Plan B: a unified digital platform offering live charger availability, price comparisons, a centralised wallet and route-based charger discovery." },
      ] },
      { heading: "Funding and pitch", paragraphs: ["Presented a ₹1.75 crore pilot-stage funding proposal to establish one highway charging lounge, with a target of 40+ charging sessions per day."] , note: "Key learning: Translating a business problem into a viable entrepreneurial opportunity requires market research, financial analysis, customer empathy, strategic thinking and collaborative decision-making." },
    ],
    skillsDeveloped: [
      { label: "Design Thinking", description: "Framing the problem around user needs and experiences." },
      { label: "Market Research", description: "Assessing market opportunity and customer segments." },
      { label: "Financial Analysis", description: "Working with unit economics, revenue and break-even assumptions." },
      { label: "Business Modelling", description: "Shaping the value proposition and pilot business model." },
      { label: "Strategic Planning", description: "Developing alternatives and risk-mitigation options." },
      { label: "Pitching & Collaboration", description: "Communicating a team-based business proposal." },
    ],
    tools: ["TAM / SAM / SOM", "Empathy Mapping", "Unit Economics", "Business Model Design", "Pitch Development"], outcomes: "Developed and pitched a pilot concept supported by a funding proposal and an operational target for charging sessions.", takeaways: "A viable business concept must connect a clearly understood customer problem with a differentiated value proposition, realistic economics and an adaptable strategy.", link: "/MARGA_Business_Pitch.pdf", linkLabel: "View pitch",
  },
];

export type ExperienceGalleryItem = { src: string; caption: string };
export const BEYOND_CLASSROOM = [
  {
    title: "Speak for India — Kerala Edition 2026–27",
    category: "Public speaking · Debate",
    date: "11 November 2026",
    venue: "St. Albert’s College, Kochi",
    description: "Participated in the block-level competition of Federal Bank Speak for India. The experience gave me an opportunity to engage with public speaking, structured argument and presenting ideas in a competitive setting.",
    images: [
      { src: speakIndiaStage, caption: "Speaking on stage at Speak for India" },
      { src: speakIndiaTokens, caption: "Debate round tokens" },
      { src: speakIndiaTeam, caption: "Team photograph at the event" },
      { src: speakIndiaSpeaker, caption: "A speaker addressing the audience" },
      { src: speakIndiaStageWide, caption: "Event stage and speakers" },
    ] as ExperienceGalleryItem[],
  },
  {
    title: "Caligo 2026 — Best Management Team",
    category: "Teamwork · Management fest",
    date: "16–17 September 2026",
    venue: "Marian Institute of Management, Kerala",
    description: "Represented Muthoot Business School as part of a four-member team in the Best Management Team event at the national-level management fest. The rounds tested team coordination, communication, problem-solving and decision-making under time pressure.",
    images: [
      { src: caligoTeam2, caption: "Caligo team at Marian Institute of Management" },
      { src: caligoTeam1, caption: "Best Management Team event at Caligo 2026" },
    ] as ExperienceGalleryItem[],
  },
];

export const CBT = {
  show: true, // set false to hide this section and its menu link
  items: [] as { title: string; topic: string; role: string; overview: string; insights: string; skills: string[] }[],
};

export const CLUBS: { name: string; institution: string; role?: string; desc: string; skills: string[]; image?: string }[] = [];

export const ACHIEVEMENTS: { title: string; by: string; date: string; desc: string; evidence?: string }[] = [];

export const REFLECTIONS: { id: string; title: string; paragraphs: string[]; images?: { src: string; caption: string }[] }[] = [
  {
    id: "reflection-1",
    title: "Reflection 1: Stepping Beyond the Comfort Zone: My Internship at The Muthoot Group",
    paragraphs: [
      "Joining The Muthoot Group for a three-month internship right after completing my undergraduate degree was my first real introduction to the corporate world. Placed in the Business Performance and Operations Department, I walked in feeling equal parts excited and nervous, especially since I had almost no prior corporate experience and was initially intimidated by my manager. Fortunately, he turned out to be genuinely supportive, guiding us patiently and trusting us with tasks that showed how business operations actually run behind the scenes.",
      "The biggest shift I noticed in myself was in how I communicated. While school had given me a solid foundation, interacting directly with external stakeholders and Muthoot’s customers—often in languages I wasn’t fully comfortable with—pushed me well beyond my comfort zone. Instead of shying away, I forced myself to engage, adapt quickly, and handle real-time situations with composure. Looking back, that experience transformed my hesitation into professional confidence and taught me that real growth begins the moment you step into unfamiliar territory."
    ],
    images: [
      { src: bpdMeeting1, caption: "Business Performance Department working session" },
      { src: bpdMeeting2, caption: "Reviewing the investor presentation and internship work" }
    ]
  },
  {
    id: "reflection-2",
    title: "Reflection 2: Connecting Practice and Theory: From Corporate Operations to the Classroom",
    paragraphs: [
      "My three-month internship at The Muthoot Group was a genuine turning point, and transitioning back into the classroom for my PGDM initially made me miss the fast-paced rhythm of corporate work. Compared to live business operations, lectures felt slower and more theoretical at first. However, that perspective quickly changed once I began connecting classroom concepts to the tasks I had already handled during my internship.",
      "Coming from a technology background, commerce and management were subjects I never expected to gravitate toward, yet Financial Accounting and Managerial Economics have turned out to be two of my favourite courses. Seeing the underlying logic behind workflows I had previously executed without knowing the theory made the learning process deeply rewarding. This transition showed me that practice and theory reinforce each other best when combined—my internship gave me real-world context, and my coursework is now giving me the analytical framework to understand why those processes work."
    ]
  },
  {
    id: "reflection-3",
    title: "Reflection 3: Communication and Courage Under Pressure: Caligo Management Fest",
    paragraphs: [
      "Representing our college in the Best Management Team event at Caligo, hosted by Marian Institute of Management, alongside my senior Anfus Mohammed Rijas M and peers Baibhava Patel and Caleb Shaji Varghese, was a lesson in trust and composure under pressure. Advancing through two nerve-racking preliminary rounds—including a split-pair challenge—proved that self-doubt rarely reflects actual capability.",
      "The defining moment came during the semi-finals, where I had to guide my teammates to recreate a hidden pattern using only written clues, with no speaking or numbers allowed. After sending my first clue without mentioning the overall shape, the invigilator initially refused my request to send a second clue. Realising the rules hadn't capped the number of clues, I remembered my senior’s advice about speaking up, respectfully made my case, and received permission to send the follow-up clue—helping us finish first. Even though our second semi-final task fell short of expectations, Caligo taught me that speaking up respectfully at the right moment and giving your best effort matter far more than the final scorecard."
    ],
    images: [
      { src: caligoTeam2, caption: "Caligo team at Marian Institute of Management" },
      { src: caligoTeam1, caption: "Best Management Team event at Caligo 2026" }
    ]
  },
  {
    id: "reflection-4",
    title: "Reflection 4: Bridging the Tech-Finance Divide: Mastering the Accounting Equation",
    paragraphs: [
      "During my pre-PGDM internship at The Muthoot Group, my first assignment was analysing the Q4 FY2026 investor presentation. Coming from a technical background, much of the financial terminology felt alien, and I was genuinely puzzled by why total assets and total liabilities were identical. Coming from basic YouTube finance videos, my tech-oriented mind assumed a healthy company should always have more assets than liabilities, so my manager’s smiling reply—that a balance sheet must always balance—didn't immediately click.",
      "I have long admired JPMorgan Chase CEO Jamie Dimon for his financial command and leadership, and I knew that building even a fraction of that intuition required mastering the fundamentals. Sitting in Prof. Rahul’s Financial Accounting lectures finally bridged that gap. Working hands-on with journal entries, ledger postings, and trial balances made the double-entry system clear, turning what once felt like a naive question into a solid grasp of how every business resource is accounted for by its funding claims."
    ]
  },
  {
    id: "reflection-5",
    title: "Reflection 5: Redefining Discourse: Insights from Speak for India (Kerala Edition 26–27)",
    paragraphs: [
      "On November 11, 2026, I had the opportunity to represent Muthoot Business School at the Federal Bank Speak for India (Kerala Edition 26–27) debate competition held at St. Albert’s College, Kochi. Speaking in favour of the motion, ‘Kerala is a good place to live, but not to build a career in,’ required me to balance nuance with conviction—acknowledging the state's high quality of life and social infrastructure while highlighting the corporate scalability and industrial gaps that drive young talent to metro cities like Bengaluru and Chennai.",
      "Before this experience, my idea of debating came from prime-time Malayalam news panels where panellists talk over one another in heated arguments. Participating in Speak for India completely changed my perspective. True debating isn't about out-shouting an opponent; it is about presenting structured, evidence-backed arguments calmly while listening respectfully to opposing views. It was a valuable reminder that in both public forums and corporate leadership, clarity and poise carry far more weight than aggression."
    ],
    images: [
      { src: speakIndiaStage, caption: "Speak for India debate event" },
      { src: speakIndiaTokens, caption: "Debate round tokens" },
      { src: speakIndiaTeam, caption: "Team photograph at Speak for India" },
      { src: speakIndiaSpeaker, caption: "A speaker addressing the audience" },
      { src: speakIndiaStageWide, caption: "Event stage and speakers" }
    ]
  }
];

export type HobbyIconKey = "singing" | "reading" | "painting" | "videography";
export const HOBBIES: { title: string; icon: HobbyIconKey }[] = [
  { title: "Singing", icon: "singing" },
  { title: "Reading", icon: "reading" },
  { title: "Painting", icon: "painting" },
  { title: "Videography", icon: "videography" },
];
