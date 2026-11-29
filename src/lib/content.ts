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
    "I am a PGDM (Global) student at Muthoot Business School with a Bachelor’s degree in Computer Applications from SRM Institute of Science and Technology. I am passionate about exploring the intersection of business and technology, particularly in data analytics and business analysis, where insights can be transformed into meaningful business decisions.",
    "With strengths in communication, strategic thinking, and creativity, I enjoy approaching challenges with an analytical mindset while exploring innovative solutions. I aspire to bridge the gap between technology and business by combining data-driven thinking with a creative and strategic perspective.",
  ],
  facts: [
    { label: "Interests", value: "Business analytics, operations and strategy" },
    { label: "Strengths", value: "Data analysis, reporting, stakeholder communication" },
    { label: "Currently learning", value: "Power BI, Artificial Intelligence" },
    { label: "Aspiration", value: "Innovate. Analyse. Make an impact." },
    { label: "Approach", value: "Think strategically. Create creatively. Solve analytically." },
  ],
};


export const EDUCATION = [
  { degree: "PGDM (Global)", school: "Muthoot Business School", specialization: "", years: "2026 – 2028", status: "Ongoing", note: "", desc: "", logo: mbsLogo },
  { degree: "Bachelor of Computer Applications", school: "SRM Institute of Science & Technology", specialization: "", years: "2023 – 2026", status: "Completed", note: "GPA 8.05", desc: "", logo: srmLogo },
  { degree: "AISSCE CBSE (XII)", school: "Gregorian Public School", specialization: "", years: "2023", status: "Completed", note: "78.05%", desc: "", logo: gpsLogo },
  { degree: "AISSE CBSE (X)", school: "Gregorian Public School", specialization: "", years: "2021", status: "Completed", note: "78%", desc: "", logo: gpsLogo },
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
    "Master analytics and data-driven decision-making.",
    "Excel in Power BI and Microsoft Excel.",
    "Develop expertise in B2C marketing.",
    "Build a strong network across analytics and marketing.",
  ],
  longTerm: [
    "Become a Business Analyst at a leading MAANG company.",
    "Build an international career in the GCC or Europe.",
    "Pursue a degree in Law.",
    "Establish and scale a chain of Airbnb properties.",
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

export type Internship = {
  org: string; logo?: string; role: string; department?: string; place?: string; dates: string;
  responsibilities: string[]; projects: string[]; learnings: string[]; skills: string[]; certificate?: string;
  media: { src: string; caption: string }[];
};
export const INTERNSHIPS: Internship[] = [
  {
    org: "Muthoot Management Academy", logo: muthootGroupLogo, role: "Learning & Development Intern", department: "Learning & Development", dates: "Ongoing",
    responsibilities: [
      "Customize and format PowerPoint presentations using Muthoot Group templates for training and development initiatives.",
      "Coordinate with Head Office meetings for Junior Relationship Executives (JREs) transitioning to Assistant Manager roles.",
      "Maintain and update employee assessment scores using Microsoft Excel and Google Sheets.",
      "Support training coordination, assessment tracking and learning administration activities.",
    ],
    projects: [], learnings: [], skills: ["PowerPoint", "Excel", "Google Sheets", "Training Coordination", "Video Editing & Post-Production", "Script Review & Editorial Quality Assurance"], media: [],
  },
  {
    org: "The Muthoot Group", logo: muthootGroupLogo, role: "Business Analyst Intern", department: "Business Performance & Operations", place: "Cochin, Kerala", dates: "June 2026 – August 2026",
    responsibilities: [
      "Supported the Business Performance & Operations team in tracking and analysing business performance metrics.",
      "Prepared reports and analyses to support management in performance review and decision-making.",
      "Worked with cross-functional teams at the corporate headquarters.",
    ],
    projects: ["Student Coordinator for a two-phase Customer Profile Survey commissioned by the Managing Director — managed task allocation, data collection and timelines, and compiled and presented the findings."],
    learnings: [], skills: ["Data Analysis", "Reporting", "Team Coordination"], certificate: muthootInternshipCertificate, media: [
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

export type Project = {
  title: string; context: string; objective: string; approach: string; contribution: string;
  tools: string[]; outcomes: string; takeaways: string; link?: string; report?: string;
  skillsDeveloped?: { label: string; description: string }[];
};
export const PROJECTS: Project[] = [
  {
    title: "Customer Profile Survey – Phase 1 & Phase 2", context: "Muthoot Finance Ltd. | Business Performance Department",
    objective: "To understand customer profiles, satisfaction levels, service expectations, and interest in the Safe Custody facility, enabling Muthoot Finance to identify customer needs and improve customer retention and service delivery.",
    approach: "Conducted a two-phase customer survey, covering Kerala in Phase 1 and major markets outside Kerala in Phase 2. The process involved coordinating with branch teams, verifying survey forms, conducting telephonic customer feedback and in-depth calls, and performing data entry, cleaning, and validation using MS Excel.",
    contribution: "Worked as the Student Coordinator for the survey, progressing from participation to a leadership role. Coordinated team members, monitored form verification, facilitated customer feedback calls, and ensured data accuracy. In Phase 2, coordinated survey activities across Bangalore, Chennai, Hyderabad, Madurai, and Vijayawada, handling customer interactions and gathering feedback on service experiences and the Safe Custody facility.",
    skillsDeveloped: [
      { label: "Data Management", description: "Data entry, cleaning, sorting, and validation." },
      { label: "Communication", description: "Customer interaction and stakeholder coordination." },
      { label: "Leadership & Teamwork", description: "Coordinating team members and managing survey activities." },
      { label: "Analytical Thinking", description: "Interpreting customer feedback and identifying regional differences." },
      { label: "Problem-Solving", description: "Addressing language barriers and resolving missing-data issues." },
      { label: "Professional Skills", description: "Time management, accountability, and attention to detail." },
    ],
    tools: [], outcomes: "", takeaways: "", report: "/Aleena_Internship_Report_Muthoot_Finance.pdf",
  },
  {
    title: "Setu", context: "Final year BCA project",
    objective: "To develop a voice-based AI assistant that bridges the communication gap between schools and parents with limited English literacy by providing simplified, multilingual, audio-based access to school notices, examination schedules, fee details, and scholarship information.",
    approach: "Designed a simple, voice-first interface to make the application accessible to users with limited digital literacy. Integrated AI-powered speech recognition, document processing, and text-to-speech technologies. Implemented a Digital School Bag to store school documents for future reference. Developed a Progressive Web Application (PWA) with offline-capable features to improve accessibility in low-connectivity environments.",
    contribution: "Project Lead — led the end-to-end development of Setu, coordinating project planning, technical implementation and documentation; contributed extensively to frontend and backend development, integrating the application components into a functional system; designed an intuitive, voice-first UI/UX focused on accessibility, simplicity and ease of use; integrated AI-powered speech recognition, document understanding, response generation and text-to-speech capabilities; worked on the SQLite database and the Digital School Bag feature for persistent document storage and retrieval; conducted functional, integration, usability and performance testing to evaluate system reliability; prepared comprehensive project documentation covering system architecture, workflows, database design, testing and future enhancements.",
    tools: ["AI Speech Recognition", "Text-to-Speech", "Progressive Web App", "SQLite", "UI/UX Design"], outcomes: "", takeaways: "", report: "/Setu_Project_Report.pdf",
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
      { src: caligoTeam2, caption: "Best Management Team event at Caligo 2026" },
      { src: caligoTeam1, caption: "Caligo team at Marian Institute of Management" },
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
      "Reporting — Immediately after completing my undergraduate degree, I joined The Muthoot Group for a three-month internship in the Business Performance and Operations Department, a unit responsible for driving business operations and meeting organisational targets. With virtually no prior corporate experience, I was assigned operational tasks that required direct interaction with stakeholders and customers—often in languages I was not fully comfortable speaking.",
      "Responding — Walking into the office on my first day, I felt an equal mix of excitement and nervousness, and I was initially intimidated by my manager. Speaking with external stakeholders and customers felt daunting compared to conversing with familiar peers. However, my manager turned out to be genuinely supportive and approachable, which eased my anxiety. Once I pushed past my initial hesitation and began engaging with people directly, my fear gradually gave way to confidence and a sense of accomplishment.",
      "Relating — While my school education had given me a solid foundation in communication, this internship was the first time I had to apply those skills in a high-stakes corporate environment. Navigating unfamiliar languages and real-time customer concerns bridged the gap between casual interpersonal skills and professional adaptability. It also reshaped how I viewed corporate hierarchies, showing me that effective leadership fosters trust rather than fear.",
      "Reasoning — My early reluctance to engage with stakeholders stemmed from a fear of making mistakes in an unfamiliar setting, compounded by language barriers. However, stepping into those conversations proved that adaptability and active listening matter far more than linguistic perfection. By trusting us with real operational responsibilities, my manager created a safe environment to learn through action, demonstrating that managerial capability develops fastest when confronting ambiguity head-on.",
      "Reconstructing — Moving forward in my PGDM programme and future corporate roles, I will actively seek out responsibilities that stretch my comfort zone rather than waiting until I feel completely prepared. When faced with communication or language barriers, I will focus on clarity, composure, and rapid adaptation, carrying forward the collaborative leadership style my manager modelled for me."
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
      "Reporting — Following my three-month internship at The Muthoot Group, I transitioned back into an academic setting for my postgraduate management studies. While the classroom routine felt slower and more theoretical than the fast-paced rhythm of corporate work, I began studying core management subjects—most notably Financial Accounting and Managerial Economics—that directly mirrored the operational tasks I had handled during my internship.",
      "Responding — At first, I missed the energy and immediacy of working in a live business environment, finding traditional lectures somewhat dry by comparison. However, as the coursework progressed, my perspective shifted toward genuine curiosity and excitement. Seeing the concepts behind the tasks I had previously executed mechanically gave me a deep sense of satisfaction, especially since commerce and management were fields I had never expected to enjoy as a technology graduate.",
      "Relating — This transition highlighted the natural synergy between experiential learning and academic theory. During my internship, I learned what actions were required to support business performance; in the classroom, I began understanding why those processes existed. Recognizing links between my prior operational work and subjects like Financial Accounting and Managerial Economics made abstract theories concrete and personally relevant, bridging my undergraduate tech mindset with business fundamentals.",
      "Reasoning — Practical exposure without theoretical grounding often limits a professional to routine execution, whereas theory without context can feel disconnected from reality. Having experienced the real-world workflows at The Muthoot Group first, I had mental anchors to attach new academic frameworks to. This sequence accelerated my comprehension and turned potentially intimidating commerce subjects into engaging analytical puzzles.",
      "Reconstructing — To get the most out of my management education, I will intentionally map classroom theories back to real-world business operations and case studies. Rather than viewing lectures and fieldwork as separate phases, I will use academic frameworks to question and refine how business processes work, ensuring I develop both strategic understanding and practical execution skills."
    ]
  },
  {
    id: "reflection-3",
    title: "Reflection 3: Communication and Courage Under Pressure: Caligo Management Fest",
    paragraphs: [
      "Reporting — I participated in the Best Management Team event at Caligo, the management fest hosted by Marian Institute of Management, alongside my senior, Anfus Mohammed Rijas M, and my peers, Baibhava Patel and Caleb Shaji Varghese. After advancing through two nerve-racking preliminary rounds—including a split-pair challenge—we reached the semi-finals. In the first semi-final task, I had to guide my teammates to recreate a hidden pattern using only written clues, with no speaking or numbers allowed. After sending my first clue without mentioning the overall shape, the invigilator initially denied my request to send a second clue. Noting that the rules did not explicitly restrict the number of clues, I respectfully challenged the decision, received permission to send the follow-up clue, and helped our team finish the task first—even though our performance in the subsequent task fell short of our expectations.",
      "Responding — Throughout the early rounds, I felt intense self-doubt and worried that our team would be eliminated, making our qualification a genuine surprise. During the semi-final clue task, realizing I had omitted the most critical detail triggered immediate panic, followed by hesitation when the invigilator said no. Remembering my senior’s advice to speak up gave me the courage to advocate for our team. Although our weaker performance in the final task was disappointing, I left the competition feeling proud of our resilience and teamwork.",
      "Relating — This experience reinforced how critical assertive communication and mutual trust are in high-pressure team environments. It connected directly to my senior’s mentorship on speaking up constructively—a skill equally vital in corporate meetings and project teams where unspoken assumptions can derail outcomes. Furthermore, moving from self-doubt in the initial rounds to leading a breakthrough in the semi-finals showed me that perceived readiness rarely matches actual capability under pressure.",
      "Reasoning — Silence in ambiguous situations often leads to avoidable failure, whereas respectful, rule-aware advocacy can unlock solutions others overlook. Because the competition guidelines had not capped the number of written clues, politely questioning the invigilator’s initial refusal was both fair and decisive. At the same time, our uneven results across the two semi-final tasks demonstrated that competitive success depends on sustained adaptability, and that genuine effort holds value even when the final outcome is imperfect.",
      "Reconstructing — In future case competitions, group projects, and workplace collaborations, I will speak up promptly and respectfully whenever clarity or fairness is at stake, rather than letting hesitation hold me back. I will also trust my teammates’ capabilities during high-stress tasks, focus on communicating the most critical information first, and treat setbacks as constructive feedback rather than measures of failure."
    ],
    images: [
      { src: caligoTeam2, caption: "Best Management Team event at Caligo 2026" },
      { src: caligoTeam1, caption: "Caligo team at Marian Institute of Management" }
    ]
  },
  {
    id: "reflection-4",
    title: "Reflection 4: Bridging the Tech-Finance Divide: Mastering the Accounting Equation",
    paragraphs: [
      "Reporting — During my pre-PGDM internship at the Muthoot Group, my very first assignment was to analyse the investor presentation for the Q4 FY2026 financial results. Coming from a technical background, much of the financial terminology felt completely alien. While I managed to grasp a few concepts, I found myself puzzled by why total assets and total liabilities were identical. When I asked my manager about this, he simply smiled and explained that a balance sheet must always balance. Later, as my PGDM programme began, I started attending Financial Accounting lectures taught by Prof. Rahul, where we worked hands-on with journal entries, ledger postings, and trial balances.",
      "Responding — At the time of my internship, my analytical mind struggled to accept that assets and liabilities had to be equal. Based on the limited personal finance content I had consumed on YouTube, I assumed a healthy company should always have more assets than liabilities. Feeling out of my depth was slightly discouraging, especially because I have long admired Jamie Dimon, the CEO of JPMorgan Chase, for his command over finance and leadership, and I aspired to develop that same financial intuition. Looking back now, asking my manager why a balance sheet balances feels like a rather naive question, yet sitting in Prof. Rahul’s class and finally seeing the mechanics click brought a strong sense of relief and clarity.",
      "Relating — This experience highlighted the gap between my undergraduate tech mindset and the foundational logic of corporate finance. In software and systems, logic is linear and cause-and-effect driven, whereas accounting operates on a dual-aspect system where every resource (asset) is accounted for by its source of funding (liabilities and equity). Connecting my practical confusion during the Muthoot Group internship with the theoretical groundwork in Prof. Rahul’s sessions helped me realize that high-level executive thinking—like Jamie Dimon's—is built on mastering these fundamental mechanics first, rather than skipping straight to strategic analysis.",
      "Reasoning — The initial confusion stemmed from conflating everyday personal finance advice—where 'liabilities' simply mean bad debt—with corporate accounting principles, where liabilities and shareholders' equity represent the claims against a company's assets. Once I practiced recording journal entries, posting them to ledgers, and compiling a trial balance, the underlying structure became clear. The double-entry system ensures that every financial transaction has an equal and opposite effect, making a balanced sheet not a coincidence, but a mathematical certainty of accurate record-keeping.",
      "Reconstructing — Going forward, I will approach unfamiliar business subjects by focusing on their foundational frameworks before trying to interpret high-level reports. Rather than feeling intimidated when concepts do not immediately align with my tech background, I will break them down into their core mechanics—just as I did with journal entries and ledgers. In future internships and finance roles, I will use this double-entry perspective to read financial statements critically, ensuring I understand not just what a company owns, but how those assets are financed."
    ]
  },
  {
    id: "reflection-5",
    title: "Reflection 5: Redefining Discourse: Insights from Speak for India (Kerala Edition 26–27)",
    paragraphs: [
      "Reporting — On November 11, 2026, I had the opportunity to represent Muthoot Business School at the Federal Bank Speak for India (Kerala Edition 26–27) debate competition held at St. Albert’s College, Kochi. The topic assigned for my round was 'Kerala is a good place to live, but not to build a career in,' and I was tasked with speaking in favour of the motion. Surrounded by articulate participants from across the region, I presented structured arguments highlighting the state's high quality of life alongside its structural challenges in corporate scalability, industrial infrastructure, and talent retention.",
      "Responding — Before stepping onto the stage, my perception of debating was heavily shaped by prime-time television panels—like those on Asianet News—where multiple panellists talk over one another in heated, aggressive arguments. Experiencing the Speak for India format firsthand completely shifted my perspective. Instead of feeling pressured to out-shout an opponent, I felt invigorated by the composure and intellectual rigour in the room. Presenting my points calmly and listening to opposing viewpoints without hostility made the experience far more constructive and rewarding than I had anticipated.",
      "Relating — This event connected directly to my ongoing transition from a technical undergraduate background into management and leadership. In corporate settings, persuasive communication is rarely about winning an argument through volume; it is about structured reasoning, active listening, and executive presence. Speaking for the motion also resonated with real-world discussions I have encountered among peers in Kerala, many of whom love the state's social fabric and living standards yet look toward metro cities like Bengaluru or Chennai for career acceleration.",
      "Reasoning — A formal parliamentary or competitive debate thrives on clarity of thought, evidence, and poise rather than emotional confrontation. When speakers focus on dismantling an idea logically rather than attacking the person presenting it, the audience can evaluate the merits of both sides objectively. Arguing in favour of the motion required me to balance nuance with conviction—acknowledging Kerala’s strengths in healthcare, education, and liveability while clearly articulating the economic bottlenecks that push skilled graduates to migrate elsewhere for career growth.",
      "Reconstructing — In future presentations, case competitions, and managerial discussions, I will consciously separate assertive communication from aggression. I plan to structure my arguments with clear premises, real-world data, and measured delivery, allowing the strength of my reasoning to carry the point. Additionally, participating in platforms like Speak for India has reinforced the value of stepping outside academic routines to test my ideas in public forums, something I intend to pursue regularly throughout my PGDM journey."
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
