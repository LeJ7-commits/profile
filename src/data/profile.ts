export const profile = {
  name: 'Jay Jiayang Le',
  shortName: 'Jay Le',
  role: 'Data Engineer',
  employer: 'Viaplay',
  location: 'Stockholm, Sweden',
  city: 'Stockholm',
  email: 'jiayangle@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/jiayangle/',
    github: 'https://github.com/LeJ7-commits',
  },
  description:
    'Jay Jiayang Le, data engineer at Viaplay in Stockholm. I build data-quality platforms, Airflow and dbt pipelines, and AI agents on production data.',
  manifesto: 'I catch bad data before anyone downstream sees it.',
};

/**
 * What the work cut. Every figure is taken from shipped production work.
 * `left` is the share that remains: it sets the width of the ribbon's right end, to scale.
 */
export type Result = { company: 'Viaplay' | 'Boston Scientific'; figure: string; unit: string; label: string; before: string; after: string; left: number };
export const results: Result[] = [
  { company: 'Viaplay', figure: '48%', unit: 'faster', label: 'Daily content data load', before: '96 minutes', after: '~50 minutes', left: 52 },
  { company: 'Viaplay', figure: '94%', unit: 'faster', label: 'Daily attribution query', before: 'Old query', after: '6% of the time', left: 6 },
  { company: 'Viaplay', figure: '89%', unit: 'smaller', label: 'Executive report', before: 'Old report', after: '11% of the size', left: 11 },
  { company: 'Viaplay', figure: '62.5%', unit: 'cheaper', label: 'Database cost, projected', before: 'Old database', after: '37.5% of the cost', left: 37.5 },
  { company: 'Boston Scientific', figure: '97%', unit: 'fewer', label: 'Critical data errors', before: '400+ a month', after: 'Single digits', left: 3 },
  { company: 'Boston Scientific', figure: '~90%', unit: 'faster', label: 'Reporting cycle', before: '2.5 weeks', after: '1 to 2 days', left: 10 },
];

export const stack = [
  { group: 'Languages', items: ['Python', 'PostgreSQL', 'T-SQL', 'TypeScript', 'R'] },
  { group: 'Pipelines', items: ['Airflow', 'dbt', 'Meltano'] },
  { group: 'Cloud', items: ['AWS S3', 'Redshift', 'Glue', 'Lambda', 'Step Functions', 'Azure Data Factory', 'Azure Blob', 'Azure SQL', 'BigQuery', 'Vertex AI'] },
  { group: 'Lakehouse', items: ['Databricks', 'Delta Lake', 'Structured Streaming', 'PySpark'] },
  { group: 'AI agents', items: ['LangGraph', 'OpenAI SDK', 'Nebius Token Factory', 'Tavily'] },
  { group: 'Infrastructure', items: ['Terraform', 'Docker', 'GitHub Actions', 'GitLab'] },
] as const;

/**
 * `name` is the official title (read out by screen readers), `label` the short form shown on the page,
 * `href` the public verification link (a Credly or Databricks credential page).
 */
export const certifications: { name: string; label: string; href?: string }[] = [
  {
    name: 'AWS Certified Solutions Architect, Associate',
    label: 'AWS Solutions Architect, Associate',
    href: 'https://www.credly.com/badges/ca55c3cb-eaa4-4574-beee-2b33da9f7eaf',
  },
  {
    name: 'Databricks Certified Data Engineer Associate',
    label: 'Databricks Data Engineer Associate',
    href: 'https://credentials.databricks.com/faaf8260-1d25-4858-84f4-62cd30133b05#acc.JieMIZDL',
  },
  {
    name: 'Nebius Agentic AI Builder Certification',
    label: 'Nebius Agentic AI Builder',
    href: 'https://www.credly.com/badges/03967d4b-00ef-4e4d-8749-53eb02d5650b',
  },
];

export const education = [
  { degree: 'MSc Data Analytics & Business Economics', school: 'Lund University, Sweden', years: '2025 to 2026' },
  { degree: 'BCom Business Analytics & Applied Economics', school: 'Monash University, Australia', years: '2020 to 2023' },
];

/** Each language written in itself; `name` is the English name, read out by screen readers. */
export const languages = [
  { text: 'English', name: 'English', lang: 'en' },
  { text: '中文', name: 'Mandarin', lang: 'zh-Hans' },
  { text: '粵語', name: 'Cantonese', lang: 'zh-Hant-HK' },
  { text: 'Bahasa', name: 'Bahasa', lang: 'ms' },
  { text: 'Svenska', name: 'Swedish', lang: 'sv', note: 'learning' },
];
