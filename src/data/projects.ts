export type ProjectCategory =
  | 'All Projects'
  | 'Data Analytics'
  | 'AI/ML & Computer Vision'
  | 'Embedded Systems'

export interface Project {
  slug: string
  title: string
  shortTitle: string
  category: Exclude<ProjectCategory, 'All Projects'>
  technologies: string[]
  description: string
  overview: string
  problemStatement: string
  implementationDetails: string[]
  featured: boolean
  githubUrl: string | null
  liveDemoUrl: string | null
  accent: 'blue' | 'cyan' | 'violet' | 'emerald'
  visualType: 'vision' | 'analytics' | 'dashboard' | 'robotics'
  screenshots: {
    label: string
    caption: string
  }[]
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'Data Analytics',
  'AI/ML & Computer Vision',
  'Embedded Systems',
]

export const projects: Project[] = [
  {
    slug: 'vision-based-accident-detection',
    title: 'Vision Based Accident Detection',
    shortTitle: 'Vision-Based Accident Detection',
    category: 'AI/ML & Computer Vision',
    technologies: ['YOLOv8', 'OpenCV', 'Computer Vision'],
    description:
      'Developed a Vision-Based Accident Detection System using YOLOv8 and OpenCV to identify potential road accidents from images and video streams. Implemented real-time object detection and tracking to monitor vehicles and detect accident-related events.',
    overview:
      'A computer vision application built to process both static images and continuous video streams for automated road-scene monitoring, vehicle tracking, and potential accident event identification.',
    problemStatement:
      'Monitoring road traffic manually across continuous video feeds is error-prone and slow. Automated real-time detection and tracking of vehicles helps identify potential accident-related events directly from visual streams.',
    implementationDetails: [
      'Integrated YOLOv8 object detection to locate and classify vehicles within image frames and video streams.',
      'Used OpenCV for video stream ingestion, frame-level preprocessing, and visual bounding-box rendering.',
      'Implemented real-time object tracking across consecutive frames to monitor vehicle movement and detect accident-related events.',
    ],
    featured: true,
    githubUrl: null,
    liveDemoUrl: null,
    accent: 'cyan',
    visualType: 'vision',
    screenshots: [
      {
        label: 'Detection Stream View',
        caption: 'Real-time vehicle detection and tracking overlay (preview placeholder — configure project media when available).',
      },
      {
        label: 'Event Monitoring Frame',
        caption: 'Frame analysis pipeline highlighting detected road objects (preview placeholder).',
      },
    ],
  },
  {
    slug: 'monthly-spending-analysis',
    title: 'Monthly Spending Dataset Analysis',
    shortTitle: 'Monthly Spending Analysis',
    category: 'Data Analytics',
    technologies: ['Python', 'Excel', 'Pandas'],
    description:
      'Analyzed and processed monthly spending datasets using Python and Excel, performing data cleaning, exploratory data analysis, and visualization to identify spending trends and key monthly indicators.',
    overview:
      'An end-to-end data analysis workflow combining Python and Excel to transform raw monthly spending records into structured insights, trend breakdowns, and clear visual summaries.',
    problemStatement:
      'Raw monthly spending datasets require systematic cleaning and exploratory analysis before recurring spending patterns and key monthly indicators can be reliably understood.',
    implementationDetails: [
      'Cleaned and structured raw monthly spending datasets using Python and Pandas.',
      'Combined Python-based data processing with Excel workflows for validation and tabular inspection.',
      'Performed exploratory data analysis (EDA) and created visualizations to surface spending trends and key monthly indicators.',
    ],
    featured: true,
    githubUrl: null,
    liveDemoUrl: null,
    accent: 'blue',
    visualType: 'analytics',
    screenshots: [
      {
        label: 'Monthly Trend Breakdown',
        caption: 'Exploratory spending trend visualization (preview placeholder — configure project media when available).',
      },
      {
        label: 'Cleaned Dataset Summary',
        caption: 'Structured monthly indicator summary view (preview placeholder).',
      },
    ],
  },
  {
    slug: 'capstone-superstore-dashboard',
    title: 'Capstone Superstore Dashboard',
    shortTitle: 'Superstore BI Dashboard',
    category: 'Data Analytics',
    technologies: ['Power BI', 'Power Query', 'DAX'],
    description:
      'Developed an interactive Power BI dashboard by cleaning and modeling data using Power Query and DAX. Created dynamic visualizations and KPIs to analyze trends and support data-driven decision-making.',
    overview:
      'A business intelligence dashboard solution designed in Power BI that turns superstore operational data into interactive KPI cards, trend views, and filterable analytical visuals.',
    problemStatement:
      'Stakeholders need interactive, modeled business intelligence reports with clear KPIs rather than unmodeled raw tables to analyze trends and make informed decisions.',
    implementationDetails: [
      'Cleaned and transformed raw dataset tables using Power Query before loading into the analytical model.',
      'Built structured data models and custom calculations using DAX.',
      'Created dynamic Power BI visualizations and KPIs to analyze trends and support data-driven decision-making.',
    ],
    featured: true,
    githubUrl: null,
    liveDemoUrl: null,
    accent: 'violet',
    visualType: 'dashboard',
    screenshots: [
      {
        label: 'Executive KPI Overview',
        caption: 'Interactive Power BI KPI and trend layout (preview placeholder — configure project media when available).',
      },
      {
        label: 'DAX & Data Model View',
        caption: 'Modeled relationships and calculated measures (preview placeholder).',
      },
    ],
  },
  {
    slug: 'object-detection-robot',
    title: 'Object Detection and Avoidance Robot',
    shortTitle: 'Object Avoidance Robot',
    category: 'Embedded Systems',
    technologies: ['Arduino', 'Ultrasonic Sensors', 'Servo Motor', 'Motor Driver'],
    description:
      'Developed an autonomous object detection and avoidance robot using Arduino and ultrasonic sensors. Programmed the robot to detect obstacles in real time and automatically change direction to avoid collisions.',
    overview:
      'A hardware-software embedded robotics project built around an Arduino microcontroller, ultrasonic sensing, servo scanning, and motor driver actuation for autonomous collision avoidance.',
    problemStatement:
      'Autonomous mobile platforms must continuously sense nearby obstacles in real time and respond immediately with steering decisions to prevent collisions.',
    implementationDetails: [
      'Interfaced ultrasonic sensors with an Arduino microcontroller to measure obstacle proximity in real time.',
      'Integrated a servo motor and motor driver to scan the path ahead and control wheel direction.',
      'Programmed autonomous control logic so the robot detects obstacles and automatically changes direction to avoid collisions.',
    ],
    featured: false,
    githubUrl: null,
    liveDemoUrl: null,
    accent: 'emerald',
    visualType: 'robotics',
    screenshots: [
      {
        label: 'Hardware Assembly',
        caption: 'Arduino, ultrasonic sensor, servo motor, and motor driver integration (preview placeholder).',
      },
      {
        label: 'Obstacle Avoidance Logic',
        caption: 'Real-time sensing and directional steering workflow (preview placeholder).',
      },
    ],
  },
]
