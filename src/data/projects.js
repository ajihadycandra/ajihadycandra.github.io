
const projects = [
  {
    id: 1,
    slug: "nextcluster",
    title: "NextCluster",
    description: "Cloud-native platform dashboard.",
    category: "UI/UX Design",
    image: "/images/projects/nextcluster.jpg",
    alt: "NextCluster cloud-native platform dashboard",

    caseStudy: {
      subtitle: "Designing a Cloud-Native Platform Dashboard",
      overview:
        "NextCluster is part of the NextPlatform / Navcore ecosystem, a platform for managing on-premises and cloud infrastructure.",

      role: "UI/UX Designer Intern",
      scope: [
        "Reviewed product context and business requirements",
        "Developed user flows and user journeys",
        "Sitemap and storyboard",
        "Wireframe and interactive prototype",
        "High-fidelity interface design",
        "Reviewed design work with the team and iterated from feedback",
        "Design presentation and collaboration with the team",
      ],

      challenge:
        "Design a dashboard interface that presents infrastructure-management information and functions in a structured way, with a consistent and easy-to-understand user experience.",

      process: [
        {
          number: "01",
          title: "Product & Requirements Review",
          description:
            "Reviewed business and product requirements alongside the existing product context to inform interface decisions.",
        },
        {
          number: "02",
          title: "Information Architecture",
          description:
            "Menyusun user flow, user journey, sitemap, dan storyboard untuk membentuk struktur serta alur penggunaan.",
        },
        {
          number: "03",
          title: "Wireframing",
          description:
            "Membuat wireframe untuk mengeksplorasi struktur halaman, penempatan informasi, dan hierarki antarmuka.",
        },
        {
          number: "04",
          title: "Prototyping & UI Design",
          description:
            "Mengembangkan prototype dan high-fidelity interface dengan memperhatikan konsistensi visual dan kemudahan penggunaan.",
        },
        {
          number: "05",
          title: "Design Review & Iteration",
          description:
            "Reviewed design work with the team and incorporated feedback into subsequent iterations.",
        },
      ],

      designFocusSummary:
        "Design decisions across NextCluster prioritized operational clarity, scannable layouts, and visual consistency across both new and existing modules.",

      designFocus: [
        "Clean and simple interface",
        "Structured information hierarchy",
        "Consistent visual language",
        "Enterprise dashboard experience",
      ],

      platformSummary:
        "Built within the NextPlatform / Navcore ecosystem for managing containerized cluster infrastructure across hybrid environments.",

      platform: ["On-Premises", "On-Cloud", "Linux", "Cloud-Native"],

      outcome: {
        outcomes: [
          "Completed UI design contributions across four newly designed feature interfaces (Add Nodes, Cordon & Drain, Storage, and Create Volume) and three redesigned views (Landing Page, Dashboard, and Nodes).",
          "Produced user flows, user journeys, sitemaps, storyboards, wireframes, interactive prototypes, and high-fidelity interface designs aligned with project scope.",
          "Maintained visual and structural consistency with the existing product direction—using team-created screens (Events and Namespaces) as baseline references—through regular collaboration and design iteration.",
        ],
        reflections: [
          "Gained practical experience designing interfaces for cloud-native and cluster infrastructure management.",
          "Improved my ability to translate technical and business requirements into structured user flows, information hierarchies, and scannable screens.",
          "Learned how to balance new feature exploration with component and pattern consistency across an established product ecosystem.",
          "Strengthened communication and iterative design habits through ongoing team discussions, design reviews, and feedback.",
        ],
      },

      gallery: [],
    },
  },

  {
    id: 2,
    slug: "nextapi",
    title: "NextAPI",
    description: "API integration platform.",
    category: "UI/UX Design",
    image: "/images/projects/nextapi.jpg",
    alt: "NextAPI integration platform interface",

    caseStudy: {
      subtitle: "Feature Redesign & Enhancement for an API Integration Platform",
      overview:
        "NextAPI is an important component of the NextPlatform application. During my internship at PT Toko Rumahan Indonesia, I worked as a UI/UX Designer on redesigning existing features, developing new features, and improving the overall user experience. The project focused on making API management clearer and easier to use, with particular emphasis on the Endpoint and Pipeline interfaces.",

      backgroundProblem:
        "Interviews were conducted with existing NextPlatform users. The original documentation identified three main problems: the user interface was difficult to understand, the interface was overly complicated, and information support was insufficient.",

      researchDiscovery:
        "Competitor analysis compared NextAPI with AWS Cloud and Microsoft Azure AD. AWS Cloud and Microsoft Azure AD were documented as having easy-to-understand, intuitive interfaces and simple, accessible navigation. Their information support was described as complete and accessible. NextAPI was comparatively understandable but needed improvement, its interface could be too complicated for some users, and its information support was fairly complete but could be improved.",

      role: "UI/UX Designer — PT Toko Rumahan Indonesia",
      scope: [
        "Participated in design exploration and team brainstorming sessions for the Endpoint feature.",
        "Contributed to documenting the Endpoint user journey and translating the findings into design considerations.",
        "Created wireframes and prototypes to explore proposed Endpoint and Pipeline solutions.",
        "Designed high-fidelity UI mockups for Endpoint management and Pipeline configuration interfaces.",
        "Collaborated with the team through iterative design discussions and feedback.",
      ],

      challenge:
        "The documented findings—difficult-to-understand navigation, an overly complicated interface, and insufficient information support—created the need to simplify the Endpoint and Pipeline experience without removing essential controls or information. The design direction emphasized clearer structure, easier navigation, and more accessible interface information.",

      competitorComparison: [
        {
          aspect: "User Interface",
          nextapi: "Fairly understandable, but needs improvement",
          aws: "Easy to understand and intuitive",
          azure: "Easy to understand and intuitive",
        },
        {
          aspect: "Interface Design",
          nextapi: "Too complicated for some users",
          aws: "Simple and easy to navigate",
          azure: "Simple and easy to navigate",
        },
        {
          aspect: "Information Support",
          nextapi: "Fairly complete, but can be improved",
          aws: "Complete and accessible",
          azure: "Complete and accessible",
        },
      ],

      persona: {
        name: "Hanif Robbani",
        role: "API Platform Architect",
        description: "Builds and manages cloud infrastructure.",
        challenges: [
          "Difficult-to-understand user interface",
          "Overly complicated interface",
          "Insufficient information support",
        ],
        needs: [
          "An intuitive and understandable interface",
          "A simple and easy-to-navigate layout",
          "Complete and accessible information",
        ],
      },

      userJourney: {
        title: "Endpoint Feature Journey",
        steps: [
          {
            number: "01",
            title: "Use the Endpoint feature",
            description: "Hanif uses the NextAPI Endpoint feature.",
          },
          {
            number: "02",
            title: "Encounter difficulty",
            description: "Hanif experiences difficulties using the Endpoint feature.",
          },
          {
            number: "03",
            title: "Expect a redesign",
            description: "Hanif expects the Endpoint feature to be redesigned.",
          },
        ],
        designIdeas: [
          "Simplify the Endpoint interface",
          "Make the interface easier to use",
          "Provide more complete information support",
        ],
      },

      process: [
        {
          number: "01",
          title: "Ideation",
          description:
            "Collected ideas from the team and organized brainstorming sessions to generate design concepts for the Endpoint feature.",
        },
        {
          number: "02",
          title: "Wireframing & Prototyping",
          description:
            "Created initial wireframes and prototypes to explore proposed design solutions.",
        },
        {
          number: "03",
          title: "High-Fidelity Mockup",
          description:
            "Developed high-fidelity designs for the documented Endpoint and Pipeline interfaces.",
        },
        {
          number: "04",
          title: "Prototyping",
          description:
            "Created prototypes to test design ideas with users. A Figma prototype link was documented in the original source but is not retained in the current project files.",
        },
      ],

      designFocusSummary:
        "The design focus was translated directly into the Endpoint and Pipeline interfaces:",
      designFocus: [
        "Clear Endpoint listing and search",
        "Structured endpoint creation and advanced configuration",
        "Accessible action menus and Client Gateway settings",
        "Simplified Pipeline element selection",
        "Clear Filter, Functions, and Adapter configuration",
        "Consistent and easy-to-scan management controls",
      ],

      platformSummary:
        "NextAPI is an API management component within the NextPlatform application. In this case study, the platform context is represented through the Endpoint and Pipeline workflows that support API configuration and integration.",
      platform: ["NextAPI", "NextPlatform"],

      outcome: {
        outcomes: [
          "The project resulted in a series of redesigned and enhanced NextAPI interfaces covering Endpoint management and Pipeline configuration.",
          "My contribution focused on translating documented user needs and project requirements into structured interface designs, wireframes, prototypes, and high-fidelity mockups.",
        ],
        reflections: [
          "This project strengthened my understanding of designing complex enterprise interfaces, organizing technical information, and translating user challenges into practical UI/UX design considerations.",
          "It also reinforced the value of collaboration and iterative design when developing interface solutions for a multi-feature platform.",
        ],
      },

      gallery: [],
    },
  },

  {
    id: 3,
    slug: "bank-jago",
    title: "Jago Last Wish",
    description: "A conceptual life-insurance experience for Bank Jago.",
    category: "UI/UX Concept",
    image: "/images/projects/bank-jago.jpg",
    alt: "Jago Last Wish mobile application concept",

    caseStudy: {
      subtitle: "UI/UX Design Concept for a Positive Life-Insurance Experience",
      overview:
        "Jago Last Wish is a conceptual life-insurance experience created for the Skilvul Portfolio Plus — UI/UX Design: Digital Bank program, with Bank Jago as the partner. The project scope covered UI design, visual design, and interaction design for a proposed digital insurance concept. Jago Last Wish was not a redesign of a live Bank Jago application or a commercially launched feature.",

      backgroundProblem:
        "Conventional life insurance is often perceived as protection against risk or unfortunate events. The project challenge explored a more positive perspective: presenting life insurance as part of long-term future planning, meaningful life experiences, financial protection for loved ones, and the ability to leave personal wishes or hopes.",

      targetUser: {
        title: "Documented Target-User Profile",
        profile: [
          "Age: 25–35",
          "Urban area",
          "SES A and B",
          "Employee or professional",
          "Familiar with digital applications",
        ],
        note:
          "This is a documented target-user profile for the concept project, not a statistically validated representation of Bank Jago customers.",
      },

      empathyMap: {
        themes: [
          "Uncertainty about the need for life insurance",
          "Questions about benefits for family members",
          "Concerns about premium affordability",
          "Concerns about complicated claims",
          "Difficulty expressing personal wishes in a written message",
        ],
      },

      competitorComparison: [
        {
          aspect: "Novelty",
          superyou: "Investment and health-risk protection concept with coverage to age 100.",
          mylifeguard: "COVID-19 insurance and additional insurance without extra premium.",
          alive: "Reward programs with cashback, health discounts, and innovative premium protection.",
        },
        {
          aspect: "Learnability",
          superyou: "Online product guides and a call center for understanding products and claims.",
          mylifeguard: "Online product guides and financial-consultant support.",
          alive: "A mobile application intended to be easy to understand and use for purchasing and claims.",
        },
        {
          aspect: "Usability",
          superyou: "Easy claims through a mobile application and an online claims center.",
          mylifeguard: "Easy purchasing through insurance integration in a mobile application and online banking.",
          alive: "24/7 customer service by phone, email, and live chat, plus online claims.",
        },
      ],

      competitorNote:
        "The original table labels the third row “Novelty,” but its examples describe usability. The row is labeled “Usability” here; the documented findings are otherwise preserved.",

      challenge:
        "The design challenge was to present life insurance in a more positive and approachable way for younger users. The solution needed to explain product benefits clearly, make premium options understandable, support writing a Message of Hope for loved ones, and make insurance information and management easier to access.",

      solution:
        "Jago Last Wish was approached as a bright, positive insurance concept with clear benefit communication, understandable premium selection, and an accessible personal Message of Hope flow. The interface organized product information, premium calculation and terms, registration, personal details, payment, and policy management into a more approachable experience.",

      designProcess: [
        {
          number: "01",
          title: "User Understanding",
          description:
            "Used the documented target-user profile and empathy themes to organize the concept's needs and concerns.",
        },
        {
          number: "02",
          title: "Competitive Analysis",
          description:
            "Compared Superyou by Sequis, MyLifeGuard by BCA, and Alive by Generali across novelty, learnability, and usability.",
        },
        {
          number: "03",
          title: "Solution Exploration",
          description:
            "Framed a positive and accessible Jago Last Wish concept around the documented design direction.",
        },
        {
          number: "04",
          title: "UI Styleguide",
          description:
            "Applied the original typography and color references to the interface concept.",
        },
        {
          number: "05",
          title: "UI Design & Prototype",
          description:
            "Developed the high-fidelity interface journey and connected the screens in an interactive Figma prototype.",
        },
      ],

      prototypeUrl:
        "https://www.figma.com/proto/IsdLwWEq84QiWMdjQMg08N?embed_host=share&kind=&node-id=16105-1640&page-id=16105%3A1467&starting-point-node-id=16105%3A1640&viewport=2197%2C2962%2C1.03&scaling=scale-down",

      reflection: {
        outcomes: [
          "Created a concept contribution covering Jago Last Wish opening, product information, premium options, registration, personal information, Message of Hope, payment, and management screens.",
          "Translated the documented user concerns and design direction into high-fidelity visual and interaction designs.",
        ],
        reflections: [
          "This project strengthened my experience creating a conceptual digital insurance experience.",
          "It provided practical learning in communicating complex financial products through clear, understandable interfaces.",
          "The work also reinforced the importance of combining positive visual direction with structured information and accessible interaction flows.",
        ],
      },

      gallery: [],
    },
  },

  {
    id: 4,
    slug: "krealogi",
    title: "Krealogi",
    description: "Simple CRM application.",
    category: "UI/UX Design",
    image: "/images/projects/krealogi.jpg",
    alt: "Krealogi CRM application interface",

    caseStudy: {
      subtitle: "Simple CRM for Order Recording and Order Notes",
      overview:
        "Krealogi is a CRM concept designed for vendors, producers, and sellers to manage operational activities more easily. The project focused on two initial design priorities: recording orders and creating order notes. This was a team project in the Digital Talent Scholarship (DTS) UI/UX Design program on the Skilvul learning platform, with Krealogi as the Challenge Partner.",

      backgroundProblem:
        "The project addressed the need for a more user-friendly Simple CRM to manage customer relationships and operational order work. The two core areas identified were the order recording process and order notes.",

      role: "UI/UX Design Team Member",
      scope: [
        "Worked within the team through the Design Thinking process.",
        "Participated in secondary research, competitor analysis, and Challenge Partner brief review.",
        "Contributed to pain point, How-Might-We, affinity diagram, and solution prioritization activities.",
        "Participated in user-flow, wireframe, UI, prototype, and testing discussions.",
      ],
      teamNote:
        "The source documentation does not define separate named ownership for every individual deliverable. This case study therefore presents individual participation without assigning every team artifact solely to one person.",

      empathize:
        "The Empathize stage used secondary research, competitor analysis, understanding of the Challenge Partner's product expectations, and review of experiences with similar applications. The focus was understanding how a simple CRM could support order recording and order notes.",

      researchProfile:
        "The documented user profile identifies small, micro, and ultra-micro business owners. Gender and geographic range were not specified.",

      define:
        "The Define stage organized Pain Points and How Might We statements into an Affinity Diagram. This process brought two design focus areas forward: the Order Recording Process and Order Notes.",

      ideate:
        "The team developed ideas to help users manage orders, payments, and customers more efficiently; make the application easier to operate and understand; and simplify product sales analysis to support business performance.",

      prioritization:
        "The solution ideas were prioritized based on user impact and implementation effort. The documented initial development priorities were Order Recording and Order Notes.",

      prototypeProcess: [
        "User Flow",
        "Wireframe",
        "UI Style Guide",
        "UI Design",
        "Interactive Prototype",
      ],
      prototypeDescription:
        "Figma was used to create the interactive prototype and connect the designed features.",
      prototypeUrl:
        "https://www.figma.com/proto/gAh9ddHpMG7ZxK3fxlZFCs?node-id=5-1942&page-id=1%3A5589",
      prototypeFiles: [
        {
          title: "Empathize — Secondary Research",
          url: "https://docs.google.com/spreadsheets/d/1F4lSe3ts-HFUps2wQvSawkyFcFaQBGTQCiIOPzzQpco/edit",
        },
        {
          title: "Define & Ideate",
          url: "https://www.figma.com/file/ntysTEvPZ6KrFthfL3l9I0/Design-Thinking%3A-Define-%26-Ideate-%28Kelompok-1%29?node-id=0%3A1",
        },
        {
          title: "UI Design",
          url: "https://www.figma.com/file/gAh9ddHpMG7ZxK3fxlZFCs/UIUX-Case-Study?node-id=202%3A5597",
        },
        {
          title: "Testing — Research Data",
          url: "https://docs.google.com/spreadsheets/d/1LpAai1iNNs469kQwPz6M3SKm1yHivtYUBoXU6qeO9d4/edit",
        },
      ],

      testing: {
        method: "In-depth Interview and Usability Testing",
        participant:
          "One respondent with experience operating a clothing store business",
        description:
          "The respondent interacted with the application prototype and provided feedback.",
        result:
          "The response was generally positive.",
        improvement:
          "The respondent suggested improving the statistics menu with graphs that represent the respective functions.",
      },

      outcome: {
        outcomes: [
          "Produced a team Design Thinking case study covering secondary research, Pain Points, How Might We, Affinity Diagram, solution prioritization, user flows, wireframes, UI design, and an interactive prototype.",
          "Focused the final interface work on Catat Pesanan (Order Recording) and Nota Pesanan (Order Notes).",
        ],
        reflections: [
          "This project provided experience working through a structured five-stage Design Thinking process.",
          "It strengthened understanding of the operational needs of vendors, producers, and sellers.",
          "The team work showed how identified problems could be translated into prioritized wireframes, UI designs, and an interactive prototype.",
          "Prototype testing with one respondent contributed a possible improvement for presenting statistics with clearer graphs; the source does not confirm that this improvement was implemented.",
        ],
      },

      gallery: [],
    },
  },
];

export default projects;
