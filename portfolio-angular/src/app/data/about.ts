export interface Stat {
  num: string;
  label: string;
}

export const STATS: Stat[] = [
  { num: '4+', label: 'Years building software' },
  { num: '.NET', label: 'Core specialism' },
  { num: 'CSE', label: 'East West University, 2021' },
];

export interface SkillGroup {
  title: string;
  items: string[];
  /** soft skills get a different chip style */
  soft?: boolean;
}

export const SKILL_GROUPS: SkillGroup[] = [
  { title: 'Languages', items: ['C#', 'C++', 'C', 'JavaScript', 'Python'] },
  {
    title: 'Backend & Frameworks',
    items: ['.NET Core', '.NET MVC', 'Web API', 'Entity Framework Core'],
  },
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'Bootstrap'] },
  { title: 'Databases & Tools', items: ['MSSQL', 'SQL', 'Git', 'GitHub'] },
  {
    title: 'Professional',
    items: ['Problem Solving', 'Communication', 'Teamwork'],
    soft: true,
  },
];
