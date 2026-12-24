export interface ExperienceItem {
  id: string
  company: string
  role: string
  type: string
  responsibilities: string[]
  technologies: string[]
  accent: 'blue' | 'cyan' | 'violet'
}

export const experiences: ExperienceItem[] = [
  {
    id: 'besant-technologies',
    company: 'Besant Technologies',
    role: 'Data Analyst',
    type: 'Analytics & BI',
    responsibilities: [
      'Improved data quality by cleaning and transforming datasets using Python, Pandas, NumPy, and SQL.',
      'Created interactive Power BI dashboards to visualize KPIs and support data-driven business decisions.',
      'Performed exploratory data analysis to identify trends and improve data quality.',
      'Automated reporting workflows, reducing manual effort and improving reporting efficiency.',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'SQL', 'Power BI', 'EDA'],
    accent: 'blue',
  },
  {
    id: 'smart-internz',
    company: 'Smart Internz',
    role: 'Intern',
    type: 'Operations & Automation',
    responsibilities: [
      'Built a Smart Garage Solution to automate service request tracking and optimize operations.',
      'Automated data collection and reporting workflows.',
      'Improved workflow management and operational tracking.',
    ],
    technologies: ['Salesforce', 'Workflow Automation', 'Data Collection', 'Reporting'],
    accent: 'cyan',
  },
  {
    id: 'inventron-technologies',
    company: 'Inventron Technologies',
    role: 'Intern',
    type: 'Embedded Systems',
    responsibilities: [
      'Developed embedded system applications using microcontrollers and sensor interfacing.',
      'Implemented real-time data processing for hardware-based systems.',
    ],
    technologies: ['Microcontrollers', 'Sensor Interfacing', 'Embedded Systems', 'Real-Time Processing'],
    accent: 'violet',
  },
]
