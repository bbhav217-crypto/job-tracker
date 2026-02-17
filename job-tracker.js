const routes = {
  '/': { title: 'Dashboard' },
  '/dashboard': { title: 'Dashboard' },
  '/saved': { title: 'Saved' },
  '/digest': { title: 'Digest' },
  '/settings': { title: 'Settings' },
  '/proof': { title: 'Proof' },
  '/jt/07-test': { title: 'Test Checklist' },
  '/jt/08-ship': { title: 'Ship' },
  '/jt/proof': { title: 'Proof & Submission' },
};

const TEST_CHECKLIST_ITEMS = [
  {
    id: 'prefs-persist',
    label: 'Preferences persist after refresh',
    tooltip: 'Set preferences in Settings, refresh page, verify they remain.',
  },
  {
    id: 'match-score-calc',
    label: 'Match score calculates correctly',
    tooltip: 'Set preferences, check job cards show match scores with correct color coding.',
  },
  {
    id: 'show-matches-toggle',
    label: '"Show only matches" toggle works',
    tooltip: 'Enable toggle, verify only jobs above threshold appear.',
  },
  {
    id: 'save-persist',
    label: 'Save job persists after refresh',
    tooltip: 'Save a job, refresh page, verify it remains saved.',
  },
  {
    id: 'apply-new-tab',
    label: 'Apply opens in new tab',
    tooltip: 'Click Apply button, verify job URL opens in new tab.',
  },
  {
    id: 'status-persist',
    label: 'Status update persists after refresh',
    tooltip: 'Change job status, refresh page, verify status remains.',
  },
  {
    id: 'status-filter',
    label: 'Status filter works correctly',
    tooltip: 'Filter by status, verify only matching jobs appear.',
  },
  {
    id: 'digest-generates',
    label: 'Digest generates top 10 by score',
    tooltip: 'Generate digest, verify top 10 jobs sorted by match score.',
  },
  {
    id: 'digest-persists',
    label: 'Digest persists for the day',
    tooltip: 'Generate digest, refresh page, verify same digest loads.',
  },
  {
    id: 'no-console-errors',
    label: 'No console errors on main pages',
    tooltip: 'Navigate through Dashboard, Saved, Digest, Settings. Check browser console for errors.',
  },
];

const JOBS = [
  {
    id: 1,
    title: 'SDE Intern',
    company: 'Amazon India',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Java', 'Data Structures', 'Algorithms', 'SQL'],
    source: 'LinkedIn',
    postedDaysAgo: 1,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.linkedin.com/jobs/view/amazon-sde-intern-bangalore-1',
    description:
      'Work with a team of experienced engineers on customer-facing services.\nContribute to designing, coding, and testing scalable features.\nGain exposure to distributed systems and AWS services.\nIdeal for final-year students with strong CS fundamentals.\nGood communication and problem-solving skills are expected.',
  },
  {
    id: 2,
    title: 'Graduate Engineer Trainee',
    company: 'Infosys',
    location: 'Mysuru',
    mode: 'Onsite',
    experience: 'Fresher',
    skills: ['Java', 'Python', 'Databases', 'OOP'],
    source: 'Naukri',
    postedDaysAgo: 3,
    salaryRange: '3–5 LPA',
    applyUrl: 'https://www.naukri.com/job-listings-infosys-graduate-engineer-trainee-mysore-2',
    description:
      'Undergo structured training on full-stack development and enterprise systems.\nWork on internal tools and client projects under senior guidance.\nRotate across technology stacks based on business needs.\nIdeal for 2024 graduates in CS, IT, or related fields.',
  },
  {
    id: 3,
    title: 'Junior Backend Developer',
    company: 'Razorpay',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: '1-3',
    skills: ['Node.js', 'PostgreSQL', 'REST APIs', 'Docker'],
    source: 'LinkedIn',
    postedDaysAgo: 2,
    salaryRange: '10–18 LPA',
    applyUrl: 'https://www.linkedin.com/jobs/view/razorpay-junior-backend-developer-3',
    description:
      'Build and maintain payment APIs used by thousands of merchants.\nCollaborate with product and design to ship reliable features.\nParticipate in code reviews and improve engineering standards.\nIdeal for engineers with prior backend experience in Node.js or similar.',
  },
  {
    id: 4,
    title: 'Frontend Intern',
    company: 'Freshworks',
    location: 'Chennai',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['JavaScript', 'React', 'HTML', 'CSS'],
    source: 'LinkedIn',
    postedDaysAgo: 0,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.linkedin.com/jobs/view/freshworks-frontend-intern-4',
    description:
      'Contribute to UI development for customer-facing SaaS products.\nWork closely with senior frontend engineers and designers.\nWrite clean, accessible, and maintainable React components.\nGreat opportunity for final-year students with strong JS fundamentals.',
  },
  {
    id: 5,
    title: 'QA Intern',
    company: 'Zoho',
    location: 'Chennai',
    mode: 'Onsite',
    experience: 'Fresher',
    skills: ['Manual Testing', 'Test Cases', 'Bug Reporting'],
    source: 'Naukri',
    postedDaysAgo: 5,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.naukri.com/job-listings-zoho-qa-intern-chennai-5',
    description:
      'Assist in functional and regression testing of web applications.\nWrite and execute detailed test cases and document issues.\nCollaborate with developers to understand features and reproduce bugs.\nSuitable for candidates interested in QA and product quality.',
  },
  {
    id: 6,
    title: 'Data Analyst Intern',
    company: 'Swiggy',
    location: 'Bengaluru',
    mode: 'Remote',
    experience: 'Fresher',
    skills: ['SQL', 'Excel', 'Python', 'Dashboards'],
    source: 'LinkedIn',
    postedDaysAgo: 4,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.linkedin.com/jobs/view/swiggy-data-analyst-intern-6',
    description:
      'Support analytics for operations and growth teams.\nWork on data cleaning, reporting, and basic exploratory analysis.\nPrepare dashboards and weekly performance summaries.\nIdeal for students with strong analytical and Excel/SQL skills.',
  },
  {
    id: 7,
    title: 'Java Developer (0-1)',
    company: 'TCS',
    location: 'Pune',
    mode: 'Onsite',
    experience: '0-1',
    skills: ['Java', 'Spring Boot', 'REST', 'Git'],
    source: 'Naukri',
    postedDaysAgo: 6,
    salaryRange: '3–5 LPA',
    applyUrl: 'https://www.naukri.com/job-listings-tcs-java-developer-pune-7',
    description:
      'Work on enterprise applications for global clients.\nDevelop and maintain backend services using Java and Spring Boot.\nParticipate in code reviews and follow secure coding practices.\nOpen to 0–1 year experienced candidates with good Java skills.',
  },
  {
    id: 8,
    title: 'Python Developer (Fresher)',
    company: 'Wipro',
    location: 'Hyderabad',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Python', 'Django', 'REST APIs'],
    source: 'Indeed',
    postedDaysAgo: 3,
    salaryRange: '3–5 LPA',
    applyUrl: 'https://in.indeed.com/viewjob-wipro-python-developer-hyderabad-8',
    description:
      'Assist in building and maintaining internal web tools.\nWork with senior developers on Django-based applications.\nImplement REST endpoints and integrate with third-party APIs.\nSuitable for freshers with solid Python fundamentals.',
  },
  {
    id: 9,
    title: 'React Developer (1-3)',
    company: 'Capgemini',
    location: 'Mumbai',
    mode: 'Hybrid',
    experience: '1-3',
    skills: ['React', 'TypeScript', 'Redux', 'CSS'],
    source: 'LinkedIn',
    postedDaysAgo: 2,
    salaryRange: '6–10 LPA',
    applyUrl: 'https://www.linkedin.com/jobs/view/capgemini-react-developer-mumbai-9',
    description:
      'Develop responsive frontends for enterprise dashboards.\nCollaborate with backend teams to integrate APIs.\nEnsure accessibility, performance, and code quality.\nIdeal for developers with 1–3 years of React experience.',
  },
  {
    id: 10,
    title: 'SDE Intern',
    company: 'PhonePe',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Java', 'Kotlin', 'Microservices'],
    source: 'LinkedIn',
    postedDaysAgo: 1,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.linkedin.com/jobs/view/phonepe-sde-intern-bangalore-10',
    description:
      'Work on high-scale payment systems with senior engineers.\nAssist in design, implementation, and testing of microservices.\nLearn modern engineering practices and observability tools.\nBest suited for final-year students with strong coding skills.',
  },
  {
    id: 11,
    title: 'Graduate Engineer Trainee',
    company: 'Cognizant',
    location: 'Kolkata',
    mode: 'Onsite',
    experience: 'Fresher',
    skills: ['Java', '.NET', 'Databases'],
    source: 'Naukri',
    postedDaysAgo: 8,
    salaryRange: '3–5 LPA',
    applyUrl: 'https://www.naukri.com/job-listings-cognizant-get-kolkata-11',
    description:
      'Participate in a structured onboarding program.\nGet exposure to multiple technology stacks and domains.\nWork on maintenance and enhancement projects with guidance.\nTargeted at 2023–24 graduates with good academic records.',
  },
  {
    id: 12,
    title: 'Junior Backend Developer',
    company: 'Juspay',
    location: 'Bengaluru',
    mode: 'Remote',
    experience: '1-3',
    skills: ['Java', 'Kotlin', 'PostgreSQL', 'Microservices'],
    source: 'LinkedIn',
    postedDaysAgo: 4,
    salaryRange: '10–18 LPA',
    applyUrl: 'https://www.linkedin.com/jobs/view/juspay-junior-backend-developer-12',
    description:
      'Contribute to payment authorization and routing services.\nFocus on correctness, latency, and reliability.\nCollaborate with a small, high-calibre engineering team.\nIdeal for backend engineers passionate about functional programming.',
  },
  {
    id: 13,
    title: 'Frontend Intern',
    company: 'CRED',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['React', 'Next.js', 'CSS-in-JS'],
    source: 'LinkedIn',
    postedDaysAgo: 0,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.linkedin.com/jobs/view/cred-frontend-intern-13',
    description:
      'Work on member-facing experiences with a design-first team.\nBuild pixel-perfect React components with strong attention to detail.\nPair with senior engineers to ship high-quality features.\nGreat fit for interns who care deeply about UI craft.',
  },
  {
    id: 14,
    title: 'QA Intern',
    company: 'Paytm',
    location: 'Noida',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Test Cases', 'Mobile Testing', 'Selenium'],
    source: 'Indeed',
    postedDaysAgo: 7,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://in.indeed.com/viewjob-paytm-qa-intern-noida-14',
    description:
      'Test FinTech mobile apps across devices and OS versions.\nLog and track issues using internal tools.\nWork closely with developers to validate fixes.\nIdeal for students interested in QA for consumer apps.',
  },
  {
    id: 15,
    title: 'Data Analyst Intern',
    company: 'Flipkart',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['SQL', 'Tableau', 'Python'],
    source: 'LinkedIn',
    postedDaysAgo: 3,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.linkedin.com/jobs/view/flipkart-data-analyst-intern-15',
    description:
      'Work with category and operations teams on analytic projects.\nBuild dashboards and automated reports for decision-making.\nPerform exploratory analysis on large data sets.\nSuitable for candidates with strong SQL and visualization skills.',
  },
  {
    id: 16,
    title: 'Java Developer (0-1)',
    company: 'Oracle India',
    location: 'Bengaluru',
    mode: 'Onsite',
    experience: '0-1',
    skills: ['Java', 'Spring', 'SQL'],
    source: 'Naukri',
    postedDaysAgo: 5,
    salaryRange: '6–10 LPA',
    applyUrl: 'https://www.naukri.com/job-listings-oracle-java-developer-16',
    description:
      'Contribute to development of enterprise database tools.\nFix bugs and implement minor enhancements.\nWork with senior engineers in an agile environment.\nOpen to freshers with internships or 0–1 year of experience.',
  },
  {
    id: 17,
    title: 'Python Developer (Fresher)',
    company: 'SAP Labs India',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Python', 'APIs', 'Cloud Basics'],
    source: 'Indeed',
    postedDaysAgo: 2,
    salaryRange: '3–5 LPA',
    applyUrl: 'https://in.indeed.com/viewjob-sap-python-developer-17',
    description:
      'Assist in developing internal automation scripts.\nIntegrate with cloud services and internal APIs.\nDocument solutions and handover to operations teams.\nGood for freshers interested in backend automation.',
  },
  {
    id: 18,
    title: 'React Developer (1-3)',
    company: 'Freshdesk Labs',
    location: 'Chennai',
    mode: 'Remote',
    experience: '1-3',
    skills: ['React', 'Hooks', 'SaaS UI'],
    source: 'LinkedIn',
    postedDaysAgo: 4,
    salaryRange: '6–10 LPA',
    applyUrl: 'https://www.linkedin.com/jobs/view/freshdesk-react-developer-18',
    description:
      'Develop and maintain UI modules for customer support tools.\nEnsure consistency with the design system and accessibility.\nCollaborate with PMs and designers on UX flows.\nIdeal for frontend engineers in early careers.',
  },
  {
    id: 19,
    title: 'SDE Intern',
    company: 'Razorpay',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Java', 'Go', 'Distributed Systems'],
    source: 'LinkedIn',
    postedDaysAgo: 6,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.linkedin.com/jobs/view/razorpay-sde-intern-19',
    description:
      'Shadow senior engineers on payment platform modules.\nHelp in writing services, tests, and internal tools.\nGain exposure to observability and production debugging.\nTargeted at strong problem solvers in final year.',
  },
  {
    id: 20,
    title: 'Graduate Engineer Trainee',
    company: 'Accenture India',
    location: 'Gurugram',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Java', 'Cloud Basics', 'SQL'],
    source: 'Naukri',
    postedDaysAgo: 1,
    salaryRange: '3–5 LPA',
    applyUrl: 'https://www.naukri.com/job-listings-accenture-get-gurugram-20',
    description:
      'Join cross-functional teams delivering projects to global clients.\nLearn standard delivery processes and tools.\nRotate across application development and support roles.\nBest for freshers willing to work across technologies.',
  },
  {
    id: 21,
    title: 'Junior Backend Developer',
    company: 'UrbanLedger Technologies',
    location: 'Bengaluru',
    mode: 'Remote',
    experience: '1-3',
    skills: ['Node.js', 'MongoDB', 'AWS'],
    source: 'Indeed',
    postedDaysAgo: 7,
    salaryRange: '6–10 LPA',
    applyUrl: 'https://in.indeed.com/viewjob-urbanledger-backend-developer-21',
    description:
      'Build transaction APIs for SME-focused fintech products.\nParticipate in designing database schemas and data flows.\nWork closely with founders on product roadmaps.\nIdeal for early-career engineers in startups.',
  },
  {
    id: 22,
    title: 'Frontend Intern',
    company: 'NovaStack Labs',
    location: 'Remote',
    mode: 'Remote',
    experience: 'Fresher',
    skills: ['React', 'Tailwind CSS', 'REST'],
    source: 'LinkedIn',
    postedDaysAgo: 4,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.linkedin.com/jobs/view/novastack-frontend-intern-22',
    description:
      'Help build dashboards for SaaS analytics.\nConvert Figma designs into functional components.\nLearn best practices for component reuse and state management.\nGreat for interns building a portfolio of production work.',
  },
  {
    id: 23,
    title: 'QA Intern',
    company: 'PixelRoute Systems',
    location: 'Pune',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Test Planning', 'API Testing', 'Postman'],
    source: 'Naukri',
    postedDaysAgo: 2,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.naukri.com/job-listings-pixelroute-qa-intern-23',
    description:
      'Own test coverage for specific modules in a logistics platform.\nDesign manual test scenarios and regression suites.\nWork with developers to clarify requirements and edge cases.\nOpen to final-year students from CS and related branches.',
  },
  {
    id: 24,
    title: 'Data Analyst Intern',
    company: 'InsightBay Analytics',
    location: 'Mumbai',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['SQL', 'Power BI', 'Statistics'],
    source: 'Indeed',
    postedDaysAgo: 9,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://in.indeed.com/viewjob-insightbay-analyst-intern-24',
    description:
      'Work with consulting teams on retail and e-commerce data.\nPrepare analytical reports and visualizations.\nAssist in building reusable data models.\nSuitable for freshers with strong quantitative skills.',
  },
  {
    id: 25,
    title: 'Java Developer (0-1)',
    company: 'TechMahindra',
    location: 'Hyderabad',
    mode: 'Onsite',
    experience: '0-1',
    skills: ['Java', 'Spring Boot', 'REST'],
    source: 'Naukri',
    postedDaysAgo: 3,
    salaryRange: '3–5 LPA',
    applyUrl: 'https://www.naukri.com/job-listings-techmahindra-java-developer-25',
    description:
      'Build and maintain components for telecom clients.\nFollow coding standards and internal review processes.\nWork with senior engineers on performance tuning.\nGood role for junior developers starting in enterprise IT.',
  },
  {
    id: 26,
    title: 'Python Developer (Fresher)',
    company: 'DataWeave Labs',
    location: 'Bengaluru',
    mode: 'Remote',
    experience: 'Fresher',
    skills: ['Python', 'Scrapy', 'APIs'],
    source: 'LinkedIn',
    postedDaysAgo: 1,
    salaryRange: '3–5 LPA',
    applyUrl: 'https://www.linkedin.com/jobs/view/dataweave-python-developer-26',
    description:
      'Implement and maintain web scrapers for retail data.\nEnsure robustness against site changes and blocking.\nWrite clean, well-documented Python code.\nIdeal for freshers interested in data platforms.',
  },
  {
    id: 27,
    title: 'React Developer (1-3)',
    company: 'ZestFlow Technologies',
    location: 'Remote',
    mode: 'Remote',
    experience: '1-3',
    skills: ['React', 'Redux', 'REST'],
    source: 'LinkedIn',
    postedDaysAgo: 5,
    salaryRange: '6–10 LPA',
    applyUrl: 'https://www.linkedin.com/jobs/view/zestflow-react-developer-27',
    description:
      'Build admin consoles and onboarding flows for B2B clients.\nIntegrate with backend APIs and manage complex state.\nCollaborate closely with UX on interaction patterns.\nBest for engineers who enjoy product-focused work.',
  },
  {
    id: 28,
    title: 'SDE Intern',
    company: 'CRED',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Go', 'Kubernetes', 'Microservices'],
    source: 'LinkedIn',
    postedDaysAgo: 2,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.linkedin.com/jobs/view/cred-sde-intern-28',
    description:
      'Assist in maintaining microservices that power rewards and offers.\nContribute to services under guidance of senior engineers.\nGain exposure to production observability and incident handling.\nIdeal for strong system-oriented interns.',
  },
  {
    id: 29,
    title: 'Graduate Engineer Trainee',
    company: 'LTI Mindtree',
    location: 'Chennai',
    mode: 'Onsite',
    experience: 'Fresher',
    skills: ['Java', 'SQL', 'Basic Frontend'],
    source: 'Naukri',
    postedDaysAgo: 6,
    salaryRange: '3–5 LPA',
    applyUrl: 'https://www.naukri.com/job-listings-ltimindtree-get-29',
    description:
      'Join as a trainee in enterprise application development.\nLearn delivery processes, documentation, and client communication.\nWork on enhancements and support activities initially.\nOpen to fresh graduates from CS and related disciplines.',
  },
  {
    id: 30,
    title: 'Junior Backend Developer',
    company: 'PhonePe',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: '1-3',
    skills: ['Java', 'Spring Boot', 'Kafka'],
    source: 'LinkedIn',
    postedDaysAgo: 3,
    salaryRange: '10–18 LPA',
    applyUrl: 'https://www.linkedin.com/jobs/view/phonepe-junior-backend-developer-30',
    description:
      'Implement and maintain wallet and transaction services.\nWork on performance, scalability, and fault tolerance.\nParticipate in design reviews and RFC discussions.\nIdeal for solid backend engineers with 1–3 years experience.',
  },
  {
    id: 31,
    title: 'Frontend Intern',
    company: 'CodeNest Digital',
    location: 'Remote',
    mode: 'Remote',
    experience: 'Fresher',
    skills: ['React', 'CSS', 'Testing Library'],
    source: 'Indeed',
    postedDaysAgo: 7,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://in.indeed.com/viewjob-codenest-frontend-intern-31',
    description:
      'Work on client-facing marketing websites and dashboards.\nConvert responsive designs into production-ready components.\nWrite basic tests for critical UI flows.\nGood for interns building experience in agency-style work.',
  },
  {
    id: 32,
    title: 'QA Intern',
    company: 'Zoho',
    location: 'Tenkasi',
    mode: 'Onsite',
    experience: 'Fresher',
    skills: ['Manual Testing', 'SQL', 'JIRA'],
    source: 'Naukri',
    postedDaysAgo: 4,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.naukri.com/job-listings-zoho-qa-intern-tenkasi-32',
    description:
      'Test SaaS modules used by global customers.\nCreate regression suites and sanity checklists.\nWork with product owners to validate acceptance criteria.\nIdeal for candidates looking to start a QA career.',
  },
  {
    id: 33,
    title: 'Data Analyst Intern',
    company: 'RupeeTrail Finance',
    location: 'Mumbai',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Excel', 'SQL', 'Reporting'],
    source: 'Indeed',
    postedDaysAgo: 2,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://in.indeed.com/viewjob-rupeetrail-analyst-intern-33',
    description:
      'Assist risk and collections teams with portfolio analytics.\nPrepare daily and weekly MIS reports.\nPerform variance analysis for key metrics.\nSuited for analytically strong commerce or engineering graduates.',
  },
  {
    id: 34,
    title: 'Java Developer (0-1)',
    company: 'IBM India',
    location: 'Noida',
    mode: 'Onsite',
    experience: '0-1',
    skills: ['Java', 'Spring', 'REST'],
    source: 'LinkedIn',
    postedDaysAgo: 8,
    salaryRange: '3–5 LPA',
    applyUrl: 'https://www.linkedin.com/jobs/view/ibm-java-developer-34',
    description:
      'Contribute to application development for enterprise clients.\nFix defects and implement small features under guidance.\nFollow IBM coding standards and documentation practices.\nGood entry point into large-scale enterprise projects.',
  },
  {
    id: 35,
    title: 'Python Developer (Fresher)',
    company: 'CloudLeaf Systems',
    location: 'Pune',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Python', 'Flask', 'REST'],
    source: 'LinkedIn',
    postedDaysAgo: 3,
    salaryRange: '3–5 LPA',
    applyUrl: 'https://www.linkedin.com/jobs/view/cloudleaf-python-developer-35',
    description:
      'Build small services for IoT and logistics tracking.\nIntegrate with internal and external APIs.\nWork in a small team with direct founder access.\nGreat for freshers looking for startup exposure.',
  },
  {
    id: 36,
    title: 'React Developer (1-3)',
    company: 'Freshworks',
    location: 'Chennai',
    mode: 'Hybrid',
    experience: '1-3',
    skills: ['React', 'TypeScript', 'Design Systems'],
    source: 'LinkedIn',
    postedDaysAgo: 1,
    salaryRange: '6–10 LPA',
    applyUrl: 'https://www.linkedin.com/jobs/view/freshworks-react-developer-36',
    description:
      'Implement UI for CRM and support products.\nEnsure adherence to internal design system and accessibility.\nParticipate in design reviews and UX discussions.\nIdeal for React engineers with SaaS experience.',
  },
  {
    id: 37,
    title: 'SDE Intern',
    company: 'Paytm',
    location: 'Noida',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Java', 'Spring Boot', 'MySQL'],
    source: 'LinkedIn',
    postedDaysAgo: 5,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.linkedin.com/jobs/view/paytm-sde-intern-37',
    description:
      'Assist in developing payment and recharge services.\nWrite and maintain backend components with supervision.\nLearn about observability and incident response.\nGood for interns interested in payments domain.',
  },
  {
    id: 38,
    title: 'Graduate Engineer Trainee',
    company: 'Wipro',
    location: 'Hyderabad',
    mode: 'Onsite',
    experience: 'Fresher',
    skills: ['Java', 'Testing', 'SQL'],
    source: 'Naukri',
    postedDaysAgo: 9,
    salaryRange: '3–5 LPA',
    applyUrl: 'https://www.naukri.com/job-listings-wipro-get-38',
    description:
      'Join large delivery teams serving global clients.\nStart with support and gradually move into development roles.\nGet exposure to both application and infrastructure sides.\nSuited for flexible, learning-focused freshers.',
  },
  {
    id: 39,
    title: 'Junior Backend Developer',
    company: 'Zoho',
    location: 'Chennai',
    mode: 'Onsite',
    experience: '1-3',
    skills: ['Java', 'C++', 'Databases'],
    source: 'LinkedIn',
    postedDaysAgo: 4,
    salaryRange: '6–10 LPA',
    applyUrl: 'https://www.linkedin.com/jobs/view/zoho-backend-developer-39',
    description:
      'Build backend components for multiple Zoho products.\nWork on performance optimisation and scalability.\nCollaborate with cross-functional product teams.\nIdeal for engineers with strong CS fundamentals.',
  },
  {
    id: 40,
    title: 'Frontend Intern',
    company: 'RupeeCart Labs',
    location: 'Bengaluru',
    mode: 'Remote',
    experience: 'Fresher',
    skills: ['React', 'Styled Components'],
    source: 'Indeed',
    postedDaysAgo: 2,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://in.indeed.com/viewjob-rupeecart-frontend-intern-40',
    description:
      'Support development of dashboards for a lending platform.\nImplement reusable UI components based on design specs.\nCollaborate with designers on interaction details.\nGood for interns who enjoy polished UI work.',
  },
  {
    id: 41,
    title: 'QA Intern',
    company: 'Flipkart',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Manual Testing', 'Automation Basics'],
    source: 'LinkedIn',
    postedDaysAgo: 1,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.linkedin.com/jobs/view/flipkart-qa-intern-41',
    description:
      'Test e-commerce flows across web and mobile surfaces.\nHelp maintain regression suites and sanity checklists.\nWork closely with product owners for release readiness.\nIdeal for QA-focused final-year students.',
  },
  {
    id: 42,
    title: 'Data Analyst Intern',
    company: 'Amazon India',
    location: 'Hyderabad',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['SQL', 'Excel', 'Data Visualization'],
    source: 'LinkedIn',
    postedDaysAgo: 0,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.linkedin.com/jobs/view/amazon-data-analyst-intern-42',
    description:
      'Support analytics for supply chain or marketplace teams.\nBuild and maintain dashboards for operational metrics.\nWork with large-scale datasets and internal tools.\nBest for analytically strong candidates with SQL knowledge.',
  },
  {
    id: 43,
    title: 'Java Developer (0-1)',
    company: 'Capgemini',
    location: 'Pune',
    mode: 'Onsite',
    experience: '0-1',
    skills: ['Java', 'Spring Boot', 'REST'],
    source: 'Naukri',
    postedDaysAgo: 6,
    salaryRange: '3–5 LPA',
    applyUrl: 'https://www.naukri.com/job-listings-capgemini-java-developer-43',
    description:
      'Develop components for banking and insurance clients.\nTake ownership of bug fixes and minor enhancements.\nFollow agile ceremonies and documentation practices.\nSuited for junior developers starting in services.',
  },
  {
    id: 44,
    title: 'Python Developer (Fresher)',
    company: 'InsightGrid Analytics',
    location: 'Gurugram',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Python', 'Pandas', 'APIs'],
    source: 'Indeed',
    postedDaysAgo: 3,
    salaryRange: '3–5 LPA',
    applyUrl: 'https://in.indeed.com/viewjob-insightgrid-python-developer-44',
    description:
      'Develop ETL scripts and reporting pipelines.\nIntegrate third-party APIs into analytics workflows.\nCollaborate with analysts on data quality improvements.\nGreat for freshers in data-heavy Python roles.',
  },
  {
    id: 45,
    title: 'React Developer (1-3)',
    company: 'Zoho',
    location: 'Chennai',
    mode: 'Onsite',
    experience: '1-3',
    skills: ['React', 'JavaScript', 'CSS'],
    source: 'LinkedIn',
    postedDaysAgo: 2,
    salaryRange: '6–10 LPA',
    applyUrl: 'https://www.linkedin.com/jobs/view/zoho-react-developer-45',
    description:
      'Build and maintain rich client-side interfaces.\nWork on performance improvements and UX refinement.\nCollaborate with backend teams to define contracts.\nIdeal for engineers with strong vanilla JS knowledge.',
  },
  {
    id: 46,
    title: 'SDE Intern',
    company: 'Freshworks',
    location: 'Chennai',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Java', 'Microservices', 'Cloud'],
    source: 'LinkedIn',
    postedDaysAgo: 4,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.linkedin.com/jobs/view/freshworks-sde-intern-46',
    description:
      'Help teams ship features across multiple product lines.\nParticipate in grooming, design, and implementation discussions.\nWrite tested, maintainable code with senior guidance.\nBest for interns looking for broad SaaS exposure.',
  },
  {
    id: 47,
    title: 'Graduate Engineer Trainee',
    company: 'Infosys',
    location: 'Pune',
    mode: 'Onsite',
    experience: 'Fresher',
    skills: ['Java', 'Testing', 'DBMS'],
    source: 'Naukri',
    postedDaysAgo: 7,
    salaryRange: '3–5 LPA',
    applyUrl: 'https://www.naukri.com/job-listings-infosys-get-pune-47',
    description:
      'Undergo training and be deployed to project teams.\nWork on maintenance, support, or development tasks.\nFollow internal quality and documentation standards.\nGood for freshers wanting structured growth.',
  },
  {
    id: 48,
    title: 'Junior Backend Developer',
    company: 'CRED',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: '1-3',
    skills: ['Java', 'Kotlin', 'PostgreSQL'],
    source: 'LinkedIn',
    postedDaysAgo: 1,
    salaryRange: '10–18 LPA',
    applyUrl: 'https://www.linkedin.com/jobs/view/cred-junior-backend-developer-48',
    description:
      'Own backend services for rewards, offers, or growth experiments.\nEmphasis on reliability, latency, and observability.\nWork with experienced engineers in small squads.\nGreat for engineers who enjoy ownership.',
  },
  {
    id: 49,
    title: 'Frontend Intern',
    company: 'NovaStack Labs',
    location: 'Remote',
    mode: 'Remote',
    experience: 'Fresher',
    skills: ['React', 'Figma to Code'],
    source: 'LinkedIn',
    postedDaysAgo: 5,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.linkedin.com/jobs/view/novastack-frontend-intern-49',
    description:
      'Implement UI for analytics and admin consoles.\nFollow spacing, typography, and color tokens consistently.\nPair with designers for interaction details.\nGood fit for design-sensitive frontend interns.',
  },
  {
    id: 50,
    title: 'QA Intern',
    company: 'Razorpay',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['API Testing', 'Automation Basics', 'Postman'],
    source: 'LinkedIn',
    postedDaysAgo: 2,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.linkedin.com/jobs/view/razorpay-qa-intern-50',
    description:
      'Test payment flows and partner integrations.\nCreate detailed bug reports with reproducible steps.\nWork with engineers to automate high-value scenarios.\nGreat for QA interns who like technical depth.',
  },
  {
    id: 51,
    title: 'Data Analyst Intern',
    company: 'Cognizant',
    location: 'Chennai',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Excel', 'SQL', 'Power BI'],
    source: 'Naukri',
    postedDaysAgo: 6,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.naukri.com/job-listings-cognizant-data-analyst-intern-51',
    description:
      'Support analytics needs for healthcare and BFSI clients.\nCreate dashboards and standard reports.\nAssist senior analysts in data validation tasks.\nGood for freshers exploring analytics in services.',
  },
  {
    id: 52,
    title: 'Java Developer (0-1)',
    company: 'Accenture India',
    location: 'Mumbai',
    mode: 'Hybrid',
    experience: '0-1',
    skills: ['Java', 'Spring', 'REST'],
    source: 'Indeed',
    postedDaysAgo: 3,
    salaryRange: '3–5 LPA',
    applyUrl: 'https://in.indeed.com/viewjob-accenture-java-developer-52',
    description:
      'Join application development teams for enterprise clients.\nWork on enhancements, bug fixes, and minor projects.\nLearn delivery and quality processes in large programs.\nSuited to juniors comfortable with client-facing work.',
  },
  {
    id: 53,
    title: 'Python Developer (Fresher)',
    company: 'RupeeTrail Finance',
    location: 'Mumbai',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Python', 'APIs', 'Pandas'],
    source: 'Indeed',
    postedDaysAgo: 4,
    salaryRange: '3–5 LPA',
    applyUrl: 'https://in.indeed.com/viewjob-rupeetrail-python-developer-53',
    description:
      'Build internal tooling for credit and risk teams.\nAutomate recurring data pulls and report generation.\nCollaborate with analysts on feature requirements.\nIdeal for freshers in FinTech data roles.',
  },
  {
    id: 54,
    title: 'React Developer (1-3)',
    company: 'UrbanLedger Technologies',
    location: 'Bengaluru',
    mode: 'Remote',
    experience: '1-3',
    skills: ['React', 'Redux Toolkit', 'REST'],
    source: 'LinkedIn',
    postedDaysAgo: 2,
    salaryRange: '6–10 LPA',
    applyUrl: 'https://www.linkedin.com/jobs/view/urbanledger-react-developer-54',
    description:
      'Own UI for merchant onboarding and transaction views.\nFocus on clarity, performance, and error handling.\nWork on a modern React stack with hooks and state libraries.\nBest for early-career frontend engineers.',
  },
  {
    id: 55,
    title: 'SDE Intern',
    company: 'Flipkart',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Java', 'Data Structures', 'System Design Basics'],
    source: 'LinkedIn',
    postedDaysAgo: 1,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.linkedin.com/jobs/view/flipkart-sde-intern-55',
    description:
      'Join a team working on search, pricing, or logistics.\nWrite code for high-traffic paths with mentorship.\nLearn how large-scale e-commerce systems operate.\nGood for strong problem solvers in their final year.',
  },
  {
    id: 56,
    title: 'Graduate Engineer Trainee',
    company: 'TCS',
    location: 'Ahmedabad',
    mode: 'Onsite',
    experience: 'Fresher',
    skills: ['Java', 'Testing', 'SQL'],
    source: 'Naukri',
    postedDaysAgo: 8,
    salaryRange: '3–5 LPA',
    applyUrl: 'https://www.naukri.com/job-listings-tcs-get-ahmedabad-56',
    description:
      'Be part of teams delivering IT solutions to enterprise clients.\nStart with support and move into development based on performance.\nFollow internal training and certification paths.\nSuited for freshers comfortable with process-driven work.',
  },
  {
    id: 57,
    title: 'Junior Backend Developer',
    company: 'Juspay',
    location: 'Bengaluru',
    mode: 'Remote',
    experience: '1-3',
    skills: ['Java', 'Functional Programming', 'PostgreSQL'],
    source: 'LinkedIn',
    postedDaysAgo: 5,
    salaryRange: '10–18 LPA',
    applyUrl: 'https://www.linkedin.com/jobs/view/juspay-junior-backend-developer-57',
    description:
      'Work on critical payment decisioning services.\nEmphasis on correctness and formal reasoning.\nCollaborate with a small team of experienced engineers.\nIdeal for engineers who enjoy deep technical work.',
  },
  {
    id: 58,
    title: 'Frontend Intern',
    company: 'PixelRoute Systems',
    location: 'Pune',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['React', 'TypeScript', 'CSS'],
    source: 'Naukri',
    postedDaysAgo: 6,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.naukri.com/job-listings-pixelroute-frontend-intern-58',
    description:
      'Help build internal tools for logistics operations.\nWrite React components with a focus on clarity and reuse.\nCollaborate with backend engineers to define contracts.\nGood for interns interested in B2B product development.',
  },
  {
    id: 59,
    title: 'QA Intern',
    company: 'TechMahindra',
    location: 'Hyderabad',
    mode: 'Onsite',
    experience: 'Fresher',
    skills: ['Manual Testing', 'Test Planning'],
    source: 'Indeed',
    postedDaysAgo: 3,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://in.indeed.com/viewjob-techmahindra-qa-intern-59',
    description:
      'Support QA activities for telecom and enterprise clients.\nExecute regression suites and sanity checklists.\nReport issues clearly with steps and impact.\nSuited for detail-oriented QA aspirants.',
  },
  {
    id: 60,
    title: 'Data Analyst Intern',
    company: 'UrbanLedger Technologies',
    location: 'Bengaluru',
    mode: 'Remote',
    experience: 'Fresher',
    skills: ['SQL', 'Excel', 'Dashboards'],
    source: 'LinkedIn',
    postedDaysAgo: 7,
    salaryRange: '₹15k–₹40k/month Internship',
    applyUrl: 'https://www.linkedin.com/jobs/view/urbanledger-data-analyst-intern-60',
    description:
      'Analyse merchant transaction data and performance.\nHelp design dashboards for growth and risk teams.\nWork closely with product and business stakeholders.\nGreat for freshers with a mix of tech and business interest.',
  },
];

const STORAGE_KEY_SAVED = 'jn_saved_jobs';
const STORAGE_KEY_PREFS = 'jobTrackerPreferences';
const STORAGE_KEY_TEST_CHECKLIST = 'jn_test_checklist';
const STORAGE_KEY_PROOF_LINKS = 'jn_proof_links';

function getCurrentPath() {
  const hash = window.location.hash || '#/dashboard';
  const path = hash.replace(/^#/, '');
  return routes[path] ? path : '/dashboard';
}

function loadSavedJobIds() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_SAVED);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveJobIds(ids) {
  window.localStorage.setItem(STORAGE_KEY_SAVED, JSON.stringify(ids));
}

function toggleSavedJob(id) {
  const current = loadSavedJobIds();
  const exists = current.includes(id);
  const next = exists ? current.filter((v) => v !== id) : current.concat(id);
  saveJobIds(next);
  return next;
}

function loadPreferences() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_PREFS);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function savePreferences(prefs) {
  window.localStorage.setItem(STORAGE_KEY_PREFS, JSON.stringify(prefs));
}

function loadTestChecklist() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_TEST_CHECKLIST);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function saveTestChecklist(checklist) {
  window.localStorage.setItem(STORAGE_KEY_TEST_CHECKLIST, JSON.stringify(checklist));
}

function getTestChecklistStatus() {
  const checklist = loadTestChecklist();
  const passed = TEST_CHECKLIST_ITEMS.filter((item) => checklist[item.id] === true).length;
  return {
    passed,
    total: TEST_CHECKLIST_ITEMS.length,
    allPassed: passed === TEST_CHECKLIST_ITEMS.length,
    checklist,
  };
}

function loadProofLinks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_PROOF_LINKS);
    if (!raw) return { lovable: '', github: '', live: '' };
    const parsed = JSON.parse(raw);
    return {
      lovable: parsed.lovable || '',
      github: parsed.github || '',
      live: parsed.live || '',
    };
  } catch {
    return { lovable: '', github: '', live: '' };
  }
}

function saveProofLinks(links) {
  window.localStorage.setItem(
    STORAGE_KEY_PROOF_LINKS,
    JSON.stringify({
      lovable: links.lovable || '',
      github: links.github || '',
      live: links.live || '',
    }),
  );
}

function isValidUrl(value) {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function getProjectStatus() {
  const testStatus = getTestChecklistStatus();
  const proof = loadProofLinks();
  const allLinksProvided =
    isValidUrl(proof.lovable) && isValidUrl(proof.github) && isValidUrl(proof.live);

  let status = 'Not Started';

  const anyActivity =
    testStatus.passed > 0 ||
    !!proof.lovable ||
    !!proof.github ||
    !!proof.live;

  if (anyActivity) {
    status = 'In Progress';
  }

  const shipped = testStatus.allPassed && allLinksProvided;
  if (shipped) {
    status = 'Shipped';
  }

  return {
    status,
    shipped,
    allLinksProvided,
    allTestsPassed: testStatus.allPassed,
    testsPassed: testStatus.passed,
    testsTotal: testStatus.total,
  };
}

function calculateMatchScore(job, prefs) {
  if (!prefs) return 0;

  let score = 0;

  const roleKeywords = (prefs.roleKeywords || '')
    .split(',')
    .map((k) => k.trim().toLowerCase())
    .filter((k) => k.length > 0);

  if (roleKeywords.length > 0) {
    const titleLower = job.title.toLowerCase();
    const descLower = job.description.toLowerCase();

    roleKeywords.forEach((keyword) => {
      if (titleLower.includes(keyword)) {
        score += 25;
      }
      if (descLower.includes(keyword)) {
        score += 15;
      }
    });
  }

  const preferredLocations = prefs.preferredLocations || [];
  if (preferredLocations.length > 0 && preferredLocations.includes(job.location)) {
    score += 15;
  }

  const preferredMode = prefs.preferredMode || [];
  if (preferredMode.length > 0 && preferredMode.includes(job.mode)) {
    score += 10;
  }

  if (prefs.experienceLevel && job.experience === prefs.experienceLevel) {
    score += 10;
  }

  const userSkills = (prefs.skills || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter((s) => s.length > 0);

  if (userSkills.length > 0) {
    const jobSkillsLower = job.skills.map((s) => s.toLowerCase());
    const hasMatch = userSkills.some((skill) =>
      jobSkillsLower.some((js) => js.includes(skill) || skill.includes(js))
    );
    if (hasMatch) {
      score += 15;
    }
  }

  if (job.postedDaysAgo <= 2) {
    score += 5;
  }

  if (job.source === 'LinkedIn') {
    score += 5;
  }

  return Math.min(score, 100);
}

function extractSalaryNumber(salaryRange) {
  if (!salaryRange) return 0;
  const match = salaryRange.match(/(\d+)\s*[–-]\s*(\d+)/);
  if (match) {
    return parseInt(match[1], 10);
  }
  const singleMatch = salaryRange.match(/(\d+)/);
  if (singleMatch) {
    return parseInt(singleMatch[1], 10);
  }
  return 0;
}

function getTodayDateString() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatDateForDisplay(dateString) {
  const date = new Date(dateString + 'T00:00:00');
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

function generateDigest() {
  const prefs = loadPreferences();
  if (!prefs) {
    return null;
  }

  let jobsWithScores = JOBS.map((job) => ({
    ...job,
    matchScore: calculateMatchScore(job, prefs),
  }));

  jobsWithScores = jobsWithScores
    .filter((job) => job.matchScore > 0)
    .sort((a, b) => {
      if (b.matchScore !== a.matchScore) {
        return b.matchScore - a.matchScore;
      }
      return a.postedDaysAgo - b.postedDaysAgo;
    })
    .slice(0, 10);

  return jobsWithScores.length > 0 ? jobsWithScores : null;
}

function saveDigest(digest, dateString) {
  const key = `jobTrackerDigest_${dateString}`;
  window.localStorage.setItem(key, JSON.stringify({
    date: dateString,
    jobs: digest,
    generatedAt: new Date().toISOString(),
  }));
}

function loadDigest(dateString) {
  try {
    const key = `jobTrackerDigest_${dateString}`;
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed.jobs || null;
  } catch {
    return null;
  }
}

function formatDigestForText(jobs, dateString) {
  const dateDisplay = formatDateForDisplay(dateString);
  let text = `Top 10 Jobs For You — 9AM Digest\n${dateDisplay}\n\n`;

  jobs.forEach((job, index) => {
    text += `${index + 1}. ${job.title}\n`;
    text += `   Company: ${job.company}\n`;
    text += `   Location: ${job.location} • ${job.mode}\n`;
    text += `   Experience: ${job.experience}\n`;
    text += `   Match Score: ${job.matchScore}\n`;
    text += `   Apply: ${job.applyUrl}\n\n`;
  });

  text += 'This digest was generated based on your preferences.\n';
  return text;
}

function copyDigestToClipboard(jobs, dateString) {
  const text = formatDigestForText(jobs, dateString);
  navigator.clipboard.writeText(text).then(() => {
    alert('Digest copied to clipboard!');
  }).catch(() => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    alert('Digest copied to clipboard!');
  });
}

function createEmailDraft(jobs, dateString) {
  const dateDisplay = formatDateForDisplay(dateString);
  const subject = encodeURIComponent('My 9AM Job Digest');
  const body = encodeURIComponent(formatDigestForText(jobs, dateString));
  window.location.href = `mailto:?subject=${subject}&body=${body}`;
}

function getFilters() {
  const keywordInput = document.getElementById('jn-filter-keyword');
  const locationSelect = document.getElementById('jn-filter-location');
  const modeSelect = document.getElementById('jn-filter-mode');
  const expSelect = document.getElementById('jn-filter-experience');
  const sourceSelect = document.getElementById('jn-filter-source');
  const sortSelect = document.getElementById('jn-filter-sort');
  const showMatchesToggle = document.getElementById('jn-show-matches-toggle');

  return {
    keyword: keywordInput ? keywordInput.value.trim().toLowerCase() : '',
    location: locationSelect ? locationSelect.value : '',
    mode: modeSelect ? modeSelect.value : '',
    experience: expSelect ? expSelect.value : '',
    source: sourceSelect ? sourceSelect.value : '',
    sort: sortSelect ? sortSelect.value : 'latest',
    showMatchesOnly: showMatchesToggle ? showMatchesToggle.classList.contains('jn-toggle--active') : false,
  };
}

function applyFilters(jobs) {
  const filters = getFilters();
  const prefs = loadPreferences();
  const minMatchScore = prefs ? (prefs.minMatchScore || 40) : 0;

  let result = jobs.slice();

  if (filters.keyword) {
    result = result.filter((job) => {
      const text = `${job.title} ${job.company}`.toLowerCase();
      return text.includes(filters.keyword);
    });
  }

  if (filters.location) {
    result = result.filter((job) => job.location === filters.location);
  }

  if (filters.mode) {
    result = result.filter((job) => job.mode === filters.mode);
  }

  if (filters.experience) {
    result = result.filter((job) => job.experience === filters.experience);
  }

  if (filters.source) {
    result = result.filter((job) => job.source === filters.source);
  }

  if (prefs) {
    result = result.map((job) => ({
      ...job,
      matchScore: calculateMatchScore(job, prefs),
    }));

    if (filters.showMatchesOnly) {
      result = result.filter((job) => job.matchScore >= minMatchScore);
    }
  } else {
    result = result.map((job) => ({
      ...job,
      matchScore: 0,
    }));
  }

  if (filters.sort === 'latest') {
    result.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
  } else if (filters.sort === 'oldest') {
    result.sort((a, b) => b.postedDaysAgo - a.postedDaysAgo);
  } else if (filters.sort === 'match') {
    result.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
  } else if (filters.sort === 'salary') {
    result.sort((a, b) => extractSalaryNumber(b.salaryRange) - extractSalaryNumber(a.salaryRange));
  }

  return result;
}

function uniqueValues(key) {
  const values = Array.from(new Set(JOBS.map((job) => job[key]))).sort();
  return values;
}

function buildFilterBar() {
  const container = document.getElementById('jn-filters');
  if (!container) return;

  const locations = uniqueValues('location');
  const modes = uniqueValues('mode');
  const experiences = uniqueValues('experience');
  const sources = uniqueValues('source');
  const prefs = loadPreferences();

  let bannerHtml = '';
  if (!prefs) {
    bannerHtml = `
      <div class="jn-prefs-banner">
        <div class="jn-prefs-banner__text">
          <strong>Set your preferences to activate intelligent matching.</strong>
        </div>
        <a href="#/settings" class="btn btn--primary btn--small">Go to Settings</a>
      </div>
    `;
  }

  container.innerHTML = `
    ${bannerHtml}
    <div class="jn-filters-card">
      <div class="jn-filters-grid">
        <div class="jn-filter-field">
          <label class="jn-filter-label" for="jn-filter-keyword">Keyword</label>
          <input id="jn-filter-keyword" class="jn-filter-input" type="text" placeholder="Search by title or company" />
        </div>
        <div class="jn-filter-field">
          <label class="jn-filter-label" for="jn-filter-location">Location</label>
          <select id="jn-filter-location" class="jn-filter-select">
            <option value="">All locations</option>
            ${locations.map((loc) => `<option value="${loc}">${loc}</option>`).join('')}
          </select>
        </div>
        <div class="jn-filter-field">
          <label class="jn-filter-label" for="jn-filter-mode">Mode</label>
          <select id="jn-filter-mode" class="jn-filter-select">
            <option value="">All modes</option>
            ${modes.map((mode) => `<option value="${mode}">${mode}</option>`).join('')}
          </select>
        </div>
        <div class="jn-filter-field">
          <label class="jn-filter-label" for="jn-filter-experience">Experience</label>
          <select id="jn-filter-experience" class="jn-filter-select">
            <option value="">All levels</option>
            ${experiences.map((exp) => `<option value="${exp}">${exp}</option>`).join('')}
          </select>
        </div>
        <div class="jn-filter-field">
          <label class="jn-filter-label" for="jn-filter-source">Source</label>
          <select id="jn-filter-source" class="jn-filter-select">
            <option value="">All sources</option>
            ${sources.map((s) => `<option value="${s}">${s}</option>`).join('')}
          </select>
        </div>
        <div class="jn-filter-field">
          <label class="jn-filter-label" for="jn-filter-sort">Sort</label>
          <select id="jn-filter-sort" class="jn-filter-select">
            <option value="latest">Latest</option>
            <option value="oldest">Oldest</option>
            <option value="match">Match Score</option>
            <option value="salary">Salary</option>
          </select>
        </div>
      </div>
      ${prefs ? `
        <div class="jn-toggle-wrapper">
          <div class="jn-toggle" id="jn-show-matches-toggle">
            <div class="jn-toggle__thumb"></div>
          </div>
          <label for="jn-show-matches-toggle" style="cursor: pointer;">
            Show only jobs above my threshold (${prefs.minMatchScore || 40}+)
          </label>
        </div>
      ` : ''}
    </div>
  `;

  const inputs = container.querySelectorAll('input, select');
  inputs.forEach((el) => {
    el.addEventListener('input', renderDashboardJobs);
    el.addEventListener('change', renderDashboardJobs);
  });

  const toggle = document.getElementById('jn-show-matches-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('jn-toggle--active');
      renderDashboardJobs();
    });
  }
}

function formatPostedDaysAgo(days) {
  if (days === 0) return 'Today';
  if (days === 1) return '1 day ago';
  return `${days} days ago`;
}

function openJobModal(job) {
  const existing = document.getElementById('jn-modal-root');
  if (existing) {
    existing.remove();
  }

  const prefs = loadPreferences();
  const matchScore = prefs ? calculateMatchScore(job, prefs) : 0;
  const showMatchScore = prefs && matchScore > 0;
  const matchBadgeClass = showMatchScore ? getMatchScoreBadgeClass(matchScore) : '';

  const backdrop = document.createElement('div');
  backdrop.id = 'jn-modal-root';
  backdrop.className = 'jn-modal-backdrop';

  backdrop.innerHTML = `
    <div class="jn-modal" role="dialog" aria-modal="true">
      <div class="jn-modal__header">
        <div>
          <div class="jn-modal__title">${job.title}</div>
          <div class="jn-job-company">${job.company} • ${job.location} • ${job.mode}</div>
          ${showMatchScore ? `<div class="mt-xs"><span class="jn-badge jn-badge--match-score ${matchBadgeClass}">Match Score: ${matchScore}</span></div>` : ''}
        </div>
        <button class="jn-modal__close" aria-label="Close">&times;</button>
      </div>
      <div class="jn-modal__body">
        <div class="mb-md">
          <div class="jn-modal__section-title">Role overview</div>
          <p>${job.description.replace(/\n/g, '<br>')}</p>
        </div>
        <div>
          <div class="jn-modal__section-title">Skills</div>
          <div class="jn-modal__skills">
            ${job.skills.map((s) => `<span class="jn-skill-pill">${s}</span>`).join('')}
          </div>
        </div>
      </div>
      <div class="jn-job-actions mt-md">
        <button class="btn btn--secondary" data-modal-action="close">Close</button>
        <button class="btn btn--primary" data-modal-action="apply">Apply</button>
      </div>
    </div>
  `;

  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) {
      backdrop.remove();
    }
  });

  const closeButtonsHandler = (event) => {
    const action = event.target.getAttribute('data-modal-action');
    if (action === 'close') {
      backdrop.remove();
    }
    if (action === 'apply') {
      window.open(job.applyUrl, '_blank');
    }
  };

  backdrop.addEventListener('click', (event) => {
    if (event.target.classList.contains('jn-modal__close')) {
      backdrop.remove();
    }
  });

  backdrop.querySelector('.jn-modal')?.addEventListener('click', (event) => {
    const target = event.target;
    if (target instanceof HTMLElement && target.hasAttribute('data-modal-action')) {
      closeButtonsHandler(event);
    }
  });

  document.body.appendChild(backdrop);
}

function getMatchScoreBadgeClass(score) {
  if (score >= 80) return 'jn-badge--match-high';
  if (score >= 60) return 'jn-badge--match-medium';
  if (score >= 40) return 'jn-badge--match-neutral';
  return 'jn-badge--match-low';
}

function renderJobs(jobs, savedIds) {
  const listEl = document.getElementById('jn-job-list');
  if (!listEl) return;

  const prefs = loadPreferences();
  const filters = getFilters();

  if (!jobs.length) {
    const emptyMessage = filters.showMatchesOnly && prefs
      ? 'No roles match your criteria. Adjust filters or lower threshold.'
      : 'No roles match your view yet. Adjust your filters or check back soon. New roles will appear here as they are added.';
    listEl.innerHTML = `
      <div class="jn-empty-state-premium">
        <div class="jn-empty-state-premium__title">No roles match your view yet</div>
        <p class="jn-empty-state-premium__text">
          ${emptyMessage}
        </p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = `
    <div class="jn-jobs-grid">
      ${jobs
        .map((job) => {
          const isSaved = savedIds.includes(job.id);
          const freshBadge = job.postedDaysAgo <= 2;
          const matchScore = job.matchScore || 0;
          const showMatchScore = prefs && matchScore > 0;
          const matchBadgeClass = showMatchScore ? getMatchScoreBadgeClass(matchScore) : '';
          return `
            <article class="jn-job-card">
              <div class="jn-job-card__header">
                <div>
                  <div class="jn-job-title">${job.title}</div>
                  <div class="jn-job-company">${job.company}</div>
                </div>
                <div class="jn-job-badges">
                  <span class="jn-badge jn-badge--source">${job.source}</span>
                  ${freshBadge ? '<span class="jn-badge jn-badge--fresh">New</span>' : ''}
                  ${showMatchScore ? `<span class="jn-badge jn-badge--match-score ${matchBadgeClass}">Match: ${matchScore}</span>` : ''}
                </div>
              </div>
              <div class="jn-job-meta">
                <span class="jn-job-meta__pill">${job.location} • ${job.mode}</span>
                <span class="jn-job-meta__pill">Experience: ${job.experience}</span>
                <span class="jn-job-meta__pill">Compensation: ${job.salaryRange}</span>
                <span class="jn-job-meta__pill">${formatPostedDaysAgo(job.postedDaysAgo)}</span>
              </div>
              <div class="jn-job-actions">
                <button class="btn btn--secondary btn--small" data-action="view" data-id="${job.id}">View</button>
                <button class="btn btn--secondary btn--small" data-action="save" data-id="${job.id}">
                  ${isSaved ? 'Saved' : 'Save'}
                </button>
                <button class="btn btn--primary btn--small" data-action="apply" data-id="${job.id}">Apply</button>
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
  `;

  listEl.querySelectorAll('button[data-action]').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      const target = event.currentTarget;
      if (!(target instanceof HTMLElement)) return;
      const action = target.getAttribute('data-action');
      const idValue = target.getAttribute('data-id');
      if (!idValue) return;
      const id = Number(idValue);
      const job = JOBS.find((j) => j.id === id);
      if (!job) return;

      if (action === 'view') {
        openJobModal(job);
      }
      if (action === 'apply') {
        window.open(job.applyUrl, '_blank');
      }
      if (action === 'save') {
        const nextSaved = toggleSavedJob(id);
        renderDashboardJobs();
        if (getCurrentPath() === '/saved') {
          renderSavedJobs();
        }
      }
    });
  });
}

function renderDashboardJobs() {
  const jobs = applyFilters(JOBS);
  const savedIds = loadSavedJobIds();
  renderJobs(jobs, savedIds);
}

function renderSavedJobs() {
  const savedIds = loadSavedJobIds();
  const listEl = document.getElementById('jn-job-list');
  const filtersEl = document.getElementById('jn-filters');

  if (filtersEl) {
    filtersEl.innerHTML = '';
  }

  if (!listEl) return;

  const savedJobs = JOBS.filter((job) => savedIds.includes(job.id));

  if (!savedJobs.length) {
    listEl.innerHTML = `
      <div class="jn-empty-state-premium">
        <div class="jn-empty-state-premium__title">You haven’t saved any roles yet</div>
        <p class="jn-empty-state-premium__text">
          When you mark a role as Saved, it will appear here for quick review.
        </p>
        <button class="btn btn--primary btn--small" id="jn-empty-browse">
          Browse active roles
        </button>
      </div>
    `;
    const browseBtn = document.getElementById('jn-empty-browse');
    if (browseBtn) {
      browseBtn.addEventListener('click', () => {
        window.location.hash = '#/dashboard';
      });
    }
    return;
  }

  const prefs = loadPreferences();
  let jobsWithScores = savedJobs;
  
  if (prefs) {
    jobsWithScores = savedJobs.map((job) => ({
      ...job,
      matchScore: calculateMatchScore(job, prefs),
    }));
  } else {
    jobsWithScores = savedJobs.map((job) => ({
      ...job,
      matchScore: 0,
    }));
  }

  const jobsSorted = jobsWithScores.slice().sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
  renderJobs(jobsSorted, savedIds);
}

function renderPlaceholder(title) {
  const titleEl = document.getElementById('jn-page-title');
  const subtextEl = document.getElementById('jn-page-subtext');
  const filtersEl = document.getElementById('jn-filters');
  const listEl = document.getElementById('jn-job-list');

  if (titleEl) titleEl.textContent = title;
  if (subtextEl) {
    subtextEl.textContent = 'This section will be built in the next step.';
  }
  if (filtersEl) filtersEl.innerHTML = '';
  if (listEl) listEl.innerHTML = '';
}

function renderTestChecklist() {
  const titleEl = document.getElementById('jn-page-title');
  const subtextEl = document.getElementById('jn-page-subtext');
  const filtersEl = document.getElementById('jn-filters');
  const listEl = document.getElementById('jn-job-list');

  if (titleEl) titleEl.textContent = 'Test Checklist';
  if (subtextEl) {
    subtextEl.textContent = 'Verify all functionality before shipping. All tests must pass.';
  }
  if (filtersEl) filtersEl.innerHTML = '';

  if (!listEl) return;

  const status = getTestChecklistStatus();
  const checklist = status.checklist;

  listEl.innerHTML = `
    <div class="jn-test-checklist-card">
      <div class="jn-test-summary">
        <div class="jn-test-summary__title">Tests Passed: ${status.passed} / ${status.total}</div>
        ${!status.allPassed ? '<div class="jn-test-summary__warning">Resolve all issues before shipping.</div>' : ''}
      </div>

      ${TEST_CHECKLIST_ITEMS.map((item) => `
        <div class="jn-test-item">
          <input
            type="checkbox"
            id="test-${item.id}"
            class="jn-test-item__checkbox"
            ${checklist[item.id] ? 'checked' : ''}
            data-test-id="${item.id}"
          />
          <div class="jn-test-item__content">
            <label for="test-${item.id}" class="jn-test-item__label">${item.label}</label>
            ${item.tooltip ? `<div class="jn-test-item__tooltip">${item.tooltip}</div>` : ''}
          </div>
        </div>
      `).join('')}

      <div class="jn-test-actions">
        <button class="btn btn--secondary" id="jn-test-reset">Reset Test Status</button>
      </div>
    </div>
  `;

  const checkboxes = listEl.querySelectorAll('.jn-test-item__checkbox');
  checkboxes.forEach((checkbox) => {
    checkbox.addEventListener('change', (e) => {
      const testId = e.target.getAttribute('data-test-id');
      const checked = e.target.checked;
      const updatedChecklist = { ...checklist };
      updatedChecklist[testId] = checked;
      saveTestChecklist(updatedChecklist);
      renderTestChecklist();
    });
  });

  const resetBtn = document.getElementById('jn-test-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm('Reset all test checkboxes?')) {
        saveTestChecklist({});
        renderTestChecklist();
      }
    });
  }
}

function renderShip() {
  const titleEl = document.getElementById('jn-page-title');
  const subtextEl = document.getElementById('jn-page-subtext');
  const filtersEl = document.getElementById('jn-filters');
  const listEl = document.getElementById('jn-job-list');

  if (titleEl) titleEl.textContent = 'Ship';
  if (subtextEl) {
    subtextEl.textContent = 'Final verification before deployment.';
  }
  if (filtersEl) filtersEl.innerHTML = '';

  if (!listEl) return;

  const status = getTestChecklistStatus();

  if (!status.allPassed) {
    listEl.innerHTML = `
      <div class="jn-ship-locked">
        <div class="jn-ship-locked__title">Ship Locked</div>
        <p class="jn-ship-locked__message">
          All tests must pass before shipping. Complete the test checklist first.
        </p>
        <p class="jn-ship-locked__message" style="margin-top: var(--spacing-md);">
          Tests Passed: ${status.passed} / ${status.total}
        </p>
        <a href="#/jt/07-test" class="btn btn--primary mt-md">Go to Test Checklist</a>
      </div>
    `;
  } else {
    listEl.innerHTML = `
      <div class="jn-ship-unlocked">
        <div class="jn-ship-unlocked__title">Ready to Ship</div>
        <p style="color: var(--color-text-muted); margin-bottom: var(--spacing-lg);">
          All tests passed. The application is ready for deployment.
        </p>
        <p style="color: var(--color-success); font-weight: var(--font-weight-medium);">
          ✓ All ${status.total} tests verified
        </p>
      </div>
    `;
  }
}

function buildFinalSubmissionText(links) {
  const lovable = links.lovable || '';
  const github = links.github || '';
  const live = links.live || '';

  return [
    '------------------------------------------',
    'Job Notification Tracker — Final Submission',
    '',
    'Lovable Project:',
    lovable,
    '',
    'GitHub Repository:',
    github,
    '',
    'Live Deployment:',
    live,
    '',
    'Core Features:',
    '- Intelligent match scoring',
    '- Daily digest simulation',
    '- Status tracking',
    '- Test checklist enforced',
    '------------------------------------------',
  ].join('\n');
}

function renderProofSubmission() {
  const titleEl = document.getElementById('jn-page-title');
  const subtextEl = document.getElementById('jn-page-subtext');
  const filtersEl = document.getElementById('jn-filters');
  const listEl = document.getElementById('jn-job-list');

  if (titleEl) titleEl.textContent = 'Project 1 — Job Notification Tracker';
  if (subtextEl) {
    subtextEl.textContent = 'Final proof and submission summary for Job Notification Tracker.';
  }
  if (filtersEl) filtersEl.innerHTML = '';

  if (!listEl) return;

  const projectStatus = getProjectStatus();
  const proofLinks = loadProofLinks();

  const steps = [
    'Base shell & layout',
    'Preferences & match scoring',
    'Status tracking',
    'Daily digest engine',
    'Saved jobs & persistence',
    'Settings & preferences',
    'Test checklist & ship lock',
    'Proof & submission',
  ];

  const statusBadgeClass =
    projectStatus.status === 'Shipped'
      ? 'status-badge--shipped'
      : projectStatus.status === 'In Progress'
      ? 'status-badge--in-progress'
      : 'status-badge--not-started';

  const statusBadge = `
    <span class="status-badge ${statusBadgeClass}">
      ${projectStatus.status}
    </span>
  `;

  listEl.innerHTML = `
    <div class="jn-proof-card">
      <div class="jn-proof-header">
        <div>
          <div class="jn-proof-title">Project 1 — Job Notification Tracker</div>
          <div class="jn-proof-subtitle">
            Final proof, artifacts, and submission text.
          </div>
          ${
            projectStatus.shipped
              ? '<div class="jn-proof-completion-message">Project 1 Shipped Successfully.</div>'
              : ''
          }
        </div>
        <div>
          ${statusBadge}
        </div>
      </div>

      <div class="jn-proof-section">
        <div class="jn-proof-section__title">A) Step Completion Summary</div>
        <div class="jn-proof-steps">
          ${steps
            .map((label, index) => {
              const completed = projectStatus.allTestsPassed;
              const stepStatus = completed ? 'Completed' : 'Pending';
              return `
                <div class="jn-proof-step">
                  <div class="jn-proof-step__label">${index + 1}. ${label}</div>
                  <div class="jn-proof-step__status">${stepStatus}</div>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>

      <div class="jn-proof-section">
        <div class="jn-proof-section__title">B) Artifact Collection Inputs</div>
        <div class="jn-proof-fields">
          <div class="jn-proof-field">
            <label class="jn-proof-label" for="jn-proof-lovable">Lovable Project Link</label>
            <input
              id="jn-proof-lovable"
              class="jn-proof-input"
              type="url"
              placeholder="https://lovable.dev/..."
              value="${proofLinks.lovable || ''}"
            />
            <div class="jn-proof-error" id="jn-proof-lovable-error"></div>
          </div>

          <div class="jn-proof-field">
            <label class="jn-proof-label" for="jn-proof-github">GitHub Repository Link</label>
            <input
              id="jn-proof-github"
              class="jn-proof-input"
              type="url"
              placeholder="https://github.com/..."
              value="${proofLinks.github || ''}"
            />
            <div class="jn-proof-error" id="jn-proof-github-error"></div>
          </div>

          <div class="jn-proof-field">
            <label class="jn-proof-label" for="jn-proof-live">Deployed URL (Vercel or equivalent)</label>
            <input
              id="jn-proof-live"
              class="jn-proof-input"
              type="url"
              placeholder="https://..."
              value="${proofLinks.live || ''}"
            />
            <div class="jn-proof-error" id="jn-proof-live-error"></div>
          </div>
        </div>

        <div class="jn-proof-actions">
          <button class="btn btn--secondary" id="jn-proof-copy">
            Copy Final Submission
          </button>
        </div>
      </div>
    </div>
  `;

  function handleProofInputChange(field, inputId, errorId) {
    const inputEl = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (!inputEl || !errorEl) return;

    const value = inputEl.value.trim();
    const current = loadProofLinks();

    if (!value) {
      current[field] = '';
      saveProofLinks(current);
      errorEl.textContent = '';
      return;
    }

    if (!isValidUrl(value)) {
      errorEl.textContent = 'Enter a valid URL starting with http:// or https://';
      return;
    }

    errorEl.textContent = '';
    current[field] = value;
    saveProofLinks(current);
  }

  ['lovable', 'github', 'live'].forEach((field) => {
    const inputId = `jn-proof-${field}`;
    const errorId = `jn-proof-${field}-error`;
    const inputEl = document.getElementById(inputId);
    if (inputEl) {
      ['change', 'blur'].forEach((eventName) => {
        inputEl.addEventListener(eventName, () => {
          handleProofInputChange(field, inputId, errorId);
        });
      });
    }
  });

  const copyBtn = document.getElementById('jn-proof-copy');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const latestLinks = loadProofLinks();
      const text = buildFinalSubmissionText(latestLinks);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => {
            alert('Final submission copied to clipboard.');
          })
          .catch(() => {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            alert('Final submission copied to clipboard.');
          });
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        alert('Final submission copied to clipboard.');
      }
    });
  }
}

function renderDigest() {
  const titleEl = document.getElementById('jn-page-title');
  const subtextEl = document.getElementById('jn-page-subtext');
  const filtersEl = document.getElementById('jn-filters');
  const listEl = document.getElementById('jn-job-list');

  if (titleEl) titleEl.textContent = 'Daily Digest';
  if (subtextEl) {
    subtextEl.textContent = 'Your personalized 9AM job digest based on your preferences.';
  }
  if (filtersEl) filtersEl.innerHTML = '';

  const prefs = loadPreferences();
  const todayDateString = getTodayDateString();
  const dateDisplay = formatDateForDisplay(todayDateString);

  if (!listEl) return;

  if (!prefs) {
    listEl.innerHTML = `
      <div class="jn-empty-state-premium">
        <div class="jn-empty-state-premium__title">Set preferences to generate a personalized digest</div>
        <p class="jn-empty-state-premium__text">
          Configure your job preferences in Settings to enable intelligent digest generation.
        </p>
        <a href="#/settings" class="btn btn--primary btn--small">Go to Settings</a>
      </div>
    `;
    return;
  }

  let digestJobs = loadDigest(todayDateString);
  const isExistingDigest = digestJobs !== null;

  if (!digestJobs) {
    digestJobs = generateDigest();
    if (digestJobs) {
      saveDigest(digestJobs, todayDateString);
    }
  }

  if (!digestJobs || digestJobs.length === 0) {
    listEl.innerHTML = `
      <div class="jn-empty-state-premium">
        <div class="jn-empty-state-premium__title">No matching roles today</div>
        <p class="jn-empty-state-premium__text">
          No matching roles today. Check again tomorrow.
        </p>
        <button class="btn btn--primary btn--small" id="jn-digest-regenerate">
          Try Again
        </button>
      </div>
    `;
    const regenerateBtn = document.getElementById('jn-digest-regenerate');
    if (regenerateBtn) {
      regenerateBtn.addEventListener('click', () => {
        const newDigest = generateDigest();
        if (newDigest && newDigest.length > 0) {
          saveDigest(newDigest, todayDateString);
          renderDigest();
        } else {
          alert('No matching roles found. Adjust your preferences or check back later.');
        }
      });
    }
    return;
  }

  listEl.innerHTML = `
    <div class="jn-digest-container">
      <div class="jn-digest-note">
        Demo Mode: Daily 9AM trigger simulated manually.
      </div>
      <div class="jn-digest-card">
        <div class="jn-digest-header">
          <div class="jn-digest-header__title">Top 10 Jobs For You — 9AM Digest</div>
          <div class="jn-digest-header__date">${dateDisplay}</div>
        </div>

        ${digestJobs
          .map((job, index) => {
            const matchBadgeClass = getMatchScoreBadgeClass(job.matchScore);
            return `
              <div class="jn-digest-job-item">
                <div class="jn-digest-job-title">${index + 1}. ${job.title}</div>
                <div class="jn-digest-job-meta">
                  <span><strong>Company:</strong> ${job.company}</span>
                  <span><strong>Location:</strong> ${job.location} • ${job.mode}</span>
                  <span><strong>Experience:</strong> ${job.experience}</span>
                  <span class="jn-badge jn-badge--match-score ${matchBadgeClass}">Match: ${job.matchScore}</span>
                </div>
                <div class="jn-digest-job-footer">
                  <div class="text-muted" style="font-size: 14px;">
                    ${formatPostedDaysAgo(job.postedDaysAgo)} • ${job.source}
                  </div>
                  <button class="btn btn--primary btn--small" data-digest-apply="${job.id}">
                    Apply
                  </button>
                </div>
              </div>
            `;
          })
          .join('')}

        <div class="jn-digest-footer">
          This digest was generated based on your preferences.
        </div>
      </div>

      <div class="jn-digest-actions">
        ${!isExistingDigest ? `
          <button class="btn btn--secondary" id="jn-digest-regenerate-btn">
            Generate Today's 9AM Digest (Simulated)
          </button>
        ` : ''}
        <button class="btn btn--secondary" id="jn-digest-copy">
          Copy Digest to Clipboard
        </button>
        <button class="btn btn--secondary" id="jn-digest-email">
          Create Email Draft
        </button>
      </div>
    </div>
  `;

  const regenerateBtn = document.getElementById('jn-digest-regenerate-btn');
  if (regenerateBtn) {
    regenerateBtn.addEventListener('click', () => {
      const newDigest = generateDigest();
      if (newDigest && newDigest.length > 0) {
        saveDigest(newDigest, todayDateString);
        renderDigest();
      } else {
        alert('No matching roles found. Adjust your preferences or check back later.');
      }
    });
  }

  const copyBtn = document.getElementById('jn-digest-copy');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      copyDigestToClipboard(digestJobs, todayDateString);
    });
  }

  const emailBtn = document.getElementById('jn-digest-email');
  if (emailBtn) {
    emailBtn.addEventListener('click', () => {
      createEmailDraft(digestJobs, todayDateString);
    });
  }

  listEl.querySelectorAll('[data-digest-apply]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const jobId = parseInt(e.target.getAttribute('data-digest-apply'), 10);
      const job = JOBS.find((j) => j.id === jobId);
      if (job) {
        window.open(job.applyUrl, '_blank');
      }
    });
  });
}

function renderSettings() {
  const titleEl = document.getElementById('jn-page-title');
  const subtextEl = document.getElementById('jn-page-subtext');
  const filtersEl = document.getElementById('jn-filters');
  const listEl = document.getElementById('jn-job-list');

  if (titleEl) titleEl.textContent = 'Settings';
  if (subtextEl) {
    subtextEl.textContent = 'Configure your preferences to enable intelligent job matching.';
  }
  if (filtersEl) filtersEl.innerHTML = '';
  if (listEl) listEl.innerHTML = '';

  const prefs = loadPreferences();
  const locations = uniqueValues('location');
  const modes = uniqueValues('mode');
  const experiences = uniqueValues('experience');

  if (listEl) {
    listEl.innerHTML = `
      <form class="jn-settings-form" id="jn-settings-form">
        <div class="jn-settings-form__section">
          <div class="jn-settings-form__title">Role Preferences</div>
          
          <div class="jn-settings-form__field">
            <label class="jn-settings-form__label" for="jn-pref-role-keywords">
              Role Keywords (comma-separated)
            </label>
            <input
              id="jn-pref-role-keywords"
              class="jn-settings-form__input"
              type="text"
              placeholder="e.g., Developer, Engineer, Intern"
              value="${prefs?.roleKeywords || ''}"
            />
          </div>

          <div class="jn-settings-form__field">
            <label class="jn-settings-form__label" for="jn-pref-experience">
              Experience Level
            </label>
            <select id="jn-pref-experience" class="jn-settings-form__select">
              <option value="">Any</option>
              ${experiences.map((exp) => `<option value="${exp}" ${prefs?.experienceLevel === exp ? 'selected' : ''}>${exp}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="jn-settings-form__section">
          <div class="jn-settings-form__title">Location & Mode</div>
          
          <div class="jn-settings-form__field">
            <label class="jn-settings-form__label" for="jn-pref-locations">
              Preferred Locations (hold Ctrl/Cmd to select multiple)
            </label>
            <select
              id="jn-pref-locations"
              class="jn-settings-form__select jn-settings-form__multi-select"
              multiple
            >
              ${locations.map((loc) => `<option value="${loc}" ${prefs?.preferredLocations?.includes(loc) ? 'selected' : ''}>${loc}</option>`).join('')}
            </select>
          </div>

          <div class="jn-settings-form__field">
            <label class="jn-settings-form__label">Preferred Work Mode</label>
            <div class="jn-settings-form__checkbox-group">
              <label class="jn-settings-form__checkbox-item">
                <input
                  type="checkbox"
                  value="Remote"
                  ${prefs?.preferredMode?.includes('Remote') ? 'checked' : ''}
                />
                <span>Remote</span>
              </label>
              <label class="jn-settings-form__checkbox-item">
                <input
                  type="checkbox"
                  value="Hybrid"
                  ${prefs?.preferredMode?.includes('Hybrid') ? 'checked' : ''}
                />
                <span>Hybrid</span>
              </label>
              <label class="jn-settings-form__checkbox-item">
                <input
                  type="checkbox"
                  value="Onsite"
                  ${prefs?.preferredMode?.includes('Onsite') ? 'checked' : ''}
                />
                <span>Onsite</span>
              </label>
            </div>
          </div>
        </div>

        <div class="jn-settings-form__section">
          <div class="jn-settings-form__title">Skills & Matching</div>
          
          <div class="jn-settings-form__field">
            <label class="jn-settings-form__label" for="jn-pref-skills">
              Skills (comma-separated)
            </label>
            <textarea
              id="jn-pref-skills"
              class="jn-settings-form__textarea"
              placeholder="e.g., Java, React, Python, SQL"
            >${prefs?.skills || ''}</textarea>
          </div>

          <div class="jn-settings-form__field">
            <label class="jn-settings-form__label" for="jn-pref-min-score">
              Minimum Match Score Threshold
            </label>
            <div class="jn-settings-form__slider-wrapper">
              <input
                id="jn-pref-min-score"
                class="jn-settings-form__slider"
                type="range"
                min="0"
                max="100"
                value="${prefs?.minMatchScore || 40}"
              />
              <span class="jn-settings-form__slider-value" id="jn-pref-min-score-value">${prefs?.minMatchScore || 40}</span>
            </div>
          </div>
        </div>

        <div class="jn-job-actions">
          <button type="submit" class="btn btn--primary">Save Preferences</button>
          <button type="button" class="btn btn--secondary" id="jn-prefs-reset">Reset</button>
        </div>
      </form>
    `;

    const form = document.getElementById('jn-settings-form');
    const slider = document.getElementById('jn-pref-min-score');
    const sliderValue = document.getElementById('jn-pref-min-score-value');
    const resetBtn = document.getElementById('jn-prefs-reset');

    if (slider && sliderValue) {
      slider.addEventListener('input', (e) => {
        sliderValue.textContent = e.target.value;
      });
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();

        const roleKeywords = document.getElementById('jn-pref-role-keywords').value.trim();
        const experienceLevel = document.getElementById('jn-pref-experience').value;
        const locationsSelect = document.getElementById('jn-pref-locations');
        const preferredLocations = Array.from(locationsSelect.selectedOptions).map((opt) => opt.value);
        const modeCheckboxes = form.querySelectorAll('input[type="checkbox"][value]');
        const preferredMode = Array.from(modeCheckboxes)
          .filter((cb) => cb.checked)
          .map((cb) => cb.value);
        const skills = document.getElementById('jn-pref-skills').value.trim();
        const minMatchScore = parseInt(document.getElementById('jn-pref-min-score').value, 10);

        const newPrefs = {
          roleKeywords,
          experienceLevel,
          preferredLocations,
          preferredMode,
          skills,
          minMatchScore,
        };

        savePreferences(newPrefs);
        window.location.hash = '#/dashboard';
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm('Reset all preferences to defaults?')) {
          window.localStorage.removeItem(STORAGE_KEY_PREFS);
          renderSettings();
        }
      });
    }
  }
}

function updateNav() {
  const path = getCurrentPath();
  const navLinks = document.querySelectorAll('.jn-nav__link');
  navLinks.forEach((link) => {
    const routeKey = link.getAttribute('data-route');
    const fullPath = `/${routeKey}`;
    if (fullPath === path) {
      link.classList.add('jn-nav__link--active');
    } else {
      link.classList.remove('jn-nav__link--active');
    }
  });
}

function renderRoute() {
  const path = getCurrentPath();
  updateNav();

  const route = routes[path];
  if (!route) return;

  if (path === '/' || path === '/dashboard') {
    const titleEl = document.getElementById('jn-page-title');
    const subtextEl = document.getElementById('jn-page-subtext');
    if (titleEl) titleEl.textContent = 'Dashboard';
    if (subtextEl) {
      subtextEl.textContent = 'Browse current roles and narrow down by filters that match your interests.';
    }
    buildFilterBar();
    renderDashboardJobs();
    return;
  }

  if (path === '/saved') {
    const titleEl = document.getElementById('jn-page-title');
    const subtextEl = document.getElementById('jn-page-subtext');
    if (titleEl) titleEl.textContent = 'Saved';
    if (subtextEl) {
      subtextEl.textContent = 'Review roles you have marked to revisit. This list stays on this device.';
    }
    renderSavedJobs();
    return;
  }

  if (path === '/digest') {
    renderDigest();
    return;
  }

  if (path === '/settings') {
    renderSettings();
    return;
  }

  if (path === '/proof') {
    renderPlaceholder('Proof');
    return;
  }

  if (path === '/jt/07-test') {
    renderTestChecklist();
    return;
  }

  if (path === '/jt/08-ship') {
    renderShip();
    return;
  }

  if (path === '/jt/proof') {
    renderProofSubmission();
    return;
  }
}

function setupNavigation() {
  const menuToggle = document.getElementById('jn-menu-toggle');
  const nav = document.getElementById('jn-nav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('jn-nav--open');
    });
  }
}

window.addEventListener('hashchange', renderRoute);
window.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  renderRoute();
});

