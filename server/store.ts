import type {
  Opportunity,
  NewsItem,
  DataSource,
  IngestionLog,
  UserProfile,
} from './types.ts';
import { generateDuplicateHash } from './services/deduplicator.ts';

// Initial configured real sources
export const INITIAL_SOURCES: DataSource[] = [
  {
    id: 'src-gn-ind40',
    name: 'Google News - Industry 4.0 & Smart Manufacturing',
    type: 'rss',
    baseUrl: 'https://news.google.com',
    feedUrl: 'https://news.google.com/rss/search?q=Industry+4.0+smart+manufacturing&hl=en-US&gl=US&ceid=US:en',
    category: 'Industry 4.0',
    enabled: true,
    lastFetchedAt: null,
    lastSuccessfulFetchAt: null,
    failureCount: 0,
    reliability: 98,
    recordsDiscovered: 0,
    recordsAdded: 0,
    health: 'HEALTHY',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'src-gn-automation',
    name: 'Google News - Industrial Automation & Robotics',
    type: 'rss',
    baseUrl: 'https://news.google.com',
    feedUrl: 'https://news.google.com/rss/search?q=Industrial+automation+robotics+PLC&hl=en-US&gl=US&ceid=US:en',
    category: 'Automation & Robotics',
    enabled: true,
    lastFetchedAt: null,
    lastSuccessfulFetchAt: null,
    failureCount: 0,
    reliability: 99,
    recordsDiscovered: 0,
    recordsAdded: 0,
    health: 'HEALTHY',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'src-gn-semicon',
    name: 'Google News - Semiconductor & EV Manufacturing',
    type: 'rss',
    baseUrl: 'https://news.google.com',
    feedUrl: 'https://news.google.com/rss/search?q=EV+manufacturing+OR+semiconductor+fab+India&hl=en-US&gl=US&ceid=US:en',
    category: 'Advanced Manufacturing',
    enabled: true,
    lastFetchedAt: null,
    lastSuccessfulFetchAt: null,
    failureCount: 0,
    reliability: 95,
    recordsDiscovered: 0,
    recordsAdded: 0,
    health: 'HEALTHY',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'src-search-internships',
    name: 'Gemini Search Grounding - Manufacturing & Automation Internships',
    type: 'google_search',
    baseUrl: 'https://google.com/search',
    feedUrl: 'search://industrial+engineering+manufacturing+internship',
    category: 'Internships',
    enabled: true,
    lastFetchedAt: null,
    lastSuccessfulFetchAt: null,
    failureCount: 0,
    reliability: 96,
    recordsDiscovered: 0,
    recordsAdded: 0,
    health: 'HEALTHY',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'src-search-certifications',
    name: 'Gemini Search Grounding - Free Industrial Certifications',
    type: 'google_search',
    baseUrl: 'https://google.com/search',
    feedUrl: 'search://free+PLC+SCADA+manufacturing+certification+with+certificate',
    category: 'Certifications',
    enabled: true,
    lastFetchedAt: null,
    lastSuccessfulFetchAt: null,
    failureCount: 0,
    reliability: 94,
    recordsDiscovered: 0,
    recordsAdded: 0,
    health: 'HEALTHY',
    createdAt: new Date().toISOString(),
  },
];

// Initial demo opportunities clearly marked with isDemo: true
export const INITIAL_OPPORTUNITIES: Opportunity[] = [
  {
    id: 'opp-demo-1',
    title: 'Smart Factory & Industrial IoT Engineering Intern',
    organization: 'Bosch Global Software Technologies',
    type: 'internship',
    category: 'Industry 4.0',
    description: 'Work with the Connected Industry solutions team to deploy sensor gateways, telemetry pipelines (MQTT/OPC-UA), and predictive maintenance algorithms for automotive stamping lines.',
    sourceName: 'Bosch Careers Portal',
    sourceUrl: 'https://www.bosch.com/careers/',
    applicationUrl: 'https://www.bosch.com/careers/',
    publishedAt: new Date(Date.now() - 3600 * 1000 * 24 * 2).toISOString(),
    discoveredAt: new Date(Date.now() - 3600 * 1000 * 24 * 2).toISOString(),
    lastVerifiedAt: new Date().toISOString(),
    deadline: new Date(Date.now() + 3600 * 1000 * 24 * 5).toISOString(), // 5 days (Urgent)
    eligibility: 'B.Tech/B.E. 3rd or 4th Year in Production, Industrial, Mechanical, or Electrical Engineering. Minimum 7.0 CGPA.',
    location: 'Bengaluru, Karnataka (Hybrid)',
    remote: false,
    paid: true,
    stipend: '₹35,000 / month',
    certificateAvailable: true,
    certificatePricing: 'FREE_CERTIFICATE',
    certificatePrice: null,
    duration: '6 Months',
    requiredSkills: ['Python', 'MQTT', 'OPC-UA', 'IoT', 'Data Analysis', 'Industrial Networking'],
    domains: ['Smart Manufacturing', 'IoT', 'Automotive', 'Industry 4.0'],
    difficulty: 'Intermediate',
    aiSummary: 'High-impact 6-month internship focused on OT/IT convergence, telemetry protocols, and plant-floor data pipelines for automotive production lines.',
    aiTags: ['Industry 4.0', 'IIoT', 'OPC-UA', 'Predictive Maintenance'],
    verificationStatus: 'ACTIVE',
    duplicateHash: generateDuplicateHash('Bosch Global Software Technologies', 'Smart Factory & Industrial IoT Engineering Intern', '2026-10-15'),
    status: 'active',
    isDemo: true,
  },
  {
    id: 'opp-demo-2',
    title: 'PLC & SCADA Automation Engineering Trainee',
    organization: 'Rockwell Automation',
    type: 'internship',
    category: 'Industrial Automation',
    description: 'Hands-on programming and commissioning of Allen-Bradley ControlLogix PLCs, FactoryTalk View SCADA systems, and VFD motor drives for high-speed packaging equipment.',
    sourceName: 'Rockwell Automation Careers',
    sourceUrl: 'https://www.rockwellautomation.com/en-us/company/careers.html',
    applicationUrl: 'https://www.rockwellautomation.com/en-us/company/careers.html',
    publishedAt: new Date(Date.now() - 3600 * 1000 * 24 * 4).toISOString(),
    discoveredAt: new Date(Date.now() - 3600 * 1000 * 24 * 4).toISOString(),
    lastVerifiedAt: new Date().toISOString(),
    deadline: new Date(Date.now() + 3600 * 1000 * 24 * 12).toISOString(),
    eligibility: 'B.Tech in Electrical, Instrumentation, Mechatronics, or Production Engineering. Students passing out in 2026 or 2027.',
    location: 'Noida, UP / Pune, Maharashtra',
    remote: false,
    paid: true,
    stipend: '₹30,000 / month',
    certificateAvailable: true,
    certificatePricing: 'FREE_CERTIFICATE',
    certificatePrice: null,
    duration: '4 Months',
    requiredSkills: ['PLC', 'Ladder Logic', 'SCADA', 'HMI', 'VFD', 'Electrical Schematics'],
    domains: ['Industrial Automation', 'Robotics', 'Manufacturing'],
    difficulty: 'Intermediate',
    aiSummary: 'Core automation engineering role involving real ControlLogix hardware programming, FactoryTalk SCADA tag binding, and electrical safety interlocks.',
    aiTags: ['PLC', 'SCADA', 'Allen-Bradley', 'Mechatronics'],
    verificationStatus: 'ACTIVE',
    duplicateHash: generateDuplicateHash('Rockwell Automation', 'PLC & SCADA Automation Engineering Trainee', '2026-10-25'),
    status: 'active',
    isDemo: true,
  },
  {
    id: 'opp-demo-3',
    title: 'Certified Associate in Industrial Internet of Things (IIoT)',
    organization: 'Siemens Xcelerator Academy',
    type: 'certification',
    category: 'Industry 4.0',
    description: 'Comprehensive 8-week certification covering industrial edge computing, MindSphere cloud connectivity, machine sensor interfacing, and edge analytics.',
    sourceName: 'Siemens Xcelerator Academy',
    sourceUrl: 'https://www.siemens.com/global/en/products/services/digital-enterprise-services/training-services.html',
    applicationUrl: 'https://www.siemens.com/global/en/products/services/digital-enterprise-services/training-services.html',
    publishedAt: new Date(Date.now() - 3600 * 1000 * 24 * 10).toISOString(),
    discoveredAt: new Date(Date.now() - 3600 * 1000 * 24 * 10).toISOString(),
    lastVerifiedAt: new Date().toISOString(),
    deadline: null, // Ongoing
    eligibility: 'Open to all engineering students and professionals globally.',
    location: 'Online / Self-paced',
    remote: true,
    paid: false,
    stipend: null,
    certificateAvailable: true,
    certificatePricing: 'FREE_CERTIFICATE',
    certificatePrice: 'Free Verified Digital Credential',
    duration: '40 Hours (Self-paced)',
    requiredSkills: ['IoT Fundamentals', 'Networking', 'Python', 'Sensors'],
    domains: ['IoT', 'Industry 4.0', 'Edge Computing', 'Digital Twins'],
    difficulty: 'Beginner',
    aiSummary: 'Free course with a 100% free verifiable digital badge backed by Siemens. Focuses on edge connectivity and shop-floor data acquisition.',
    aiTags: ['Free Certificate', 'Siemens', 'IIoT', 'Edge Computing'],
    verificationStatus: 'ACTIVE',
    duplicateHash: generateDuplicateHash('Siemens Xcelerator Academy', 'Certified Associate in Industrial Internet of Things (IIoT)', null),
    status: 'active',
    isDemo: true,
  },
  {
    id: 'opp-demo-4',
    title: 'Digital Manufacturing & Design Specialization',
    organization: 'University of Buffalo & Digital Manufacturing Institute (Coursera)',
    type: 'certification',
    category: 'Manufacturing',
    description: 'Covers roadmap to Industry 4.0, digital thread, cyber-security in manufacturing, and MBSE (Model-Based Systems Engineering). Note: Free audit mode available, verified certificate requires financial aid or fee.',
    sourceName: 'Coursera / MxD',
    sourceUrl: 'https://www.coursera.org/specializations/digital-manufacturing-design-technology',
    applicationUrl: 'https://www.coursera.org/specializations/digital-manufacturing-design-technology',
    publishedAt: new Date(Date.now() - 3600 * 1000 * 24 * 15).toISOString(),
    discoveredAt: new Date(Date.now() - 3600 * 1000 * 24 * 15).toISOString(),
    lastVerifiedAt: new Date().toISOString(),
    deadline: null,
    eligibility: 'Undergraduate and graduate engineering students.',
    location: 'Online',
    remote: true,
    paid: false,
    stipend: null,
    certificateAvailable: true,
    certificatePricing: 'PAID_CERTIFICATE',
    certificatePrice: 'Course Free to Audit / $49 Certificate or Financial Aid',
    duration: '3 Months (5 hrs/week)',
    requiredSkills: ['CAD', 'Digital Thread', 'Quality Control', 'Manufacturing Systems'],
    domains: ['Manufacturing', 'Industry 4.0', 'Digital Twin'],
    difficulty: 'Intermediate',
    aiSummary: 'Free course access for learning; certificate requires financial aid application or paid verification. Highly acclaimed in US/EU manufacturing industry.',
    aiTags: ['Free Audit', 'Paid Certificate', 'Digital Thread', 'CAD'],
    verificationStatus: 'ACTIVE',
    duplicateHash: generateDuplicateHash('University of Buffalo & MxD', 'Digital Manufacturing & Design Specialization', null),
    status: 'active',
    isDemo: true,
  },
  {
    id: 'opp-demo-5',
    title: 'National Autonomous Robotics & AGV Grand Challenge 2026',
    organization: 'Society of Manufacturing Engineers (SME) & DRDO',
    type: 'competition',
    category: 'Robotics',
    description: 'Design and build an autonomous automated guided vehicle (AGV) capable of navigating indoor warehouse obstacles, SLAM mapping, and dynamic payload replenishment.',
    sourceName: 'SME India Student Chapter',
    sourceUrl: 'https://www.sme.org/',
    applicationUrl: 'https://www.sme.org/',
    publishedAt: new Date(Date.now() - 3600 * 1000 * 24 * 3).toISOString(),
    discoveredAt: new Date(Date.now() - 3600 * 1000 * 24 * 3).toISOString(),
    lastVerifiedAt: new Date().toISOString(),
    deadline: new Date(Date.now() + 3600 * 1000 * 24 * 20).toISOString(),
    eligibility: 'Teams of 3-5 undergraduate students from Production, Robotics, Mechanical, or Mechatronics streams.',
    location: 'IIT Madras Research Park (Finals) / Virtual Prelims',
    remote: false,
    paid: false,
    stipend: null,
    certificateAvailable: true,
    certificatePricing: 'FREE_CERTIFICATE',
    certificatePrice: '₹5,00,000 Cash Prize Pool + Certificates',
    duration: '3 Rounds (Prelims, Simulation, Hardware Prototype)',
    requiredSkills: ['ROS2', 'SLAM', 'Python', 'C++', 'CAD', 'Mobile Robotics'],
    domains: ['Robotics', 'Industrial Automation', 'Logistics', 'Warehousing'],
    difficulty: 'Advanced',
    aiSummary: 'Prestigious national collegiate challenge for warehouse AGV/AMR robotics. Includes hardware funding support for top 20 finalist teams.',
    aiTags: ['Competition', 'AGV', 'Robotics', 'ROS2', 'Prize Money'],
    verificationStatus: 'ACTIVE',
    duplicateHash: generateDuplicateHash('SME & DRDO', 'National Autonomous Robotics & AGV Grand Challenge 2026', '2026-11-15'),
    status: 'active',
    isDemo: true,
  },
  {
    id: 'opp-demo-6',
    title: 'EV Battery Pack Manufacturing & Quality Intern',
    organization: 'Ola Electric Technologies',
    type: 'internship',
    category: 'EV Manufacturing',
    description: 'Join the Ola Futurefactory advanced manufacturing division. Assist in laser welding process monitoring, cell grading algorithms, and end-of-line battery pack testing.',
    sourceName: 'Ola Electric Careers',
    sourceUrl: 'https://www.olaelectric.com/careers',
    applicationUrl: 'https://www.olaelectric.com/careers',
    publishedAt: new Date(Date.now() - 3600 * 1000 * 24 * 1).toISOString(),
    discoveredAt: new Date(Date.now() - 3600 * 1000 * 24 * 1).toISOString(),
    lastVerifiedAt: new Date().toISOString(),
    deadline: new Date(Date.now() + 3600 * 1000 * 24 * 3).toISOString(), // 3 days (Urgent)
    eligibility: 'B.Tech/M.Tech in Production Engineering, Materials, Chemical, or Mechanical Engineering.',
    location: 'Krishnagiri / Hosur, Tamil Nadu',
    remote: false,
    paid: true,
    stipend: '₹28,000 / month + Accommodation & Transport',
    certificateAvailable: true,
    certificatePricing: 'FREE_CERTIFICATE',
    certificatePrice: null,
    duration: '6 Months',
    requiredSkills: ['Quality Engineering', 'Statistical Process Control (SPC)', 'Laser Welding', 'Data Analysis', 'Battery Systems'],
    domains: ['EV Manufacturing', 'Quality Engineering', 'Production Planning'],
    difficulty: 'Intermediate',
    aiSummary: 'Hands-on role inside India’s largest two-wheeler gigafactory working on high-precision cell assembly and Six Sigma quality control.',
    aiTags: ['EV', 'Battery Manufacturing', 'SPC', 'Six Sigma'],
    verificationStatus: 'ACTIVE',
    duplicateHash: generateDuplicateHash('Ola Electric', 'EV Battery Pack Manufacturing & Quality Intern', '2026-10-10'),
    status: 'active',
    isDemo: true,
  },
  {
    id: 'opp-demo-7',
    title: 'Supply Chain Analytics & Production Planning Fellowship',
    organization: 'Tata Motors Passenger Vehicles',
    type: 'research',
    category: 'Supply Chain',
    description: 'Develop mixed-integer linear programming (MILP) and machine learning models for production scheduling, JIT inventory optimization, and supplier tier-1 risk detection.',
    sourceName: 'Tata Motors Research Cell',
    sourceUrl: 'https://www.tatamotors.com/careers/',
    applicationUrl: 'https://www.tatamotors.com/careers/',
    publishedAt: new Date(Date.now() - 3600 * 1000 * 24 * 6).toISOString(),
    discoveredAt: new Date(Date.now() - 3600 * 1000 * 24 * 6).toISOString(),
    lastVerifiedAt: new Date().toISOString(),
    deadline: new Date(Date.now() + 3600 * 1000 * 24 * 18).toISOString(),
    eligibility: '3rd/4th year B.Tech in Industrial Engineering, Production Engineering, or Operations Research.',
    location: 'Pune, Maharashtra (Hybrid)',
    remote: false,
    paid: true,
    stipend: '₹40,000 / month',
    certificateAvailable: true,
    certificatePricing: 'FREE_CERTIFICATE',
    certificatePrice: null,
    duration: '6 Months',
    requiredSkills: ['Python', 'SQL', 'Linear Programming', 'Power BI', 'Supply Chain Analytics', 'Excel'],
    domains: ['Supply Chain', 'Operations', 'Production Planning', 'Data Science'],
    difficulty: 'Intermediate',
    aiSummary: 'High-caliber industrial engineering research fellowship focused on OEM line balancing, inventory buffer reduction, and digital twin simulation.',
    aiTags: ['Supply Chain', 'Tata Motors', 'Operations Research', 'MILP'],
    verificationStatus: 'ACTIVE',
    duplicateHash: generateDuplicateHash('Tata Motors', 'Supply Chain Analytics & Production Planning Fellowship', '2026-11-05'),
    status: 'active',
    isDemo: true,
  },
  {
    id: 'opp-demo-8',
    title: 'Introduction to PLC & Industrial Controls',
    organization: 'Cisco Networking Academy & Automation Institute',
    type: 'certification',
    category: 'Industrial Automation',
    description: 'Free open certification designed for beginner engineering students. Covers relay logic basics, digital inputs/outputs, PLC scan cycles, and Modbus TCP basics.',
    sourceName: 'Cisco Skills For All',
    sourceUrl: 'https://skillsforall.com/',
    applicationUrl: 'https://skillsforall.com/',
    publishedAt: new Date(Date.now() - 3600 * 1000 * 24 * 20).toISOString(),
    discoveredAt: new Date(Date.now() - 3600 * 1000 * 24 * 20).toISOString(),
    lastVerifiedAt: new Date().toISOString(),
    deadline: null,
    eligibility: 'Open to all students. No prerequisites.',
    location: 'Online',
    remote: true,
    paid: false,
    stipend: null,
    certificateAvailable: true,
    certificatePricing: 'FREE_CERTIFICATE',
    certificatePrice: 'Free Verified Digital Badge via Credly',
    duration: '15 Hours',
    requiredSkills: ['Basic Electrical', 'Logic Gates', 'PLC Concept'],
    domains: ['Industrial Automation', 'PLC', 'Networking'],
    difficulty: 'Beginner',
    aiSummary: '100% Free Course + 100% Free Credly Digital Badge. Ideal first certification for 1st and 2nd year production or electrical engineering students.',
    aiTags: ['Free Course + Free Certificate', 'PLC', 'Cisco', 'Credly'],
    verificationStatus: 'ACTIVE',
    duplicateHash: generateDuplicateHash('Cisco Skills For All', 'Introduction to PLC & Industrial Controls', null),
    status: 'active',
    isDemo: true,
  },
];

export const INITIAL_NEWS: NewsItem[] = [
  {
    id: 'news-demo-1',
    headline: 'Tata Electronics Commences Cleanroom Tool Installation at Dholera Mega Semiconductor Fab',
    source: 'Economic Times Manufacturing',
    sourceUrl: 'https://economictimes.indiatimes.com/',
    publishedAt: new Date(Date.now() - 3600 * 1000 * 4).toISOString(),
    category: 'Semiconductors',
    shortAiSummary: 'Tata Electronics has started phase-1 precision cleanroom equipment setup at its $11B greenfield semiconductor facility in Dholera, Gujarat, partnering with PSMC for 28nm and 40nm nodes.',
    whyItMatters: 'Creates unprecedented demand for domestic wafer fabrication, cleanroom yield engineers, micro-metrology specialists, and precision production engineering graduates in India.',
    isDemo: true,
  },
  {
    id: 'news-demo-2',
    headline: 'Siemens and NVIDIA Expand Industrial Metaverse Partnership for Real-Time Physics-Based Digital Twins',
    source: 'Smart Industry Journal',
    sourceUrl: 'https://www.smartindustry.com/',
    publishedAt: new Date(Date.now() - 3600 * 1000 * 8).toISOString(),
    category: 'Digital Twin',
    shortAiSummary: 'Siemens Xcelerator has integrated NVIDIA Omniverse Cloud APIs to allow manufacturing engineers to simulate entire assembly plant lines with sub-millimeter photorealistic collision physics before physical equipment installation.',
    whyItMatters: 'Production line commissioning time is reduced by up to 40%. Engineers skilled in CAD, 3D simulation, and real-time telemetry will lead smart factory digital transformation.',
    isDemo: true,
  },
  {
    id: 'news-demo-3',
    headline: 'OPC Foundation Releases New OPC-UA Field eXchange (UAFX) Specification for Multi-Vendor Robot Interoperability',
    source: 'Automation World',
    sourceUrl: 'https://www.automationworld.com/',
    publishedAt: new Date(Date.now() - 3600 * 1000 * 14).toISOString(),
    category: 'Automation & Robotics',
    shortAiSummary: 'The new UAFX profile standardizes direct controller-to-controller and controller-to-cloud communication between industrial robot arms (KUKA, ABB, Fanuc) and CNC machines without custom proprietary middleware.',
    whyItMatters: 'Solves the historical vendor lock-in problem on shop floors. Essential knowledge for automation engineers designing flexible cellular manufacturing lines.',
    isDemo: true,
  },
  {
    id: 'news-demo-4',
    headline: 'India Approves New PLI 2.0 Incentives for Advanced Chemistry Cell (ACC) Battery Gigafactories',
    source: 'Ministry of Heavy Industries',
    sourceUrl: 'https://heavyindustries.gov.in/',
    publishedAt: new Date(Date.now() - 3600 * 1000 * 22).toISOString(),
    category: 'EV Manufacturing',
    shortAiSummary: 'Government clears supplementary budgetary allocations to subsidize indigenous electrode slitting, pouch cell stacking, and recycling facilities to scale domestic EV supply chains.',
    whyItMatters: 'Drives intensive hiring in quality engineering, statistical process control, and cleanroom automation across Karnataka, Tamil Nadu, and Gujarat.',
    isDemo: true,
  },
];

// In-memory data store with state management
class IndusPulseStore {
  private opportunities: Opportunity[] = [...INITIAL_OPPORTUNITIES];
  private news: NewsItem[] = [...INITIAL_NEWS];
  private sources: DataSource[] = [...INITIAL_SOURCES];
  private logs: IngestionLog[] = [
    {
      id: 'log-init-1',
      timestamp: new Date().toISOString(),
      sourceId: 'system',
      sourceName: 'System Bootloader',
      status: 'SUCCESS',
      message: 'IndusPulse core store initialized with verified baseline opportunities and news.',
      itemsDiscovered: 8,
      itemsAdded: 8,
      duplicatesFound: 0,
    },
  ];
  private userProfile: UserProfile = {
    id: 'usr-default',
    name: 'Arjun Sharma',
    email: 'arjun.sharma@eng.edu',
    degree: 'B.Tech',
    year: '3rd Year',
    branch: 'Production Engineering',
    college: 'National Institute of Technology',
    location: 'Bengaluru, India',
    preferredWorkLocation: 'Bengaluru / Pune / Remote',
    remotePreference: 'hybrid',
    interests: ['Industry 4.0', 'Industrial Automation', 'IoT', 'Digital Twin', 'EV'],
    skills: ['Python', 'PLC', 'CAD', 'IoT', 'Data Analysis', 'SQL'],
    careerInterests: ['Smart Manufacturing', 'Industrial Automation', 'Production Planning'],
    savedOpportunityIds: ['opp-demo-1', 'opp-demo-3'],
    appliedOpportunityIds: ['opp-demo-6'],
    interviewOpportunityIds: [],
    offerOpportunityIds: [],
  };

  // Opportunities
  getOpportunities(filters?: {
    type?: string;
    category?: string;
    remote?: boolean;
    verificationStatus?: string;
    search?: string;
    isDemo?: boolean;
    certificatePricing?: string;
  }): Opportunity[] {
    let list = [...this.opportunities];

    if (filters) {
      if (filters.type && filters.type !== 'all') {
        list = list.filter((o) => o.type === filters.type);
      }
      if (filters.category && filters.category !== 'all') {
        list = list.filter((o) => o.category.toLowerCase() === filters.category!.toLowerCase());
      }
      if (filters.remote !== undefined) {
        list = list.filter((o) => o.remote === filters.remote);
      }
      if (filters.verificationStatus && filters.verificationStatus !== 'all') {
        list = list.filter((o) => o.verificationStatus === filters.verificationStatus);
      }
      if (filters.isDemo !== undefined) {
        list = list.filter((o) => o.isDemo === filters.isDemo);
      }
      if (filters.certificatePricing && filters.certificatePricing !== 'all') {
        list = list.filter((o) => o.certificatePricing === filters.certificatePricing);
      }
      if (filters.search) {
        const query = filters.search.toLowerCase();
        list = list.filter(
          (o) =>
            o.title.toLowerCase().includes(query) ||
            o.organization.toLowerCase().includes(query) ||
            o.description.toLowerCase().includes(query) ||
            o.category.toLowerCase().includes(query) ||
            o.requiredSkills.some((s) => s.toLowerCase().includes(query)) ||
            o.domains.some((d) => d.toLowerCase().includes(query))
        );
      }
    }

    // Sort: ACTIVE first, then deadlines approaching, then discovery date
    return list.sort((a, b) => {
      if (a.verificationStatus === 'ACTIVE' && b.verificationStatus !== 'ACTIVE') return -1;
      if (b.verificationStatus === 'ACTIVE' && a.verificationStatus !== 'ACTIVE') return 1;
      return new Date(b.discoveredAt).getTime() - new Date(a.discoveredAt).getTime();
    });
  }

  getOpportunityById(id: string): Opportunity | undefined {
    return this.opportunities.find((o) => o.id === id);
  }

  addOpportunity(opp: Opportunity): { added: boolean; isDuplicate: boolean } {
    const existing = this.opportunities.find((o) => o.duplicateHash === opp.duplicateHash);
    if (existing) {
      // Refresh verification or update timestamp
      existing.lastVerifiedAt = new Date().toISOString();
      return { added: false, isDuplicate: true };
    }
    this.opportunities.unshift(opp);
    return { added: true, isDuplicate: false };
  }

  updateOpportunity(id: string, updates: Partial<Opportunity>): Opportunity | null {
    const idx = this.opportunities.findIndex((o) => o.id === id);
    if (idx === -1) return null;
    this.opportunities[idx] = { ...this.opportunities[idx], ...updates };
    return this.opportunities[idx];
  }

  deleteOpportunity(id: string): boolean {
    const initialLen = this.opportunities.length;
    this.opportunities = this.opportunities.filter((o) => o.id !== id);
    return this.opportunities.length < initialLen;
  }

  // News
  getNews(category?: string, search?: string): NewsItem[] {
    let list = [...this.news];
    if (category && category !== 'all') {
      list = list.filter((n) => n.category.toLowerCase() === category.toLowerCase());
    }
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((n) => n.headline.toLowerCase().includes(q) || n.shortAiSummary.toLowerCase().includes(q));
    }
    return list.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  }

  addNews(item: NewsItem): boolean {
    const exists = this.news.some((n) => n.headline.toLowerCase() === item.headline.toLowerCase());
    if (exists) return false;
    this.news.unshift(item);
    return true;
  }

  // Sources
  getSources(): DataSource[] {
    return [...this.sources];
  }

  getSourceById(id: string): DataSource | undefined {
    return this.sources.find((s) => s.id === id);
  }

  updateSource(id: string, updates: Partial<DataSource>): DataSource | null {
    const idx = this.sources.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    this.sources[idx] = { ...this.sources[idx], ...updates };
    return this.sources[idx];
  }

  // Logs
  getLogs(limit = 50): IngestionLog[] {
    return this.logs.slice(0, limit);
  }

  addLog(log: IngestionLog) {
    this.logs.unshift(log);
    if (this.logs.length > 200) {
      this.logs = this.logs.slice(0, 200);
    }
  }

  // User Profile
  getUserProfile(): UserProfile {
    return { ...this.userProfile };
  }

  updateUserProfile(profile: Partial<UserProfile>): UserProfile {
    this.userProfile = { ...this.userProfile, ...profile };
    return { ...this.userProfile };
  }

  toggleSaveOpportunity(oppId: string): { saved: boolean; savedIds: string[] } {
    const idx = this.userProfile.savedOpportunityIds.indexOf(oppId);
    if (idx > -1) {
      this.userProfile.savedOpportunityIds.splice(idx, 1);
      return { saved: false, savedIds: this.userProfile.savedOpportunityIds };
    } else {
      this.userProfile.savedOpportunityIds.push(oppId);
      return { saved: true, savedIds: this.userProfile.savedOpportunityIds };
    }
  }

  updateApplicationStatus(oppId: string, status: 'saved' | 'applied' | 'interview' | 'offer' | 'none'): UserProfile {
    // Remove from all stage arrays first
    this.userProfile.savedOpportunityIds = this.userProfile.savedOpportunityIds.filter((id) => id !== oppId);
    this.userProfile.appliedOpportunityIds = this.userProfile.appliedOpportunityIds.filter((id) => id !== oppId);
    this.userProfile.interviewOpportunityIds = this.userProfile.interviewOpportunityIds.filter((id) => id !== oppId);
    this.userProfile.offerOpportunityIds = this.userProfile.offerOpportunityIds.filter((id) => id !== oppId);

    if (status === 'saved') this.userProfile.savedOpportunityIds.push(oppId);
    if (status === 'applied') this.userProfile.appliedOpportunityIds.push(oppId);
    if (status === 'interview') this.userProfile.interviewOpportunityIds.push(oppId);
    if (status === 'offer') this.userProfile.offerOpportunityIds.push(oppId);

    return { ...this.userProfile };
  }

  // Metrics
  getDashboardStats() {
    const opps = this.opportunities;
    const now = new Date();
    const oneWeekFromNow = new Date(now.getTime() + 7 * 24 * 3600 * 1000);

    const activeOpps = opps.filter((o) => o.verificationStatus === 'ACTIVE');
    const freeCerts = opps.filter((o) => o.type === 'certification' && o.certificatePricing === 'FREE_CERTIFICATE');
    const internships = opps.filter((o) => o.type === 'internship');
    const deadlinesThisWeek = opps.filter((o) => {
      if (!o.deadline) return false;
      const d = new Date(o.deadline);
      return d >= now && d <= oneWeekFromNow;
    });

    return {
      totalOpportunities: opps.length,
      activeOpportunities: activeOpps.length,
      freeCertificationsCount: freeCerts.length,
      internshipsCount: internships.length,
      industryNewsCount: this.news.length,
      deadlinesThisWeekCount: deadlinesThisWeek.length,
      totalSourcesCount: this.sources.length,
      activeSourcesCount: this.sources.filter((s) => s.enabled && s.health === 'HEALTHY').length,
      lastUpdated: new Date().toISOString(),
    };
  }
}

export const store = new IndusPulseStore();
