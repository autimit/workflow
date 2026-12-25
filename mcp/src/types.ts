export interface ReferenceFile {
  /** Path relative to the skill folder, with forward slashes. */
  path: string;
  content: string;
}

export interface Skill {
  name: string;
  description: string;
  /** Full SKILL.md text, including frontmatter. */
  content: string;
  files: ReferenceFile[];
}

export interface MarkdownDocument {
  /** File name without the .md extension. */
  name: string;
  /** Text of the first level-one heading. */
  title: string;
  content: string;
}

export interface WorkflowContent {
  skills: Skill[];
  rules: MarkdownDocument[];
  templates: MarkdownDocument[];
}
