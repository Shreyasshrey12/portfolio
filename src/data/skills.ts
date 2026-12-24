export interface SkillCategory {
  id: string
  title: string
  subtitle: string
  accent: 'cyan' | 'blue' | 'violet' | 'indigo' | 'emerald'
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'ai-ml-cv',
    title: 'AI/ML & Computer Vision',
    subtitle: 'Visual intelligence, deep learning, and real-time object detection',
    accent: 'cyan',
    skills: [
      'Computer Vision',
      'Deep Learning',
      'Video Classification',
      'Object Detection',
      'YOLOv8',
      'OpenCV',
      'PyTorch',
    ],
  },
  {
    id: 'programming-frameworks',
    title: 'Programming & Frameworks',
    subtitle: 'Core scripting, data manipulation, and numerical computing',
    accent: 'blue',
    skills: ['Python', 'Pandas', 'NumPy'],
  },
  {
    id: 'data-analytics-bi',
    title: 'Data Analytics & BI',
    subtitle: 'Transforming datasets into KPIs, models, and visual stories',
    accent: 'violet',
    skills: [
      'SQL (MySQL)',
      'Power BI',
      'Excel',
      'Tableau',
      'Data Cleaning',
      'EDA',
      'Data Modeling',
      'Statistical Analysis',
      'Reporting',
    ],
  },
  {
    id: 'technical-knowledge',
    title: 'Technical Knowledge',
    subtitle: 'Foundational data pipelines, storage, and database systems',
    accent: 'indigo',
    skills: ['ETL Basics', 'Data Warehousing Concepts', 'Database Management'],
  },
  {
    id: 'soft-skills',
    title: 'Soft Skills',
    subtitle: 'Collaboration, clarity, and execution across teams',
    accent: 'emerald',
    skills: [
      'Communication',
      'Presentation',
      'Problem Solving',
      'Time Management',
      'Adaptability',
    ],
  },
]
